"""Database models for HRM API"""

from sqlalchemy import Column, Integer, String, Text, DateTime, Float, JSON
from sqlalchemy.sql import func
from .database import Base


class Experiment(Base):
    """Experiment tracking model"""
    __tablename__ = "experiments"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    puzzle_type = Column(String(50), nullable=False)
    description = Column(Text, nullable=True)
    status = Column(String(50), default="pending")  # pending, running, completed, failed
    config = Column(JSON, nullable=True)
    results = Column(JSON, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now(), server_default=func.now())


class Inference(Base):
    """Model inference tracking"""
    __tablename__ = "inferences"

    id = Column(Integer, primary_key=True, index=True)
    experiment_id = Column(Integer, nullable=True)
    puzzle_type = Column(String(50), nullable=False)
    puzzle_data = Column(JSON, nullable=False)
    solution = Column(JSON, nullable=True)
    confidence = Column(Float, nullable=True)
    steps = Column(Integer, nullable=True)
    execution_time_ms = Column(Float, nullable=True)
    status = Column(String(50), default="pending")
    error_message = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class Model(Base):
    """Trained model registry"""
    __tablename__ = "models"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    puzzle_type = Column(String(50), nullable=False)
    checkpoint_path = Column(String(500), nullable=False)
    training_samples = Column(Integer, nullable=True)
    accuracy = Column(Float, nullable=True)
    model_metadata = Column(JSON, nullable=True)
    is_active = Column(Integer, default=0)  # 0=inactive, 1=active
    created_at = Column(DateTime(timezone=True), server_default=func.now())
