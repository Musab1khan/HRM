"""
HRM Backend API - FastAPI server for Hierarchical Reasoning Model
Provides REST endpoints for model inference, experiment management, and puzzle visualization
"""

from fastapi import FastAPI, File, UploadFile, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import Optional, List, Dict
import json
import os
import sys
from pathlib import Path

# Add parent directory to path for HRM imports
sys.path.insert(0, str(Path(__file__).parent.parent))

app = FastAPI(
    title="HRM API",
    description="Hierarchical Reasoning Model REST API",
    version="1.0.0"
)

# CORS middleware for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database setup
try:
    from backend.database import engine, Base, get_db
    from backend import models
except ImportError:
    from database import engine, Base, get_db
    import models

Base.metadata.create_all(bind=engine)


# Request/Response Models
class PuzzleInput(BaseModel):
    puzzle_type: str  # "sudoku", "maze", "arc"
    puzzle_data: Dict
    language: Optional[str] = "en"


class InferenceResponse(BaseModel):
    success: bool
    solution: Optional[Dict] = None
    confidence: Optional[float] = None
    steps: Optional[int] = None
    error: Optional[str] = None


class ExperimentCreate(BaseModel):
    name: str
    puzzle_type: str
    description: Optional[str] = None


class ExperimentResponse(BaseModel):
    id: int
    name: str
    puzzle_type: str
    status: str
    created_at: str


# Health check
@app.get("/")
async def root():
    """Root endpoint with API information"""
    return {
        "name": "HRM API",
        "version": "1.0.0",
        "status": "running",
        "endpoints": {
            "health": "/health",
            "inference": "/api/v1/inference",
            "experiments": "/api/v1/experiments",
            "puzzles": "/api/v1/puzzles"
        }
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}


# Model Inference Endpoints
@app.post("/api/v1/inference", response_model=InferenceResponse)
async def run_inference(puzzle: PuzzleInput):
    """
    Run model inference on a puzzle
    Supports: Sudoku, Maze, ARC puzzles
    """
    try:
        # Import HRM model (lazy import to avoid loading on startup)
        # from models.hrm import HRMModel

        # TODO: Load appropriate model based on puzzle_type
        # For now, return mock response
        return InferenceResponse(
            success=True,
            solution={"result": "Solution placeholder"},
            confidence=0.95,
            steps=42,
            error=None
        )
    except Exception as e:
        return InferenceResponse(
            success=False,
            solution=None,
            confidence=None,
            steps=None,
            error=str(e)
        )


@app.post("/api/v1/upload-puzzle")
async def upload_puzzle(file: UploadFile = File(...)):
    """
    Upload a puzzle file (JSON format)
    Returns parsed puzzle data
    """
    try:
        contents = await file.read()
        puzzle_data = json.loads(contents)

        return {
            "success": True,
            "filename": file.filename,
            "puzzle_data": puzzle_data
        }
    except json.JSONDecodeError:
        raise HTTPException(status_code=400, detail="Invalid JSON file")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Experiment Management
@app.get("/api/v1/experiments", response_model=List[ExperimentResponse])
async def list_experiments(db = Depends(get_db)):
    """List all experiments"""
    experiments = db.query(models.Experiment).all()
    return [
        ExperimentResponse(
            id=exp.id,
            name=exp.name,
            puzzle_type=exp.puzzle_type,
            status=exp.status,
            created_at=exp.created_at.isoformat()
        )
        for exp in experiments
    ]


@app.post("/api/v1/experiments", response_model=ExperimentResponse)
async def create_experiment(experiment: ExperimentCreate, db = Depends(get_db)):
    """Create a new experiment"""
    db_experiment = models.Experiment(
        name=experiment.name,
        puzzle_type=experiment.puzzle_type,
        description=experiment.description,
        status="pending"
    )
    db.add(db_experiment)
    db.commit()
    db.refresh(db_experiment)

    return ExperimentResponse(
        id=db_experiment.id,
        name=db_experiment.name,
        puzzle_type=db_experiment.puzzle_type,
        status=db_experiment.status,
        created_at=db_experiment.created_at.isoformat()
    )


@app.get("/api/v1/experiments/{experiment_id}")
async def get_experiment(experiment_id: int, db = Depends(get_db)):
    """Get experiment details"""
    experiment = db.query(models.Experiment).filter(
        models.Experiment.id == experiment_id
    ).first()

    if not experiment:
        raise HTTPException(status_code=404, detail="Experiment not found")

    return {
        "id": experiment.id,
        "name": experiment.name,
        "puzzle_type": experiment.puzzle_type,
        "description": experiment.description,
        "status": experiment.status,
        "created_at": experiment.created_at.isoformat(),
        "updated_at": experiment.updated_at.isoformat()
    }


# Puzzle Endpoints
@app.get("/api/v1/puzzles/types")
async def get_puzzle_types():
    """Get available puzzle types"""
    return {
        "types": [
            {
                "id": "sudoku",
                "name": "Sudoku",
                "description": "9x9 Sudoku puzzles (extreme difficulty)",
                "name_ur": "سوڈوکو"
            },
            {
                "id": "maze",
                "name": "Maze",
                "description": "30x30 maze pathfinding",
                "name_ur": "بھولبلیا"
            },
            {
                "id": "arc",
                "name": "ARC",
                "description": "Abstraction and Reasoning Corpus",
                "name_ur": "اے آر سی"
            }
        ]
    }


@app.get("/api/v1/puzzles/examples/{puzzle_type}")
async def get_example_puzzles(puzzle_type: str):
    """Get example puzzles for a given type"""
    # TODO: Load actual example puzzles from data directory
    return {
        "puzzle_type": puzzle_type,
        "examples": []
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
