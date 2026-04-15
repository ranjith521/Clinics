"""
Script to create an admin account
"""
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy.orm import Session
from app.core.database import SessionLocal
from app.models.models import User, UserRole
from app.core.security import get_password_hash

def create_admin():
    """Create admin account"""
    db = SessionLocal()
    try:
        # Admin credentials
        admin_email = "admin@trucare.com"
        admin_password = "admin123"
        admin_name = "Admin User"
        
        # Check if admin already exists
        existing_admin = db.query(User).filter(User.email == admin_email).first()
        if existing_admin:
            print(f"⚠️ Admin account already exists!")
            print(f"Email: {existing_admin.email}")
            print(f"Name: {existing_admin.name}")
            print(f"Role: {existing_admin.role}")
            print(f"\nYou can login with:")
            print(f"Email: {admin_email}")
            print(f"Password: {admin_password}")
            return existing_admin
        
        # Create new admin user
        hashed_password = get_password_hash(admin_password)
        new_admin = User(
            name=admin_name,
            email=admin_email,
            password_hash=hashed_password,
            role=UserRole.ADMIN,
            phone="9876543210",
            address="Pragathi Nagar, Hyderabad"
        )
        
        db.add(new_admin)
        db.commit()
        db.refresh(new_admin)
        
        print("✅ Admin account created successfully!")
        print(f"\n{'='*50}")
        print(f"Admin Credentials:")
        print(f"{'='*50}")
        print(f"Email:    {admin_email}")
        print(f"Password: {admin_password}")
        print(f"Name:     {admin_name}")
        print(f"Role:     {new_admin.role}")
        print(f"{'='*50}")
        print(f"\nYou can now login at: http://localhost:4200/login")
        print(f"API Documentation: http://localhost:8000/docs")
        
        return new_admin
    
    except Exception as e:
        print(f"❌ Error creating admin: {e}")
        db.rollback()
        raise
    finally:
        db.close()

if __name__ == "__main__":
    create_admin()
