# TruCare Clinics - Deployment Guide

## 📋 Prerequisites

### System Requirements
- **Operating System**: Windows 10/11, Linux (Ubuntu 20.04+), or macOS
- **Node.js**: 18.x or higher
- **Python**: 3.11 or higher
- **PostgreSQL**: 15.x or higher
- **Docker** (optional): Latest version

### Required Tools
```bash
# Install Node.js and npm
node --version  # Should be 18+
npm --version

# Install Angular CLI globally
npm install -g @angular/cli

# Install Python
python --version  # Should be 3.11+
pip --version
```

## 🗄️ Database Setup

### PostgreSQL Installation

**Windows:**
1. Download PostgreSQL from https://www.postgresql.org/download/windows/
2. Run the installer and set a password for the postgres user
3. Add PostgreSQL bin directory to PATH

**Linux (Ubuntu):**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

**macOS:**
```bash
brew install postgresql@15
brew services start postgresql@15
```

### Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database and user
CREATE DATABASE trucare_clinics;
CREATE USER trucare WITH PASSWORD 'trucare123';
GRANT ALL PRIVILEGES ON DATABASE trucare_clinics TO trucare;

# Exit
\q
```

### Verify Connection
```bash
psql -U trucare -d trucare_clinics
```

## 🚀 Backend Deployment

### Local Development

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Create virtual environment:**
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/macOS
python3 -m venv venv
source venv/bin/activate
```

3. **Install dependencies:**
```bash
pip install -r requirements.txt
```

4. **Configure environment:**
```bash
# Copy example env file
copy .env.example .env  # Windows
cp .env.example .env    # Linux/macOS

# Edit .env file with your database credentials
```

5. **Initialize database:**
```bash
# Create initial migration
alembic revision --autogenerate -m "Initial migration"

# Apply migrations
alembic upgrade head
```

6. **Start the server:**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The backend API will be available at:
- **API**: http://localhost:8000
- **Swagger Docs**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Production Deployment

#### Option 1: Standalone Server

```bash
# Install production server
pip install gunicorn

# Run with gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

#### Option 2: Docker

```bash
cd backend
docker build -t trucare-backend .
docker run -d -p 8000:8000 --env-file .env trucare-backend
```

## 🎨 Frontend Deployment

### Local Development

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment:**
Edit `src/environments/environment.ts` with your backend URL

4. **Start development server:**
```bash
ng serve
```

The frontend will be available at: http://localhost:4200

### Production Build

```bash
# Build for production
ng build --configuration production

# Output will be in: dist/trucare-clinics/
```

### Production Deployment

#### Option 1: Nginx

```bash
# Install Nginx
# Ubuntu
sudo apt install nginx

# Copy build files
sudo cp -r dist/trucare-clinics/* /var/www/html/

# Configure Nginx
sudo nano /etc/nginx/sites-available/trucare

# Add configuration:
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/trucare /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### Option 2: Docker

```bash
cd frontend
docker build -t trucare-frontend .
docker run -d -p 4200:80 trucare-frontend
```

## 🐳 Docker Compose Deployment (Recommended)

Deploy entire stack with one command:

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

Services will be available at:
- **Frontend**: http://localhost:4200
- **Backend**: http://localhost:8000
- **Database**: localhost:5432

## 🔐 Production Security Checklist

### Backend
- [ ] Change `SECRET_KEY` to a strong random value (min 32 characters)
- [ ] Set `DEBUG=False` in production
- [ ] Use strong database password
- [ ] Configure CORS to allow only your frontend domain
- [ ] Enable HTTPS/SSL
- [ ] Set up firewall rules
- [ ] Regular database backups

### Frontend
- [ ] Update `apiUrl` in `environment.prod.ts`
- [ ] Enable production mode
- [ ] Configure CDN for static assets (optional)
- [ ] Enable HTTPS/SSL
- [ ] Set up proper cache headers

## 🌐 Cloud Deployment Options

### AWS
- **Frontend**: S3 + CloudFront
- **Backend**: EC2 or ECS
- **Database**: RDS PostgreSQL

### Azure
- **Frontend**: Azure Static Web Apps
- **Backend**: Azure App Service
- **Database**: Azure Database for PostgreSQL

### Google Cloud
- **Frontend**: Cloud Storage + Cloud CDN
- **Backend**: Cloud Run or App Engine
- **Database**: Cloud SQL for PostgreSQL

### Heroku (Quickest)
```bash
# Backend
cd backend
heroku create trucare-backend
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main

# Frontend
cd frontend
npm run build
# Deploy to Netlify, Vercel, or similar
```

## 📊 Monitoring & Maintenance

### Logs
```bash
# Backend logs
tail -f logs/app.log

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### Database Backup
```bash
# Backup
pg_dump -U trucare trucare_clinics > backup_$(date +%Y%m%d).sql

# Restore
psql -U trucare trucare_clinics < backup_20260412.sql
```

### Health Checks
- Backend: http://localhost:8000/health
- Database: `psql -U trucare -d trucare_clinics -c "SELECT 1;"`

## 🆘 Troubleshooting

### Backend Issues

**Database connection error:**
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Verify credentials in .env
# Check DATABASE_URL format
```

**Port already in use:**
```bash
# Find process using port 8000
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux
sudo lsof -i :8000
kill -9 <PID>
```

### Frontend Issues

**Module not found:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Build errors:**
```bash
# Clear Angular cache
rm -rf .angular
ng build --configuration production
```

## 📞 Support

For issues and questions:
- Check logs in respective directories
- Review error messages in browser console (F12)
- Verify all environment variables are set correctly
- Ensure all services are running

---

**Deployment Complete!** 🎉

Your TruCare Clinics application is now ready for production use.
