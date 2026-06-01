# Deployment Guide

## Pre-Deployment Checklist

- [ ] All tests pass
- [ ] Docker images build successfully
- [ ] Environment variables are configured
- [ ] Database migrations are ready
- [ ] Database backups are in place
- [ ] Error logging is configured
- [ ] Security headers are set
- [ ] CORS is properly configured
- [ ] Database credentials are secure
- [ ] Rate limiting is configured

---

## Deployment Options

### Option 1: Render.com (Recommended - FREE)

**Advantages**:
- Easy deployment
- Free tier available
- Automatic SSL/TLS
- PostgreSQL support
- GitHub integration

**Steps**:

1. **Sign up at https://render.com**

2. **Create PostgreSQL Database**:
   - Dashboard → Databases → Create New → PostgreSQL
   - Take note of DATABASE_URL

3. **Deploy Backend**:
   - New → Web Service
   - Connect GitHub repository
   - Configuration:
     - Name: `inventory-backend`
     - Environment: `Docker`
     - Branch: `main`
     - Build Command: Auto
     - Start Command: `cd backend && python main.py`
   - Add Environment Variables:
     - `DATABASE_URL`: (paste from step 2)
     - `DEBUG`: `False`
     - `ALLOWED_ORIGINS`: `https://your-frontend-url.com`
   - Deploy

4. **Deploy Frontend**:
   - New → Static Site
   - Connect GitHub repository
   - Configuration:
     - Name: `inventory-frontend`
     - Build Command: `cd frontend && npm install && npm run build`
     - Publish Directory: `frontend/dist`
   - Add Environment Variables:
     - `VITE_API_BASE_URL`: `https://your-backend-url.onrender.com`
   - Deploy

5. **Update Backend CORS**:
   - Backend Settings → Environment
   - Update `ALLOWED_ORIGINS` with frontend URL

**Cost**: Free tier includes 750 hours/month

---

### Option 2: Railway.app (FREE)

**Steps**:

1. **Sign up at https://railway.app**

2. **Create PostgreSQL Plugin**:
   - New Project → Add PostgreSQL
   - Get DATABASE_URL from plugin settings

3. **Deploy Backend**:
   - New → GitHub Repo
   - Select repository
   - Configure:
     - Root Directory: `backend`
     - Environment Variables:
       - `DATABASE_URL`: (from PostgreSQL)
       - `DEBUG`: `False`
   - Deploy

4. **Deploy Frontend**:
   - New → GitHub Repo
   - Select repository
   - Configure:
     - Root Directory: `frontend`
     - Build Command: `npm run build`
     - Start Command: `npm run preview`
     - Environment Variables:
       - `VITE_API_BASE_URL`: `https://backend-url`

**Cost**: Free tier has usage limits

---

### Option 3: AWS EC2 (Requires Payment)

**Steps**:

1. **Launch EC2 Instance**:
   - AMI: Ubuntu 22.04 LTS
   - Instance Type: t3.micro (eligible for free tier)
   - Storage: 30GB
   - Security Group: Open ports 80, 443, 8000

2. **Connect to Instance**:
   ```bash
   ssh -i your-key.pem ubuntu@your-instance-ip
   ```

3. **Install Docker**:
   ```bash
   sudo apt update
   sudo apt install docker.io docker-compose
   sudo usermod -aG docker ubuntu
   ```

4. **Clone Repository**:
   ```bash
   git clone your-repo.git
   cd your-repo
   ```

5. **Create .env file**:
   ```bash
   cat > .env << EOF
   DATABASE_URL=postgresql://user:password@postgres:5432/inventory_db
   DEBUG=False
   ALLOWED_ORIGINS=https://your-domain.com
   EOF
   ```

6. **Start Application**:
   ```bash
   docker-compose up -d
   ```

