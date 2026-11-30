output "portfolio_url" {
  description = "Local containerized portfolio"
  value       = "http://localhost:${var.portfolio_port}"
}

output "grafana_url" {
  description = "Grafana monitoring dashboard (admin / your password)"
  value       = "http://localhost:${var.grafana_port}"
}

output "prometheus_url" {
  description = "Prometheus UI"
  value       = "http://localhost:${var.prometheus_port}"
}
