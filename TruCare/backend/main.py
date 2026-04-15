"""
TruCare Clinics - FastAPI Main Application Entry Point
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

from app.core.config import settings
from app.core.database import engine, Base
from app.api import auth, doctors, appointments, medical_records, admin

# Create database tables
Base.metadata.create_all(bind=engine)

# Create uploads directory if it doesn't exist
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)

# Define frontend images path (absolute path)
FRONTEND_IMAGES_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend", "src", "Images"))

# Initialize FastAPI app
app = FastAPI(
    title=settings.APP_NAME,
    description="Medical Clinic Management System API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for uploads
app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# Mount static files for frontend images (if directory exists)
if os.path.exists(FRONTEND_IMAGES_PATH):
    app.mount("/Images", StaticFiles(directory=FRONTEND_IMAGES_PATH), name="images")

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(doctors.router, prefix="/api/doctors", tags=["Doctors"])
app.include_router(appointments.router, prefix="/api/appointments", tags=["Appointments"])
app.include_router(medical_records.router, prefix="/api/medical-records", tags=["Medical Records"])
app.include_router(admin.router, prefix="/api/admin", tags=["Admin"])

@app.get("/")
async def root():
    """Root endpoint - API health check"""
    return {
        "message": "Welcome to TruCare Clinics API",
        "clinic_name": "TruCare Clinics",
        "location": "Pragathi Nagar, Hyderabad (near NTR Park)",
        "working_hours": "11:00 AM – 5:00 PM (Daily)",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "TruCare Clinics API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
