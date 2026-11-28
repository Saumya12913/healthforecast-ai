from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Boolean, DateTime, Float, ForeignKey, Text
from sqlalchemy.orm import relationship
from app.core.database import Base

class MedicalHistory(Base):
    __tablename__ = "medical_history"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)
    condition_name = Column(String(200), nullable=False)
    icd9_code = Column(String(50), nullable=True)
    diagnosed_date = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    status = Column(String(50), default="Active")  # Active, Chronic, In Remission
    notes = Column(Text, nullable=True)

    patient = relationship("Patient", back_populates="medical_history")


class Diagnosis(Base):
    __tablename__ = "diagnoses"

    id = Column(Integer, primary_key=True, index=True)
    admission_id = Column(Integer, ForeignKey("admissions.id"), nullable=False)
    code = Column(String(50), nullable=False)
    description = Column(String(255), nullable=False)
    type = Column(String(50), default="primary") # primary, secondary, tertiary

    admission = relationship("Admission", back_populates="diagnoses")


class Medication(Base):
    __tablename__ = "medications"

    id = Column(Integer, primary_key=True, index=True)
    admission_id = Column(Integer, ForeignKey("admissions.id"), nullable=False)
    drug_name = Column(String(150), nullable=False)
    dosage = Column(String(100), nullable=False)
    frequency = Column(String(100), default="Once Daily")
    route = Column(String(50), default="Oral")
    status = Column(String(50), default="Active")
    response_trend = Column(String(50), default="Stable")

    admission = relationship("Admission", back_populates="medications")


class Treatment(Base):
    __tablename__ = "treatments"

    id = Column(Integer, primary_key=True, index=True)
    admission_id = Column(Integer, ForeignKey("admissions.id"), nullable=False)
    treatment_name = Column(String(200), nullable=False)
    category = Column(String(100), default="Pharmacotherapy") # Pharmacotherapy, Surgical, Monitoring, Dietary, Rehabilitation
    start_date = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    end_date = Column(DateTime, nullable=True)
    effectiveness_score = Column(Float, default=85.0)
    outcome = Column(String(100), default="Improving") # Marked Improvement, Moderate Improvement, Stable, Non-responsive
    clinical_notes = Column(Text, nullable=True)

    admission = relationship("Admission", back_populates="treatments")


class FollowUp(Base):
    __tablename__ = "follow_ups"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)
    doctor_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    scheduled_date = Column(DateTime, nullable=False)
    status = Column(String(50), default="SCHEDULED") # SCHEDULED, COMPLETED, MISSED, CANCELLED
    notes = Column(Text, nullable=True)
    reminder_sent = Column(Boolean, default=False)
    completed_date = Column(DateTime, nullable=True)

    patient = relationship("Patient", back_populates="follow_ups")


class DischargeChecklist(Base):
    __tablename__ = "discharge_checklists"

    id = Column(Integer, primary_key=True, index=True)
    admission_id = Column(Integer, ForeignKey("admissions.id"), unique=True, nullable=False)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)
    documentation_done = Column(Boolean, default=False)
    med_reconciliation_done = Column(Boolean, default=False)
    follow_up_booked = Column(Boolean, default=False)
    patient_education_done = Column(Boolean, default=False)
    pending_tests_cleared = Column(Boolean, default=False)
    readiness_status = Column(String(50), default="NOT_READY") # NOT_READY, PENDING_REVIEW, READY
    clinical_notes = Column(Text, nullable=True)
    updated_by_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    admission = relationship("Admission", back_populates="discharge_checklist")


class CareGap(Base):
    __tablename__ = "care_gaps"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)
    gap_type = Column(String(100), nullable=False) # e.g. "Overdue Follow-up", "Elevated HbA1c", "Missing Medication Review"
    description = Column(Text, nullable=False)
    priority = Column(String(20), default="Medium") # High, Medium, Low
    detected_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    status = Column(String(50), default="Open") # Open, In Progress, Resolved
    resolution_notes = Column(Text, nullable=True)

    patient = relationship("Patient", back_populates="care_gaps")
