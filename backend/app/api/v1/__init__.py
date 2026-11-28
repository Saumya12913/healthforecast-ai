from fastapi import APIRouter
from app.api.v1.auth import router as auth_router
from app.api.v1.users import router as users_router
from app.api.v1.patients import router as patients_router
from app.api.v1.admissions import router as admissions_router
from app.api.v1.predictions import router as predictions_router
from app.api.v1.analytics import router as analytics_router
from app.api.v1.treatments import router as treatments_router
from app.api.v1.discharge import router as discharge_router
from app.api.v1.followups import router as followups_router
from app.api.v1.care_gaps import router as care_gaps_router
from app.api.v1.datasets import router as datasets_router
from app.api.v1.reports import router as reports_router
from app.api.v1.audit_logs import router as audit_logs_router
from app.api.v1.notifications import router as notifications_router

api_router = APIRouter()
api_router.include_router(auth_router)
api_router.include_router(users_router)
api_router.include_router(patients_router)
api_router.include_router(admissions_router)
api_router.include_router(predictions_router)
api_router.include_router(analytics_router)
api_router.include_router(treatments_router)
api_router.include_router(discharge_router)
api_router.include_router(followups_router)
api_router.include_router(care_gaps_router)
api_router.include_router(datasets_router)
api_router.include_router(reports_router)
api_router.include_router(audit_logs_router)
api_router.include_router(notifications_router)
