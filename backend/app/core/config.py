import os
from typing import List
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "HealthForecast AI"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api"
    SECRET_KEY: str = "healthforecast-super-secret-production-key-change-in-env-2026"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours

    # Database
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL", 
        "sqlite:///./healthforecast.db"
    )

    # CORS
    CORS_ORIGINS: List[str] = [
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://localhost:80",
        "*"
    ]

    # ML & Data
    BASE_DIR: str = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    DATASET_PATH: str = os.path.join(BASE_DIR, "data", "diabetic_data.csv")
    MODEL_DIR: str = os.path.join(BASE_DIR, "app", "ml", "saved_models")

    # Risk Score Thresholds (Configurable)
    LOW_RISK_THRESHOLD: float = 0.25
    HIGH_RISK_THRESHOLD: float = 0.55

    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()
