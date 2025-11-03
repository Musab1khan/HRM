# Developer Setup Guide

## Prerequisites

### Required Software
- **Python 3.11+**: [Download](https://www.python.org/downloads/)
- **Node.js 22+**: [Download](https://nodejs.org/)
- **Git**: [Download](https://git-scm.com/)
- **Docker** (optional): [Download](https://www.docker.com/)

### Recommended Tools
- VS Code or PyCharm
- Postman or Thunder Client (API testing)
- Git Bash (Windows users)

## Local Development Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sapientinc/HRM.git
cd HRM
```

### 2. Backend Setup

#### Install Python Dependencies

```bash
# Core ML dependencies
pip install -r requirements.txt

# Backend API dependencies
pip install -r backend/requirements.txt
```

#### Configure Environment

```bash
cp .env.example .env
# Edit .env with your settings
```

#### Run Backend Server

```bash
cd backend
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at: `http://localhost:8000`

API Documentation (Swagger): `http://localhost:8000/docs`

### 3. Frontend Setup

#### Install Dependencies

```bash
cd frontend
npm install
```

#### Configure Environment

```bash
cp .env.example .env
# Verify VITE_API_URL=http://localhost:8000
```

#### Run Development Server

```bash
npm run dev
```

The frontend will be available at: `http://localhost:5173`

### 4. Database Setup

The application uses SQLite by default. The database file `hrm.db` will be created automatically on first run.

For PostgreSQL (production):

```bash
# Install PostgreSQL
# Update DATABASE_URL in .env:
DATABASE_URL=postgresql://user:password@localhost/hrm

# Run migrations (if implemented)
# python backend/migrate.py
```

## Running Tests

### E2E Tests with Playwright

```bash
# Install Playwright
pip install pytest pytest-playwright
python -m playwright install chromium

# Run tests (ensure backend and frontend are running)
pytest tests/e2e/test_app.py -v
```

### Manual API Testing

```bash
# Health check
curl http://localhost:8000/health

# Get puzzle types
curl http://localhost:8000/api/v1/puzzles/types

# List experiments
curl http://localhost:8000/api/v1/experiments
```

## Docker Setup (Alternative)

### Build and Run with Docker Compose

```bash
# Build images
docker-compose build

# Start services
docker-compose up

# Stop services
docker-compose down
```

Services:
- Frontend: `http://localhost:80`
- Backend: `http://localhost:8000`

## Project Structure

```
HRM/
├── backend/              # FastAPI backend
│   ├── main.py          # API endpoints
│   ├── models.py        # Database models
│   ├── database.py      # DB configuration
│   └── requirements.txt # Backend dependencies
├── frontend/            # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── i18n.js     # Internationalization
│   │   ├── App.jsx     # Main app
│   │   └── App.css     # Global styles
│   └── package.json    # Frontend dependencies
├── models/              # HRM ML models
├── dataset/             # Training data
├── tests/               # Test suite
│   └── e2e/            # Playwright tests
├── docs/                # Documentation
├── artifacts/           # Build artifacts
└── deliverable/         # Production package
```

## Common Issues

### Port Already in Use

```bash
# Find process using port 8000
# Windows
netstat -ano | findstr :8000

# Linux/Mac
lsof -i :8000

# Kill the process or use different port
uvicorn main:app --port 8001
```

### Module Not Found

```bash
# Ensure you're in correct directory
cd backend  # for backend
cd frontend # for frontend

# Reinstall dependencies
pip install -r requirements.txt  # backend
npm install  # frontend
```

### CORS Errors

Verify CORS middleware in `backend/main.py` allows your frontend origin:

```python
allow_origins=["http://localhost:5173", "http://localhost:3000"]
```

### Database Locked

```bash
# SQLite database locked
# Close all connections or delete hrm.db
rm backend/hrm.db
# Restart backend to recreate
```

## Development Workflow

1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes
3. Test locally (backend + frontend + E2E)
4. Commit: `git commit -m "feat: your feature"`
5. Push: `git push origin feature/your-feature`
6. Create Pull Request

## Code Style

### Python (Backend)
- PEP 8 style guide
- Type hints recommended
- Docstrings for functions

### JavaScript (Frontend)
- ES6+ syntax
- Functional components with hooks
- Descriptive variable names

## Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Playwright Documentation](https://playwright.dev/)
- [Docker Documentation](https://docs.docker.com/)

## Getting Help

- GitHub Issues: [Report bugs](https://github.com/sapientinc/HRM/issues)
- Discord Community: [Join here](https://discord.gg/sapient)
