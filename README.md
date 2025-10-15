# Pi Demo App

Pi Demo App is an example of how you can implement the various required flows in your app's code.
It aims to show you how to use Pi Platform API on the backend side and Pi SDK on the frontend side of your app.


It is composed of two major parts:

* **backend**: fodubu-api (JSON API built using Node and ExpressJS)
* **frontend**: fodubu frontend(built using React and create-react-app)


## Initial Development

Read [`doc/development.md`](./doc/development.md) to get started and learn how to run this app in development.

> **WARNING**
>
> The demo app uses express session cookies which, in the Sandbox environment, are not correctly saved on the client on some browsers.
> To properly test all of the features of the Demo App, we recommend you to open the sandbox app using Mozilla Firefox.


## Deployment
Deployment Steps (on digital ocean)

```bash
# 1. Clone repo
cd /root
git clone https://github.com/Fod-Team/fodubu-infra.git
# 2. Copy configs into nginx directory
cp fodubu-infra/nginx/*.conf /etc/nginx/sites-available/

# 3. Enable sites
a2ensite api.fodubu.com.conf
a2ensite fodubu.com.conf

# 4. Reload nginx
systemctl reload nginx

# 5. Install certbot and get SSL
apt install -y certbot python3-certbot-nginx
certbot --nginx -d api.fodubu.com -d www.api.fodubu.com
certbot --nginx -d fodubu.com -d www.fodubu.com


6.Install PM2 if missing
Start (or restart) your Node.js backend
Make it persistent on reboot

deploy.sh
# =====================================================
# FODUBU Infra Deployment Script
# Author: Mr Simon 
# Purpose: Deploy NGINX VirtualHosts for fodubu.com
# =====================================================

set -e  # stop on first error

echo "🚀 Starting FODUBU NGINX deployment..."

# 1. Paths
NGINX_DIR="/etc/nginx2/sites-available"
REPO_DIR="$(pwd)/NGINX"

# 2. Copy configs
echo "📂 Copying configs to $NGINX_DIR ..."
cp -v $REPO_DIR/*.conf $nginx_DIR/

# 3. Enable required Apache modules
echo "🔧 Enabling nginx modules..."
a2enmod ssl proxy proxy_http rewrite headers

# 4. Enable sites
echo "🌍 Enabling sites..."
a2ensite api.fodubu.com.conf || true
a2ensite fodubu.com.conf || true

# 5. Reload nginx
echo "♻️ Reloading nginx..."
systemctl reload nginx

# 6. SSL certificates (Let’s Encrypt)
echo "🔒 Ensuring SSL certificates..."
if ! command -v certbot &> /dev/null
then
    echo "📥 Installing Certbot..."
    apt update && apt install -y certbot python3-certbot-apache
fi

# Issue/renew SSL for backend
certbot --nginx -d api.fodubu.com -d www.api.fodubu.com --non-interactive --agree-tos -m admin@fodubu.com || true

# Issue/renew SSL for frontend fallback
certbot --nginx -d fodubu.com -d www.fodubu.com --non-interactive --agree-tos -m admin@fodubu.com || true

echo "✅ Deployment complete! nginx is serving:"
echo "   → https://api.fodubu.com (backend)"
echo "   → https://fodubu.com (frontend fallback)"



deploy this app on a server using Docker and docker-compose.


## Flows
fodubu-pi-backend/
├─ controllers/
│   └─ piController.js
├─ utils/
│   └─ piClient.js

