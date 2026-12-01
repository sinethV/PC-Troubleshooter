# Terraform / Infrastructure as Code
# Provisions the portfolio + monitoring stack as Docker resources.
# Run: terraform init && terraform apply

terraform {
  required_version = ">= 1.5.0"
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {}

variable "grafana_admin_password" {
  type        = string
  default     = "admin"
  sensitive   = true
  description = "Change this in terraform.tfvars for real deployments"
}

variable "portfolio_port" {
  type    = number
  default = 8081
}

variable "grafana_port" {
  type    = number
  default = 3001
}

variable "prometheus_port" {
  type    = number
  default = 9090
}

locals {
  # abspath() is required: the Docker provider rejects relative host paths.
  module_dir = abspath(path.module)
  devops_dir = abspath("${local.module_dir}/..")
}

resource "docker_network" "devops" {
  name   = "portfolio-devops"
  driver = "bridge"
}

resource "docker_image" "portfolio" {
  name = "techfix-portfolio:latest"
  build {
    context    = "${local.devops_dir}/../social-links"
    dockerfile = "Dockerfile"
  }
  triggers = {
    dir_sha = sha1(join("", [
      for f in fileset("${local.devops_dir}/../social-links/dist", "**") :
      filesha1("${local.devops_dir}/../social-links/dist/${f}")
    ]))
  }
}

resource "docker_volume" "prometheus_data" {
  name = "prometheus-data"
}

resource "docker_volume" "grafana_data" {
  name = "grafana-data"
}

resource "docker_container" "portfolio" {
  name    = "portfolio-site"
  image   = docker_image.portfolio.image_id
  restart = "unless-stopped"

  ports {
    internal = 80
    external = var.portfolio_port
  }
  networks_advanced { name = docker_network.devops.name }
}

resource "docker_container" "blackbox" {
  name    = "blackbox-exporter"
  image   = "quay.io/prometheus/blackbox-exporter:v0.25.0"
  restart = "unless-stopped"
  command = ["--config.file=/etc/blackbox_exporter/config.yml"]

  volumes {
    host_path      = "${local.devops_dir}/monitoring/blackbox.yml"
    container_path = "/etc/blackbox_exporter/config.yml"
    read_only      = true
  }
  ports {
    internal = 9115
    external = 9115
  }
  networks_advanced { name = docker_network.devops.name }
}

resource "docker_container" "node_exporter" {
  name    = "node-exporter"
  image   = "quay.io/prometheus/node-exporter:v1.8.2"
  restart = "unless-stopped"
  command = ["--path.rootfs=/host"]

  volumes {
    host_path      = "/"
    container_path = "/host"
    read_only      = true
  }
  ports {
    internal = 9100
    external = 9100
  }
  networks_advanced { name = docker_network.devops.name }
}

resource "docker_container" "prometheus" {
  name    = "prometheus"
  image   = "prom/prometheus:v2.54.1"
  restart = "unless-stopped"
  command = [
    "--config.file=/etc/prometheus/prometheus.yml",
    "--storage.tsdb.path=/prometheus",
    "--web.enable-lifecycle"
  ]

  volumes {
    host_path      = "${local.devops_dir}/monitoring/prometheus.yml"
    container_path = "/etc/prometheus/prometheus.yml"
    read_only      = true
  }
  volumes {
    host_path      = "${local.devops_dir}/monitoring/alert.rules.yml"
    container_path = "/etc/prometheus/alert.rules.yml"
    read_only      = true
  }
  volumes {
    volume_name    = docker_volume.prometheus_data.name
    container_path = "/prometheus"
  }
  ports {
    internal = 9090
    external = var.prometheus_port
  }
  networks_advanced { name = docker_network.devops.name }

  depends_on = [docker_container.blackbox, docker_container.node_exporter]
}

resource "docker_container" "grafana" {
  name    = "grafana"
  image   = "grafana/grafana:11.3.0"
  restart = "unless-stopped"

  volumes {
    host_path      = "${local.devops_dir}/monitoring/grafana/provisioning"
    container_path = "/etc/grafana/provisioning"
    read_only      = true
  }
  volumes {
    host_path      = "${local.devops_dir}/monitoring/grafana/dashboards"
    container_path = "/var/lib/grafana/dashboards"
    read_only      = true
  }
  volumes {
    volume_name    = docker_volume.grafana_data.name
    container_path = "/var/lib/grafana"
  }
  env = [
    "GF_SECURITY_ADMIN_USER=admin",
    "GF_SECURITY_ADMIN_PASSWORD=${var.grafana_admin_password}",
    "GF_USERS_ALLOW_SIGN_UP=false"
  ]
  ports {
    internal = 3000
    external = var.grafana_port
  }
  networks_advanced { name = docker_network.devops.name }

  depends_on = [docker_container.prometheus]
}
