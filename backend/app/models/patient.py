from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    patient_nbr = Column(String(50), unique=True, index=True, nullable=False)
    first_name = Column(String(100), nullable=False)
    last_name = Column(String(100), nullable=False)
    gender = Column(String(20), nullable=False)
    age_group = Column(String(20), nullable=False)  # e.g. "[60-70)"
    contact_number = Column(String(50), nullable=True)
    emergency_contact = Column(String(100), nullable=True)
    assigned_doctor_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    primary_diagnosis_summary = Column(String(255), nullable=True)
    is_anonymized_flag = Column(Boolean, default=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    # Relationships
    assigned_doctor = relationship("User", back_populates="assigned_patients")
    admissions = relationship("Admission", back_populates="patient", cascade="all, delete-orphan")
    medical_history = relationship("MedicalHistory", back_populates="patient", cascade="all, delete-orphan")
    follow_ups = relationship("FollowUp", back_populates="patient", cascade="all, delete-orphan")
    care_gaps = relationship("CareGap", back_populates="patient", cascade="all, delete-orphan")
    predictions = relationship("Prediction", back_populates="patient", cascade="all, delete-orphan")


class Admission(Base):
    __tablename__ = "admissions"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)
    encounter_id = Column(String(50), index=True, nullable=False)
    admission_type_id = Column(Integer, default=1)       # 1=Emergency, 2=Urgent, 3=Elective
    discharge_disposition_id = Column(Integer, default=1) # 1=Discharged to home
    admission_source_id = Column(Integer, default=7)      # 7=Emergency Room
    time_in_hospital = Column(Integer, default=3)
    primary_diagnosis = Column(String(100), nullable=False)    # ICD-9 or category
    secondary_diagnosis = Column(String(100), nullable=True)
    additional_diagnosis = Column(String(100), nullable=True)
    num_lab_procedures = Column(Integer, default=35)
    num_procedures = Column(Integer, default=0)
    num_medications = Column(Integer, default=12)
    number_outpatient = Column(Integer, default=0)
    number_emergency = Column(Integer, default=0)
    number_inpatient = Column(Integer, default=0)
    number_diagnoses = Column(Integer, default=5)
    max_glu_serum = Column(String(20), default="None")    # None, Norm, >200, >300
    A1Cresult = Column(String(20), default="None")        # None, Norm, >7, >8
    insulin = Column(String(20), default="No")            # No, Up, Down, Steady
    metformin = Column(String(20), default="No")          # No, Up, Down, Steady
    diabetes_med = Column(String(10), default="Yes")      # Yes, No
    change = Column(String(10), default="No")             # Ch, No
    admission_date = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    discharge_date = Column(DateTime, nullable=True)
    status = Column(String(50), default="Active")         # Active, Discharged, Pending Review
    readmitted_status = Column(String(20), nullable=True) # "NO", ">30", "<30"

    # Relationships
    patient = relationship("Patient", back_populates="admissions")
    diagnoses = relationship("Diagnosis", back_populates="admission", cascade="all, delete-orphan")
    medications = relationship("Medication", back_populates="admission", cascade="all, delete-orphan")
    treatments = relationship("Treatment", back_populates="admission", cascade="all, delete-orphan")
    discharge_checklist = relationship("DischargeChecklist", back_populates="admission", uselist=False, cascade="all, delete-orphan")
    predictions = relationship("Prediction", back_populates="admission", cascade="all, delete-orphan")
