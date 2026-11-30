# Container for the professional IT portfolio (static site served by nginx).
FROM nginx:1.27-alpine

LABEL org.opencontainers.image.title="Moeun Sineth - IT Portfolio"
LABEL org.opencontainers.image.description="Static IT/DevOps portfolio website"

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY dist/ /usr/share/nginx/html/

EXPOSE 80

# nginx:alpine has no curl/wget, so check that the nginx worker is alive.
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD pgrep nginx >/dev/null 2>&1 || exit 1
