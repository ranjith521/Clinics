"""
Appointments API Routes
"""

from typing import List
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.models import Appointment, Doctor, User, AppointmentStatus
from app.schemas.schemas import AppointmentCreate, AppointmentUpdate, AppointmentResponse, MessageResponse
from app.api.deps import get_current_active_user, require_admin

router = APIRouter()

@router.get("/", response_model=List[AppointmentResponse])
async def get_all_appointments(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    """
    Get all appointments (Admin only)
    
    - **skip**: Number of records to skip
    - **limit**: Maximum records to return
    
    Requires: Admin role
    """
    appointments = db.query(Appointment).offset(skip).limit(limit).all()
    return appointments

@router.get("/user/{user_id}", response_model=List[AppointmentResponse])
async def get_user_appointments(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Get appointments for a specific user
    
    - **user_id**: User ID
    
    Users can only view their own appointments unless admin
    """
    # Check authorization
    if current_user.id != user_id and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view these appointments"
        )
    
    appointments = db.query(Appointment).filter(Appointment.user_id == user_id).all()
    return appointments

@router.get("/my-appointments", response_model=List[AppointmentResponse])
async def get_my_appointments(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Get current user's appointments
    
    Requires: Authentication
    """
    appointments = db.query(Appointment).filter(Appointment.user_id == current_user.id).all()
    return appointments

@router.post("/", response_model=AppointmentResponse, status_code=status.HTTP_201_CREATED)
async def create_appointment(
    appointment_data: AppointmentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Book a new appointment
    
    - **doctor_id**: Doctor ID
    - **appointment_date**: Date and time of appointment
    - **symptoms**: Patient symptoms (optional)
    
    Requires: Authentication
    """
    # Verify doctor exists
    doctor = db.query(Doctor).filter(Doctor.id == appointment_data.doctor_id).first()
    if not doctor:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Doctor not found"
        )
    
    # Check for double booking (same doctor, same time)
    existing_appointment = db.query(Appointment).filter(
        Appointment.doctor_id == appointment_data.doctor_id,
        Appointment.appointment_date == appointment_data.appointment_date,
        Appointment.status == AppointmentStatus.BOOKED
    ).first()
    
    if existing_appointment:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This time slot is already booked for this doctor"
        )
    
    # Check if appointment is in the past
    if appointment_data.appointment_date < datetime.now():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot book appointment in the past"
        )
    
    # Create appointment
    new_appointment = Appointment(
        user_id=current_user.id,
        doctor_id=appointment_data.doctor_id,
        appointment_date=appointment_data.appointment_date,
        symptoms=appointment_data.symptoms,
        status=AppointmentStatus.BOOKED
    )
    
    db.add(new_appointment)
    db.commit()
    db.refresh(new_appointment)
    
    return new_appointment

@router.put("/{appointment_id}", response_model=AppointmentResponse)
async def update_appointment(
    appointment_id: int,
    appointment_data: AppointmentUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Update an appointment
    
    - **appointment_id**: Appointment ID
    
    Users can update their own appointments, admins can update any
    """
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appointment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Appointment not found"
        )
    
    # Check authorization
    if appointment.user_id != current_user.id and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this appointment"
        )
    
    # Update fields
    update_data = appointment_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(appointment, field, value)
    
    db.commit()
    db.refresh(appointment)
    
    return appointment

@router.delete("/{appointment_id}", response_model=MessageResponse)
async def cancel_appointment(
    appointment_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Cancel an appointment (sets status to cancelled)
    
    - **appointment_id**: Appointment ID
    
    Users can cancel their own appointments, admins can cancel any
    """
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appointment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Appointment not found"
        )
    
    # Check authorization
    if appointment.user_id != current_user.id and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to cancel this appointment"
        )
    
    appointment.status = AppointmentStatus.CANCELLED
    db.commit()
    
    return {"message": "Appointment cancelled successfully"}
