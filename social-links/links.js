// ============================================================
// EDIT THIS FILE to personalize your portfolio.
// Replace the placeholder name, bio, links and stats with your own.
// ============================================================

window.PORTFOLIO = {
  // ---- Profile ----
  name: 'Moeun Sineth',
  initials: 'MS',
  role: 'IT Support Specialist · DevOps',
  tagline: 'I keep systems running, automate deployments, and make IT support and infrastructure simpler and more reliable.',
  about:
    'I am an IT Support Specialist with hands-on experience in troubleshooting, system administration, ' +
    'networking and cloud-hosted tools, and I work with DevOps practices — Docker containers, Terraform ' +
    'infrastructure as code, Ansible configuration management, and Grafana monitoring. I enjoy diagnosing ' +
    'real problems, automating repetitive work, and building tools that make support and operations ' +
    'faster, safer and more accurate.',

  // Small facts shown in the hero. Replace with your real numbers or remove any you don't want.
  highlights: [
    { value: 'IT', label: 'Support & Systems' },
    { value: '24/7', label: 'Always learning' },
    { value: '100%', label: 'Hands-on' },
  ],

  // ---- Skills ----
  skills: [
    {
      icon: 'server',
      title: 'Systems Administration',
      text: 'Windows & Linux servers, services, users, permissions, backups and monitoring.',
      color: '#22d3ee',
    },
    {
      icon: 'network',
      title: 'Networking',
      text: 'TCP/IP, DNS, DHCP, VPN, routing, switching and network troubleshooting.',
      color: '#60a5fa',
    },
    {
      icon: 'shield',
      title: 'Security & Maintenance',
      text: 'Hardening, patching, endpoint protection, firewalls and safe operational practices.',
      color: '#a78bfa',
    },
    {
      icon: 'cloud',
      title: 'Cloud & Hosting',
      text: 'Cloudflare Workers, Render, Docker deployments and always-on public services.',
      color: '#34d399',
    },
    {
      icon: 'code',
      title: 'Automation & Tooling',
      text: 'Java Spring Boot, React, REST APIs and practical internal tools.',
      color: '#fbbf24',
    },
    {
      icon: 'wrench',
      title: 'IT Support',
      text: 'End-user support, diagnostics, ticketing and clear technical documentation.',
      color: '#f472b6',
    },
    {
      icon: 'docker',
      title: 'Docker & Containers',
      text: 'Containerized applications, images, Dockerfiles and reproducible deployments.',
      color: '#38bdf8',
    },
    {
      icon: 'terraform',
      title: 'Terraform / IaC',
      text: 'Infrastructure as code with reusable modules, state and repeatable provisioning.',
      color: '#a78bfa',
    },
    {
      icon: 'ansible',
      title: 'Ansible',
      text: 'Configuration management, playbooks, inventory and automated server tasks.',
      color: '#fb923c',
    },
    {
      icon: 'grafana',
      title: 'Grafana & Monitoring',
      text: 'Dashboards, metrics, alerts and observability with Prometheus and Grafana.',
      color: '#f59e0b',
    },
    {
      icon: 'activity',
      title: 'DevOps Practices',
      text: 'CI/CD, health checks, uptime monitoring, logging and reliable always-on services.',
      color: '#34d399',
    },
  ],

  // ---- Projects ----
  projects: [
    {
      name: 'TechFix Pro',
      description:
        'An all-in-one IT technician toolkit: a verified command library, a knowledge-base AI assistant, ' +
        'live read-only diagnostics and step-by-step troubleshooting guides — deployed free and running 24/7.',
      stack: ['Spring Boot', 'React', 'Cloudflare', 'Render'],
      live: 'https://techfix-pro.zircon-hamburger.workers.dev',
      source: 'https://github.com/sinethV/PC-Troubleshooter',
      accent: '#22d3ee',
    },
  ],

  // ---- Social / contact links ----
  links: [
    { name: 'Portfolio', handle: 'my-social-links.zircon-hamburger.workers.dev', url: 'https://my-social-links.zircon-hamburger.workers.dev', icon: 'globe', color: '#22d3ee' },
    { name: 'LinkedIn', handle: 'linkedin.com/in/moeun-sineth-59592a379', url: 'https://www.linkedin.com/in/moeun-sineth-59592a379', icon: 'linkedin', color: '#60a5fa' },
    { name: 'GitHub', handle: 'github.com/sinethV', url: 'https://github.com/sinethV', icon: 'github', color: '#e2e8f0' },
    { name: 'Telegram', handle: 't.me/MoeunSineth5877', url: 'https://t.me/MoeunSineth5877', icon: 'telegram', color: '#38bdf8' },
    { name: 'Facebook', handle: 'facebook.com/share/1AnTpPtptM', url: 'https://www.facebook.com/share/1AnTpPtptM/?mibextid=wwXIfr', icon: 'facebook', color: '#3b82f6' },
    { name: 'Email', handle: 'you@example.com', url: 'mailto:you@example.com', icon: 'mail', color: '#a78bfa' },
  ],

  footer: 'IT Support & DevOps portfolio · Docker · Terraform · Ansible · Grafana · Monitoring',
};
