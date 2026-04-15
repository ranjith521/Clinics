# TruCare Clinics - Quick Start Guide

Get your medical clinic management system running in under 10 minutes!

## ⚡ Quick Setup (Development)

### Step 1: Prerequisites Check
```bash
# Verify installations
node --version    # Should be 18+
npm --version
python --version  # Should be 3.11+
psql --version    # PostgreSQL 15+
```

### Step 2: Clone & Setup Database
```bash
# Create PostgreSQL database
psql -U postgres
CREATE DATABASE trucare_clinics;
CREATE USER trucare WITH PASSWORD 'trucare123';
GRANT ALL PRIVILEGES ON DATABASE trucare_clinics TO trucare;
\q
```

### Step 3: Backend Setup (5 minutes)
```bash
# Navigate to backend
cd backend

# Windows
python -m venv venv
venv\Scripts\activate

# Linux/Mac
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Setup environment
copy .env.example .env  # Windows
cp .env.example .env    # Linux/Mac

# Initialize database
alembic upgrade head

# Start server
uvicorn main:app --reload
```

✅ Backend ready at: http://localhost:8000 (API Docs: http://localhost:8000/docs)

### Step 4: Frontend Setup (3 minutes)
```bash
# New terminal - Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
ng serve
```

✅ Frontend ready at: http://localhost:4200

---

## 🐳 Docker Quick Start (Fastest!)

### One Command Deployment
```bash
# Start everything
docker-compose up -d

# View logs
docker-compose logs -f

# Stop everything
docker-compose down
```

**Services:**
- Frontend: http://localhost:4200
- Backend: http://localhost:8000
- Database: localhost:5432

---

## 👤 Create Admin Account

### Option 1: API (Recommended)
```bash
# Use Swagger UI
# Go to: http://localhost:8000/docs
# Click on POST /api/auth/register
# Use this JSON:
{
  "name": "Admin User",
  "email": "admin@trucare.com",
  "password": "admin123",
  "role": "admin"
}
```

### Option 2: Direct Database
```bash
psql -U trucare -d trucare_clinics

INSERT INTO users (name, email, password_hash, role) VALUES (
  'Admin User',
  'admin@trucare.com',
  '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5eVk7qQZ7Q8Zy',  -- password: admin123
  'admin'
);
```

---

## 📝 Sample Data

Add sample doctors and test the system:

### Sample Doctor 1
```json
{
  "name": "Dr. Rajesh Kumar",
  "specialization": "Cardiologist",
  "experience": 15,
  "qualification": "MBBS, MD (Cardiology)",
  "email": "rajesh@trucare.com",
  "phone": "+91 9876543210",
  "availability": "Mon-Fri 9AM-5PM",
  "consultation_fee": 800
}
```

### Sample Doctor 2
```json
{
  "name": "Dr. Priya Sharma",
  "specialization": "Pediatrician",
  "experience": 10,
  "qualification": "MBBS, DCH",
  "email": "priya@trucare.com",
  "phone": "+91 9876543211",
  "availability": "Mon-Sat 10AM-6PM",
  "consultation_fee": 600
}
```

Add via Swagger UI at: http://localhost:8000/docs → POST /api/doctors

---

## 🎯 Test the Application

### 1. Register Patient
- Go to: http://localhost:4200/register
- Fill in the form
- Click "Register"

### 2. Login
- Go to: http://localhost:4200/login
- Use your credentials
- Access dashboard

### 3. Book Appointment
- Click "Doctors" in navbar
- Click "Book Appointment" for any doctor
- Select date & time
- Submit

### 4. Admin Panel (Admin Only)
- Login with admin account
- Click "Admin Panel"
- Manage doctors and view all appointments

---

## 🔧 Common Issues & Solutions

### Backend Port Already in Use
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :8000
kill -9 <PID>
```

### Database Connection Error
```bash
# Check PostgreSQL is running
# Windows: Services → PostgreSQL
# Linux: sudo systemctl status postgresql
# Mac: brew services list

# Verify credentials in backend/.env
DATABASE_URL=postgresql://trucare:trucare123@localhost:5432/trucare_clinics
```

### Frontend Build Errors
```bash
cd frontend
rm -rf node_modules package-lock.json .angular
npm install
ng serve
```

### Migration Errors
```bash
cd backend
# Reset database
alembic downgrade base
alembic upgrade head
```

---

## 📚 Next Steps

1. **Customize Settings**: Update clinic info in `frontend/src/environments/`
2. **Add More Doctors**: Use admin panel or API
3. **Setup Email**: Configure SMTP for notifications (future feature)
4. **Deploy to Production**: Follow [DEPLOYMENT.md](DEPLOYMENT.md)
5. **Read API Docs**: Explore [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

---

## 📞 Support & Resources

- **API Documentation**: http://localhost:8000/docs
- **Full Deployment Guide**: [DEPLOYMENT.md](DEPLOYMENT.md)
- **Database Schema**: [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md)
- **API Reference**: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

---

## 🎉 You're All Set!

Your TruCare Clinics application is now running. Start managing appointments, patients, and medical records!

### Default URLs:
- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

Happy coding! 🚀
