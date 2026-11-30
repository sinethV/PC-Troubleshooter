# DevOps Stack — Portfolio + Monitoring

Real infrastructure code for the IT portfolio website. This is **not** just text on the site — it runs the site in Docker and monitors it with Prometheus + Grafana.

## What is here

| Folder / file | Tool | Purpose |
|---|---|---|
| `../social-links/Dockerfile` | Docker | Packages the portfolio into a container (nginx) |
| `../social-links/nginx.conf` | Docker/nginx | Web server config for the static site |
| `docker-compose.yml` | Docker Compose | Starts the whole stack with one command |
| `terraform/` | Terraform | Infrastructure as Code — provisions the same stack as Docker resources |
| `ansible/playbook.yml` | Ansible | Installs Docker, copies files, starts and verifies the stack |
| `monitoring/` | Prometheus + Grafana | Probes both public sites, stores metrics, shows dashboards and alerts |

## Quick start — Docker Compose (easiest)

From this folder:

```bash
docker compose up -d --build
```

Access:
- Portfolio (container): http://localhost:8081
- Prometheus: http://localhost:9090
- Grafana: http://localhost:3001  → login `admin` / `admin`

## Terraform (Infrastructure as Code)

```bash
cd terraform
terraform init
terraform apply
```

It creates the Docker network, image, volumes and all five containers. Copy `terraform.tfvars.example` to `terraform.tfvars` and change the Grafana password first.

Destroy everything:

```bash
terraform destroy
```

## Ansible (configuration management)

On an Ubuntu/Debian machine:

```bash
ansible-playbook -i inventory.ini playbook.yml --become
```

It installs Docker, deploys files to `/opt/techfix-devops`, starts the stack and verifies the URLs respond.

## What you can check in Grafana

The dashboard **"TechFix / Portfolio Monitoring"** (under the DevOps folder) shows:

- **UP / DOWN** status for both public websites (probed every 30s)
- **Response time** for each site
- **Active alerts** count
- **Host CPU and memory** from Node Exporter
- **Probe details table** with HTTP status codes and errors

Alerts are defined in `monitoring/alert.rules.yml`:
- `WebsiteDown` — site failed probes for 2 minutes (critical)
- `WebsiteSlow` — response above 3 seconds for 5 minutes
- `SSLCertificateExpiringSoon` — certificate expires within 7 days

## Important: 24/7 monitoring

This local stack stops when your PC is off. To monitor 24/7, run it on an always-on host — for example an **Oracle Cloud free ARM VM** — then open Grafana from anywhere. Your Cloudflare/Render websites themselves already run 24/7 without it; this stack is for **observability** (checking errors).

## Note on Linux host metrics
`node-exporter` is in the `linux-metrics` Docker Compose profile because it needs a
root-filesystem bind mount, which Docker Desktop on Windows does not allow. On Linux:

```bash
docker compose --profile linux-metrics up -d
```

The website probing (blackbox_exporter) works on every platform.

## Change the Grafana password
- Compose: edit `GF_SECURITY_ADMIN_PASSWORD` in `docker-compose.yml`
- Terraform: set `grafana_admin_password` in `terraform.tfvars`
- Ansible: set `grafana_admin_password` in `playbook.yml`
