"""
Application configuration settings using Pydantic
"""

from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    """Application settings loaded from environment variables"""
    
    # Database
    DATABASE_URL: str
    
    # Security
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # Application
    APP_NAME: str = "TruCare Clinics API"
    DEBUG: bool = False
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:4200",
        "http://192.168.0.3:4200",
        "http://127.0.0.1:4200"
    ]
    
    # File Upload
    UPLOAD_DIR: str = "uploads"
    MAX_FILE_SIZE: int = 10485760  # 10MB
    
    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()
