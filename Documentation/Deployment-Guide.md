# Deployment Guide - Mindware Systems Website

**Version**: 1.0.0  
**Last Updated**: November 11, 2025  
**Website**: https://www.mindwaresys.com

---

## Table of Contents

1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Environment Setup](#environment-setup)
4. [Database Configuration](#database-configuration)
5. [Deployment on Replit](#deployment-on-replit)
6. [Deployment on Other Platforms](#deployment-on-other-platforms)
7. [Production Build](#production-build)
8. [Environment Variables](#environment-variables)
9. [SSL/HTTPS Configuration](#sslhttps-configuration)
10. [Performance Optimization](#performance-optimization)
11. [Monitoring and Logging](#monitoring-and-logging)
12. [Troubleshooting](#troubleshooting)
13. [Rollback Procedures](#rollback-procedures)

---

## Overview

This guide provides step-by-step instructions for deploying the Mindware Systems website to production environments.

### Deployment Options

- **Replit** (Recommended for quick deployment)
- **Cloud Platforms** (AWS, Google Cloud, Azure)
- **VPS** (DigitalOcean, Linode, Vultr)
- **Heroku**
- **Vercel** (Frontend only)

---

## Prerequisites

Before deploying, ensure you have:

### Required
- [ ] Node.js 20.x or higher
- [ ] PostgreSQL database access
- [ ] Git repository access
- [ ] Production domain name (optional)

### Recommended
- [ ] SSL certificate (for HTTPS)
- [ ] CDN setup (for static assets)
- [ ] Monitoring tools configured
- [ ] Backup strategy in place

---

## Environment Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd mindware-website
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Verify Installation

```bash
npm run check
```

This runs TypeScript type checking to ensure everything is configured correctly.

---

## Database Configuration

### Option 1: Replit PostgreSQL

If deploying on Replit, PostgreSQL is built-in:

1. Enable PostgreSQL in Replit settings
2. Database URL is automatically set in environment
3. Run migrations:
   ```bash
   npm run db:push
   ```

### Option 2: External PostgreSQL

For external database providers:

#### Supported Providers
- Neon
- Supabase
- AWS RDS
- Google Cloud SQL
- DigitalOcean Managed Databases

#### Setup Steps

1. **Create Database**
   - Create a new PostgreSQL database
   - Note the connection details

2. **Get Connection String**
   
   Format:
   ```
   postgresql://username:password@host:port/database?sslmode=require
   ```

   Example:
   ```
   postgresql://myuser:mypass@db.example.com:5432/mindware_db?sslmode=require
   ```

3. **Set Environment Variable**
   ```bash
   export DATABASE_URL="postgresql://username:password@host:port/database?sslmode=require"
   ```

4. **Run Migrations**
   ```bash
   npm run db:push
   ```

5. **Verify Connection**
   ```bash
   # Test connection by starting the server
   npm run dev
   ```

### Database Schema

The deployment will create these tables:

1. **users**
   - id (primary key)
   - username
   - password

2. **contact_submissions**
   - id (primary key)
   - name
   - email
   - company
   - message
   - created_at

---

## Deployment on Replit

### Step 1: Import Project

1. Go to [Replit](https://replit.com)
2. Click "Create Repl"
3. Choose "Import from GitHub"
4. Enter repository URL
5. Click "Import from GitHub"

### Step 2: Configure Database

1. Click "Tools" in sidebar
2. Select "PostgreSQL"
3. Database is automatically configured
4. `DATABASE_URL` is set automatically

### Step 3: Install Dependencies

Replit automatically installs dependencies, or run:
```bash
npm install
```

### Step 4: Run Database Migrations

```bash
npm run db:push
```

### Step 5: Start Application

Click the "Run" button or:
```bash
npm run dev
```

### Step 6: Access Your Site

Replit provides a URL like:
```
https://your-repl-name.username.repl.co
```

### Step 7: Enable Always On (Optional)

For production:
1. Upgrade to Replit Hacker plan
2. Enable "Always On" in deployment settings
3. Your site will stay running 24/7

---

## Deployment on Other Platforms

### AWS Elastic Beanstalk

1. **Install EB CLI**
   ```bash
   pip install awsebcli
   ```

2. **Initialize EB**
   ```bash
   eb init -p node.js-20 mindware-website
   ```

3. **Create Environment**
   ```bash
   eb create production-env
   ```

4. **Set Environment Variables**
   ```bash
   eb setenv DATABASE_URL="your-database-url" NODE_ENV=production
   ```

5. **Deploy**
   ```bash
   eb deploy
   ```

### Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login**
   ```bash
   heroku login
   ```

3. **Create App**
   ```bash
   heroku create mindware-website
   ```

4. **Add PostgreSQL**
   ```bash
   heroku addons:create heroku-postgresql:hobby-dev
   ```

5. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   ```

6. **Deploy**
   ```bash
   git push heroku main
   ```

7. **Run Migrations**
   ```bash
   heroku run npm run db:push
   ```

### DigitalOcean App Platform

1. **Connect Repository**
   - Go to DigitalOcean dashboard
   - Create new app
   - Connect GitHub repository

2. **Configure Build**
   - Build Command: `npm run build`
   - Run Command: `npm start`

3. **Add Database**
   - Create managed PostgreSQL database
   - Note connection details

4. **Set Environment Variables**
   - Add `DATABASE_URL`
   - Add `NODE_ENV=production`

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete

### VPS Deployment (Ubuntu/Debian)

1. **Update System**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

2. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt install -y nodejs
   ```

3. **Install PostgreSQL**
   ```bash
   sudo apt install -y postgresql postgresql-contrib
   ```

4. **Create Database**
   ```bash
   sudo -u postgres createdb mindware_db
   sudo -u postgres createuser mindware_user -P
   ```

5. **Clone Repository**
   ```bash
   cd /var/www
   git clone <repository-url> mindware-website
   cd mindware-website
   ```

6. **Install Dependencies**
   ```bash
   npm install
   ```

7. **Set Environment Variables**
   ```bash
   export DATABASE_URL="postgresql://mindware_user:password@localhost:5432/mindware_db"
   export NODE_ENV=production
   ```

8. **Build Application**
   ```bash
   npm run build
   ```

9. **Install PM2**
   ```bash
   npm install -g pm2
   ```

10. **Start Application**
    ```bash
    pm2 start dist/index.js --name mindware-website
    pm2 save
    pm2 startup
    ```

11. **Configure Nginx**
    ```nginx
    server {
        listen 80;
        server_name www.mindwaresys.com;

        location / {
            proxy_pass http://localhost:5000;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_cache_bypass $http_upgrade;
        }
    }
    ```

12. **Reload Nginx**
    ```bash
    sudo nginx -t
    sudo systemctl reload nginx
    ```

---

## Production Build

### Build Process

The build creates optimized production files:

```bash
npm run build
```

This command:
1. Builds frontend with Vite → `dist/public`
2. Bundles backend with esbuild → `dist/index.js`
3. Optimizes assets (minification, compression)

### Build Output

```
dist/
├── index.js           # Bundled backend server
├── public/            # Frontend static files
│   ├── assets/        # JS, CSS, images
│   └── index.html     # Main HTML file
```

### Starting Production Server

```bash
NODE_ENV=production npm start
```

Or directly:
```bash
node dist/index.js
```

---

## Environment Variables

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@host:5432/db` |
| `NODE_ENV` | Environment mode | `production` |

### Optional Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `HOST` | Server host | `0.0.0.0` |

### Setting Environment Variables

**Linux/Mac**:
```bash
export DATABASE_URL="postgresql://..."
export NODE_ENV="production"
```

**Windows**:
```cmd
set DATABASE_URL=postgresql://...
set NODE_ENV=production
```

**Using .env file** (development only):
```bash
# .env
DATABASE_URL=postgresql://...
NODE_ENV=production
```

---

## SSL/HTTPS Configuration

### Option 1: Let's Encrypt (Free)

1. **Install Certbot**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   ```

2. **Obtain Certificate**
   ```bash
   sudo certbot --nginx -d www.mindwaresys.com
   ```

3. **Auto-renewal**
   ```bash
   sudo certbot renew --dry-run
   ```

### Option 2: CloudFlare (Free)

1. Add site to CloudFlare
2. Update nameservers
3. Enable SSL/TLS (Full mode)
4. CloudFlare handles certificates automatically

### Option 3: Load Balancer SSL

Most cloud platforms offer SSL termination at load balancer level:
- AWS ALB/ELB
- Google Cloud Load Balancer
- Azure Application Gateway

---

## Performance Optimization

### 1. Enable Compression

Add compression middleware (if not using Nginx):

```javascript
import compression from 'compression';
app.use(compression());
```

### 2. Caching Headers

Configure caching in Nginx:

```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 3. Database Connection Pooling

Configure connection pool size:

```typescript
import { Pool } from '@neondatabase/serverless';

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 20, // Maximum connections
    idleTimeoutMillis: 30000
});
```

### 4. CDN Setup

Use CDN for static assets:
- CloudFlare
- AWS CloudFront
- Fastly

### 5. Image Optimization

- Compress images before upload
- Use modern formats (WebP)
- Implement lazy loading

---

## Monitoring and Logging

### Application Monitoring

**Recommended Tools**:
- New Relic
- Datadog
- Sentry (for error tracking)

### Server Monitoring

**PM2 Monitoring**:
```bash
pm2 monit
pm2 logs mindware-website
```

### Database Monitoring

Monitor:
- Connection count
- Query performance
- Disk usage
- Backup status

### Log Management

**Using PM2**:
```bash
pm2 logs mindware-website --lines 100
pm2 flush  # Clear logs
```

**Log Rotation**:
```bash
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7
```

---

## Troubleshooting

### Issue: Database Connection Failed

**Symptoms**:
- Server won't start
- Error: "connection refused"

**Solutions**:
1. Verify DATABASE_URL format
2. Check database server is running
3. Verify credentials
4. Check firewall rules
5. Ensure SSL mode is correct

### Issue: Build Fails

**Symptoms**:
- `npm run build` errors

**Solutions**:
1. Clear node_modules and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```
2. Check Node.js version:
   ```bash
   node --version  # Should be 20.x+
   ```
3. Review error messages for specific issues

### Issue: Port Already in Use

**Symptoms**:
- Error: "EADDRINUSE: address already in use"

**Solutions**:
```bash
# Find process using port 5000
lsof -ti:5000

# Kill the process
kill -9 $(lsof -ti:5000)
```

### Issue: High Memory Usage

**Symptoms**:
- Server crashes
- Out of memory errors

**Solutions**:
1. Increase server memory
2. Implement connection pooling
3. Add caching layer
4. Optimize database queries

---

## Rollback Procedures

### Quick Rollback

If using Git deployment:

```bash
# Revert to previous commit
git revert HEAD
git push origin main

# Or reset to specific commit
git reset --hard <commit-hash>
git push -f origin main
```

### Database Rollback

**Before migration**, create backup:

```bash
pg_dump -h host -U user -d database > backup.sql
```

**Restore if needed**:

```bash
psql -h host -U user -d database < backup.sql
```

### PM2 Rollback

```bash
# List deployments
pm2 deploy ecosystem.config.js production list

# Revert to previous
pm2 deploy ecosystem.config.js production revert 1
```

---

## Post-Deployment Checklist

After deployment, verify:

- [ ] Website loads at production URL
- [ ] All pages render correctly
- [ ] Contact form submits successfully
- [ ] Database connections work
- [ ] SSL/HTTPS is active
- [ ] Navigation functions properly
- [ ] Mobile responsiveness works
- [ ] No console errors in browser
- [ ] API endpoints respond correctly
- [ ] Monitoring is active
- [ ] Backups are configured
- [ ] Domain name points correctly

---

## Continuous Deployment

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '20'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test
    
    - name: Build
      run: npm run build
    
    - name: Deploy
      run: |
        # Add your deployment commands here
        echo "Deploying to production..."
```

---

## Security Checklist

Before going live:

- [ ] All secrets in environment variables (not in code)
- [ ] HTTPS enabled
- [ ] Database uses strong passwords
- [ ] SQL injection protection (via ORM)
- [ ] XSS protection enabled
- [ ] Rate limiting configured (if applicable)
- [ ] CORS configured properly
- [ ] Security headers set
- [ ] Dependencies are up to date
- [ ] Backups configured

---

## Support

For deployment assistance:

**Email**: info@mindwaresys.com  
**Documentation**: See Technical-Documentation.md

---

**Document Version**: 1.0.0  
**Last Updated**: November 11, 2025  
**Maintained By**: Mindware Systems Development Team
