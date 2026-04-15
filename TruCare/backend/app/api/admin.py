"""
Admin API Routes
"""

from typing import List
from datetime import datetime, date
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.core.database import get_db
from app.models.models import User, Doctor, Appointment, MedicalRecord, AppointmentStatus
from app.schemas.schemas import DashboardStats, UserResponse
from app.api.deps import require_admin

router = APIRouter()

@router.get("/dashboard", response_model=DashboardStats)
async def get_dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    """
    Get admin dashboard statistics
    
    Requires: Admin role
    """
    # Count totals
    total_users = db.query(User).count()
    total_doctors = db.query(Doctor).count()
    total_appointments = db.query(Appointment).count()
    
    # Today's appointments
    today = date.today()
    total_today_appointments = db.query(Appointment).filter(
        func.date(Appointment.appointment_date) == today
    ).count()
    
    # Appointments by status
    pending_appointments = db.query(Appointment).filter(
        Appointment.status == AppointmentStatus.BOOKED
    ).count()
    
    completed_appointments = db.query(Appointment).filter(
        Appointment.status == AppointmentStatus.COMPLETED
    ).count()
    
    cancelled_appointments = db.query(Appointment).filter(
        Appointment.status == AppointmentStatus.CANCELLED
    ).count()
    
    return {
        "total_users": total_users,
        "total_doctors": total_doctors,
        "total_appointments": total_appointments,
        "total_today_appointments": total_today_appointments,
        "pending_appointments": pending_appointments,
        "completed_appointments": completed_appointments,
        "cancelled_appointments": cancelled_appointments
    }

@router.get("/users", response_model=List[UserResponse])
async def get_all_users(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    """
    Get all users (Admin only)
    
    - **skip**: Number of records to skip
    - **limit**: Maximum records to return
    
    Requires: Admin role
    """
    users = db.query(User).offset(skip).limit(limit).all()
    return users
