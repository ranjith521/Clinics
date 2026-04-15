# TruCare Clinics - Medical Clinic Management System

A production-ready web application for TruCare Clinics located in Pragathi Nagar, Hyderabad.

## 🏥 About

**TruCare Clinics**  
Location: Pragathi Nagar, Hyderabad (near NTR Park)  
Working Hours: 11:00 AM – 5:00 PM (Daily)

## 🧩 Tech Stack

### Frontend
- Angular 17+ (latest)
- Angular Material UI
- Responsive Design (Mobile + Desktop)

### Backend
- Python 3.11+
- FastAPI
- SQLAlchemy ORM
- JWT Authentication
- Pydantic

### Database
- PostgreSQL 15+

## 📁 Project Structure

```
├── backend/                 # FastAPI Backend
│   ├── app/
│   │   ├── api/            # API routes
│   │   ├── core/           # Core configs
│   │   ├── models/         # Database models
│   │   ├── schemas/        # Pydantic schemas
│   │   ├── services/       # Business logic
│   │   └── utils/          # Utilities
│   ├── alembic/            # Database migrations
│   ├── requirements.txt
│   └── main.py
├── frontend/               # Angular Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── modules/
│   │   │   ├── services/
│   │   │   ├── guards/
│   │   │   └── models/
│   │   └── environments/
│   └── angular.json
└── docker-compose.yml
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.11+
- PostgreSQL 15+
- Angular CLI: `npm install -g @angular/cli`

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment variables
cp .env.example .env
# Edit .env with your database credentials

# Run migrations
alembic upgrade head

# Start server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: http://localhost:8000  
API Documentation (Swagger): http://localhost:8000/docs

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
ng serve

# Build for production
ng build --configuration production
```

Frontend will be available at: http://localhost:4200

### Docker Setup (Optional)

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Doctors
- `GET /api/doctors` - List all doctors
- `GET /api/doctors/{id}` - Get doctor details
- `POST /api/doctors` - Add new doctor (Admin)
- `PUT /api/doctors/{id}` - Update doctor (Admin)
- `DELETE /api/doctors/{id}` - Delete doctor (Admin)

### Appointments
- `GET /api/appointments` - List all appointments
- `GET /api/appointments/user/{user_id}` - User appointments
- `POST /api/appointments` - Book appointment
- `PUT /api/appointments/{id}` - Update appointment
- `DELETE /api/appointments/{id}` - Cancel appointment

### Medical Records
- `POST /api/medical-records/upload` - Upload record
- `GET /api/medical-records/{user_id}` - Get user records
- `GET /api/medical-records/download/{file_id}` - Download file

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/users` - List all users

## 🔐 Security Features

- Password hashing using bcrypt
- JWT-based authentication
- Role-based access control (Admin/Patient)
- CORS configuration
- SQL injection protection via ORM
- Input validation using Pydantic

## 🎨 Frontend Features

- Responsive Material Design
- Patient Dashboard
- Doctor Listing & Details
- Appointment Booking Calendar
- Medical Records Management
- Admin Panel
- Route Guards for Authentication

## 📊 Database Schema

### Tables
1. **users** - User accounts (patients & admin)
2. **doctors** - Doctor information
3. **appointments** - Appointment bookings
4. **medical_records** - Patient medical records

## 🧪 Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
cd frontend
ng test
ng e2e
```

## 📝 License

MIT License

## 👥 Contact

TruCare Clinics  
Pragathi Nagar, Hyderabad  
Near NTR Park
