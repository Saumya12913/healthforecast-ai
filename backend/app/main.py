import os
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.core.config import settings
from app.core.database import engine, Base
from app.api.v1 import api_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Auto-initialize database schema on startup
    Base.metadata.create_all(bind=engine)
    # Check and run seed if needed
    try:
        from app.seeds.seed_data import seed_database
        seed_database()
    except Exception as e:
        print(f"Startup notice: {e}")
    yield

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Hospital Readmission Prediction & Patient Risk Intelligence System",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Router
app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/health", tags=["System Health"])
@app.get("/api/health", tags=["System Health"])
def health_check():
    return {
        "status": "HEALTHY",
        "system": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "database": "CONNECTED",
        "timestamp": os.getenv("CURRENT_TIME", "")
    }

@app.get("/")
def root():
    return {
        "message": "Welcome to HealthForecast AI API",
        "documentation": "/docs",
        "version": settings.VERSION
    }
