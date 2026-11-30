// ============================================================
// EDIT THIS FILE to personalize your portfolio.
// Replace the placeholder name, bio, links and stats with your own.
// ============================================================

window.PORTFOLIO = {
  // ---- Profile ----
  name: 'Moeun Sineth',
  initials: 'MS',
  role: 'IT Support Specialist',
  tagline: 'I keep systems running, solve real technical problems, and make IT support simpler and more reliable.',
  about:
    'I am an IT Support Specialist with hands-on experience in troubleshooting, system administration, ' +
    'networking and cloud-hosted tools. I enjoy diagnosing real problems, supporting users, and building ' +
    'practical tools that make technical support faster and more accurate. I care about clear ' +
    'documentation, safe operations, and systems that keep running.',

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

  footer: 'Professional IT portfolio · Built for clarity, reliability and safe operations.',
};
