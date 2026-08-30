#!/bin/bash
# Initial SSL certificate setup for samovarcapital.ru
# Run this ONCE on the server before starting the full stack

set -e

DOMAIN="samovarcapital.ru"
EMAIL="${1:?Usage: $0 your@email.com}"

echo "==> Starting nginx for ACME challenge..."
docker compose up -d nginx

echo "==> Requesting SSL certificate for $DOMAIN..."
docker compose run --rm certbot certonly \
  --webroot \
  -w /var/www/certbot \
  -d "$DOMAIN" \
  -d "www.$DOMAIN" \
  --email "$EMAIL" \
  --agree-tos \
  --no-eff-email \
  --force-renewal

echo "==> Restarting nginx with SSL..."
docker compose down
docker compose up -d

echo "==> Done! SSL certificate installed for $DOMAIN"
echo "    Auto-renewal is configured via the certbot container."