7. **Setup SSL (Let's Encrypt)**:
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot certonly --standalone -d your-domain.com
   ```

**Cost**: ~$5-10/month after free tier

---

### Option 4: DigitalOcean App Platform (EASIEST)

**Steps**:

1. **Sign up at https://digitalocean.com**

2. **Create App**:
   - Apps → Create App
   - Connect GitHub repository
   - Select `docker-compose.yml`
   - Add Database Component (PostgreSQL)
   - Configure Environment Variables
   - Deploy

3. **Connect Domain**:
   - Apps → Your App → Settings → Domain
   - Add your custom domain

**Cost**: $5/month for basic app

---

### Option 5: Heroku (Declining)

**Note**: Heroku free tier ended November 2022, but paid tier still works.

**Steps**:

1. **Install Heroku CLI**:
   ```bash
   npm install -g heroku
   ```

2. **Login and Create App**:
   ```bash
   heroku login
   heroku create your-app-name
   ```

3. **Add PostgreSQL Addon**:
   ```bash
   heroku addons:create heroku-postgresql:basic
   ```

4. **Set Environment Variables**:
   ```bash
   heroku config:set DEBUG=False
   heroku config:set ALLOWED_ORIGINS=https://your-app.herokuapp.com
   ```

5. **Deploy**:
   ```bash
   git push heroku main
   ```

**Cost**: $7/month minimum

---

## Docker Image Deployment

### Build Images

```bash
# Build backend
cd backend
docker build -t your-registry/inventory-backend:1.0 .

# Build frontend  
cd ../frontend
docker build -t your-registry/inventory-frontend:1.0 .
```

### Push to Docker Hub

```bash
docker login
docker push your-registry/inventory-backend:1.0
docker push your-registry/inventory-frontend:1.0
```

### Deploy from Docker Hub

```bash
docker pull your-registry/inventory-backend:1.0
docker pull your-registry/inventory-frontend:1.0
docker-compose up -d
```

---

## Production Environment Setup

### .env Configuration

```
# Database
DATABASE_URL=postgresql://user:strong_password@db-host:5432/inventory_db

# Debug
DEBUG=False

# CORS
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com

# Server
PORT=8000

# Frontend API
VITE_API_BASE_URL=https://api.yourdomain.com
```

### SSL/TLS Certificate

1. **Let's Encrypt** (Free):
   ```bash
   certbot certonly --standalone -d yourdomain.com
   ```

2. **Nginx** configuration:
   ```nginx
   server {
       listen 443 ssl;
       server_name yourdomain.com;
       
       ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
       
       location / {
           proxy_pass http://localhost:8000;
       }
   }
   ```

---

## Post-Deployment Tasks

1. **Verify Deployment**:
   - Test API endpoints
   - Check frontend loading
   - Verify database connectivity

2. **Setup Monitoring**:
   - Configure error tracking (Sentry)
   - Setup performance monitoring
   - Enable access logs

3. **Backup Strategy**:
   - Daily database backups
   - Automated backup recovery testing
   - Backup storage in separate region

4. **Security**:
   - Enable HTTPS only
   - Setup WAF (Web Application Firewall)
   - Configure DDoS protection
   - Implement rate limiting

5. **Performance**:
   - Enable caching
   - Configure CDN for static assets
   - Database query optimization
   - Load testing

---

## Monitoring & Logs

### Check Logs

```bash
# Docker logs
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Health Checks

```bash
# Backend health
curl https://api.yourdomain.com/health

# Frontend accessibility
curl https://yourdomain.com
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Database connection fails | Check DATABASE_URL, verify credentials |
| Frontend can't reach API | Verify ALLOWED_ORIGINS, check CORS headers |
| SSL certificate error | Renew certificate: `certbot renew` |
| Memory issues | Increase container resources, optimize queries |
| Slow performance | Enable caching, check database indices |

---

## Rollback Procedure

```bash
# Keep previous version tagged
docker tag your-registry/inventory-backend:1.0 your-registry/inventory-backend:1.0-backup

# Deploy previous version
docker pull your-registry/inventory-backend:0.9
docker-compose down
docker-compose up -d
```

---

**For detailed setup instructions, see SETUP.md**
