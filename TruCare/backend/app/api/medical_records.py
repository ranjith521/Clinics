"""
Medical Records API Routes
"""

import os
import uuid
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.config import settings
from app.models.models import MedicalRecord, User
from app.schemas.schemas import MedicalRecordResponse, MessageResponse
from app.api.deps import get_current_active_user

router = APIRouter()

@router.post("/upload", response_model=MedicalRecordResponse, status_code=status.HTTP_201_CREATED)
async def upload_medical_record(
    file: UploadFile = File(...),
    description: str = "",
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Upload a medical record file
    
    - **file**: Medical record file (PDF, image, etc.)
    - **description**: Optional description
    
    Requires: Authentication
    """
    # Validate file size
    contents = await file.read()
    file_size = len(contents)
    
    if file_size > settings.MAX_FILE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"File size exceeds maximum allowed size of {settings.MAX_FILE_SIZE} bytes"
        )
    
    # Generate unique filename
    file_extension = os.path.splitext(file.filename)[1]
    unique_filename = f"{uuid.uuid4()}{file_extension}"
    file_path = os.path.join(settings.UPLOAD_DIR, unique_filename)
    
    # Save file
    with open(file_path, "wb") as f:
        f.write(contents)
    
    # Create database record
    medical_record = MedicalRecord(
        user_id=current_user.id,
        file_name=file.filename,
        file_path=file_path,
        file_type=file.content_type,
        file_size=file_size,
        description=description
    )
    
    db.add(medical_record)
    db.commit()
    db.refresh(medical_record)
    
    return medical_record

@router.get("/my-records", response_model=List[MedicalRecordResponse])
async def get_my_medical_records(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Get current user's medical records
    
    Requires: Authentication
    """
    records = db.query(MedicalRecord).filter(MedicalRecord.user_id == current_user.id).all()
    return records

@router.get("/{user_id}", response_model=List[MedicalRecordResponse])
async def get_user_medical_records(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Get medical records for a specific user
    
    - **user_id**: User ID
    
    Users can only view their own records unless admin
    """
    # Check authorization
    if current_user.id != user_id and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view these medical records"
        )
    
    records = db.query(MedicalRecord).filter(MedicalRecord.user_id == user_id).all()
    return records

@router.get("/download/{record_id}")
async def download_medical_record(
    record_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Download a medical record file
    
    - **record_id**: Medical record ID
    
    Users can only download their own records unless admin
    """
    record = db.query(MedicalRecord).filter(MedicalRecord.id == record_id).first()
    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Medical record not found"
        )
    
    # Check authorization
    if record.user_id != current_user.id and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to download this file"
        )
    
    # Check if file exists
    if not os.path.exists(record.file_path):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="File not found on server"
        )
    
    return FileResponse(
        path=record.file_path,
        filename=record.file_name,
        media_type=record.file_type or 'application/octet-stream'
    )

@router.delete("/{record_id}", response_model=MessageResponse)
async def delete_medical_record(
    record_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Delete a medical record
    
    - **record_id**: Medical record ID
    
    Users can delete their own records, admins can delete any
    """
    record = db.query(MedicalRecord).filter(MedicalRecord.id == record_id).first()
    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Medical record not found"
        )
    
    # Check authorization
    if record.user_id != current_user.id and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this record"
        )
    
    # Delete file from filesystem
    if os.path.exists(record.file_path):
        os.remove(record.file_path)
    
    # Delete database record
    db.delete(record)
    db.commit()
    
    return {"message": "Medical record deleted successfully"}
