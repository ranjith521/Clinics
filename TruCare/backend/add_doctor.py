"""
Script to add Dr. B. V. N. Kumar Sureddi to the database
"""
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy.orm import Session
from app.core.database import SessionLocal, engine, Base
from app.models.models import Doctor

# Create tables if they don't exist
Base.metadata.create_all(bind=engine)

def add_doctor():
    """Add Dr. B. V. N. Kumar Sureddi to the database"""
    db = SessionLocal()
    try:
        # Check if doctor already exists
        existing_doctor = db.query(Doctor).filter(Doctor.name == "Dr. B. V. N. Kumar Sureddi").first()
        if existing_doctor:
            print(f"Doctor already exists with ID: {existing_doctor.id}")
            print(f"Name: {existing_doctor.name}")
            print(f"Specialization: {existing_doctor.specialization}")
            return existing_doctor
        
        # Create new doctor
        new_doctor = Doctor(
            name="Dr. B. V. N. Kumar Sureddi",
            specialization="General Physician",
            experience=20,
            qualification="MBBS, MD",
            phone="9618039327",
            email="dr.bvnkumar@trucare.com",  # Generated email
            availability="All Days: 9 AM - 1 PM",
            consultation_fee=200,
            image_url="Images/Doctors/DrBVNKumarSureddi.png"
        )
        
        db.add(new_doctor)
        db.commit()
        db.refresh(new_doctor)
        
        print("✅ Doctor added successfully!")
        print(f"ID: {new_doctor.id}")
        print(f"Name: {new_doctor.name}")
        print(f"Specialization: {new_doctor.specialization}")
        print(f"Experience: {new_doctor.experience} years")
        print(f"Qualification: {new_doctor.qualification}")
        print(f"Phone: {new_doctor.phone}")
        print(f"Availability: {new_doctor.availability}")
        print(f"Consultation Fee: ₹{new_doctor.consultation_fee}")
        print(f"Image URL: {new_doctor.image_url}")
        
        return new_doctor
    
    except Exception as e:
        print(f"❌ Error adding doctor: {e}")
        db.rollback()
        raise
    finally:
        db.close()

if __name__ == "__main__":
    add_doctor()
