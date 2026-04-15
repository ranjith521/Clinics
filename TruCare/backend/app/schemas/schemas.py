"""
Pydantic schemas for request/response validation
"""

from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional, List
from datetime import datetime
from app.models.models import UserRole, AppointmentStatus

# ==================== Auth Schemas ====================

class UserBase(BaseModel):
    """Base user schema"""
    email: EmailStr
    name: str = Field(..., min_length=2, max_length=100)
    phone: Optional[str] = None
    address: Optional[str] = None

class UserCreate(UserBase):
    """Schema for user registration"""
    password: str = Field(..., min_length=6, max_length=100)
    role: UserRole = UserRole.PATIENT

class UserLogin(BaseModel):
    """Schema for user login"""
    email: EmailStr
    password: str

class UserResponse(UserBase):
    """Schema for user response"""
    id: int
    role: UserRole
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)

class Token(BaseModel):
    """Schema for JWT token response"""
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

# ==================== Doctor Schemas ====================

class DoctorBase(BaseModel):
    """Base doctor schema"""
    name: str = Field(..., min_length=2, max_length=100)
    specialization: str = Field(..., max_length=100)
    experience: int = Field(..., ge=0, le=70)
    qualification: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    availability: Optional[str] = None
    consultation_fee: int = Field(default=500, ge=0)
    image_url: Optional[str] = None

class DoctorCreate(DoctorBase):
    """Schema for creating a doctor"""
    pass

class DoctorUpdate(BaseModel):
    """Schema for updating a doctor"""
    name: Optional[str] = None
    specialization: Optional[str] = None
    experience: Optional[int] = None
    qualification: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    availability: Optional[str] = None
    consultation_fee: Optional[int] = None
    image_url: Optional[str] = None

class DoctorResponse(DoctorBase):
    """Schema for doctor response"""
    id: int
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)

# ==================== Appointment Schemas ====================

class AppointmentBase(BaseModel):
    """Base appointment schema"""
    doctor_id: int
    appointment_date: datetime
    symptoms: Optional[str] = None

class AppointmentCreate(AppointmentBase):
    """Schema for creating an appointment"""
    pass

class AppointmentUpdate(BaseModel):
    """Schema for updating an appointment"""
    appointment_date: Optional[datetime] = None
    status: Optional[AppointmentStatus] = None
    symptoms: Optional[str] = None
    notes: Optional[str] = None

class AppointmentResponse(BaseModel):
    """Schema for appointment response"""
    id: int
    user_id: int
    doctor_id: int
    appointment_date: datetime
    status: AppointmentStatus
    symptoms: Optional[str]
    notes: Optional[str]
    created_at: datetime
    
    # Nested objects
    user: UserResponse
    doctor: DoctorResponse
    
    model_config = ConfigDict(from_attributes=True)

# ==================== Medical Record Schemas ====================

class MedicalRecordBase(BaseModel):
    """Base medical record schema"""
    description: Optional[str] = None

class MedicalRecordCreate(MedicalRecordBase):
    """Schema for creating a medical record"""
    pass

class MedicalRecordResponse(BaseModel):
    """Schema for medical record response"""
    id: int
    user_id: int
    file_name: str
    file_path: str
    file_type: Optional[str]
    file_size: Optional[int]
    description: Optional[str]
    uploaded_at: datetime
    
    model_config = ConfigDict(from_attributes=True)

# ==================== Admin Schemas ====================

class DashboardStats(BaseModel):
    """Schema for admin dashboard statistics"""
    total_users: int
    total_doctors: int
    total_appointments: int
    total_today_appointments: int
    pending_appointments: int
    completed_appointments: int
    cancelled_appointments: int

class MessageResponse(BaseModel):
    """Generic message response"""
    message: str
