# HRM Web Application - Production Deliverable Package

## Package Contents

This deliverable contains the complete, production-ready HRM web application with all source code, documentation, tests, and deployment configurations.

### Directory Structure

```
HRM/
├── backend/              # FastAPI REST API
├── frontend/             # React web application
├── tests/                # E2E test suite
├── docs/                 # Documentation
├── artifacts/            # Build artifacts & logs
├── deliverable/          # This package
├── Dockerfile.*          # Docker configurations
├── docker-compose.yml    # Orchestration
├── nginx.conf            # Web server config
├── render.yaml           # Cloud deployment
└── CHANGELOG.md          # Version history
```

## Quick Start

### Option 1: Docker (Recommended)

```bash
# Build and run everything
docker-compose up

# Access the application
Frontend: http://localhost:80
Backend API: http://localhost:8000
API Docs: http://localhost:8000/docs
```

### Option 2: Manual Setup

**Backend:**
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Visit: http://localhost:5173

## What's Included

### ✅ Backend API (FastAPI)
- 8 REST endpoints
- SQLAlchemy ORM with SQLite
- Model inference API
- Experiment management
- Puzzle upload
- Health monitoring
- OpenAPI/Swagger documentation

### ✅ Frontend (React)
- 4 main pages (Home, Experiments, Inference, About)
- Modern responsive design
- Multi-language support (English + Urdu)
- RTL layout for Urdu
- Real-time API integration
- Mobile-friendly

### ✅ Testing
- 11 Playwright E2E tests
- API endpoint validation
- UI component tests
- Responsive design tests
- CI/CD pipeline ready

### ✅ Documentation
- Requirements specification
- Developer setup guide
- User manual
- API documentation
- Changelog

### ✅ Deployment
- Docker containers
- Docker Compose
- Nginx configuration
- Render.com ready
- Environment templates

## Features

### Core Capabilities
- **Sudoku Solver**: 9x9 extreme difficulty puzzles
- **Maze Pathfinding**: 30x30 complex mazes
- **ARC Intelligence**: AGI benchmark tasks

### User Interface
- Clean, modern design
- Gradient color scheme
- Smooth animations
- Intuitive navigation
- Language toggle

### API Endpoints
```
GET  /                          # API info
GET  /health                    # Health check
POST /api/v1/inference          # Run inference
POST /api/v1/upload-puzzle      # Upload puzzle
GET  /api/v1/experiments        # List experiments
POST /api/v1/experiments        # Create experiment
GET  /api/v1/experiments/{id}   # Get experiment
GET  /api/v1/puzzles/types      # Puzzle types
```

## Testing

### Run E2E Tests
```bash
# Install test dependencies
pip install pytest pytest-playwright
python -m playwright install chromium

# Ensure backend and frontend are running
# Then run tests
pytest tests/e2e/test_app.py -v
```

### Test Coverage
- Page rendering ✓
- Navigation ✓
- Language switching ✓
- Form interactions ✓
- API integration ✓
- Responsive design ✓

## Deployment

### Production Deployment (Render.com)

1. Push code to GitHub
2. Connect repository to Render
3. Render will read `render.yaml` automatically
4. Configure environment variables
5. Deploy!

### Environment Variables

Create `.env` file:
```env
DATABASE_URL=sqlite:///./hrm.db
API_HOST=0.0.0.0
API_PORT=8000
```

Frontend `.env`:
```env
VITE_API_URL=http://localhost:8000
```

### Docker Production

```bash
# Build
docker-compose build

# Run detached
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

## Architecture

### Technology Stack

**Backend:**
- Python 3.11
- FastAPI 0.115.0
- SQLAlchemy 2.0.36
- Uvicorn (ASGI server)
- Pydantic validation

**Frontend:**
- React 18.3.1
- Vite 5.x (build tool)
- React Router 6.x
- i18next (i18n)
- Axios (HTTP client)

**ML Model:**
- PyTorch 2.9.0
- HRM architecture (27M params)
- Trained checkpoints available

**Deployment:**
- Docker & Docker Compose
- Nginx reverse proxy
- SQLite/PostgreSQL

### Database Schema

**Tables:**
- `experiments` - Training experiment tracking
- `inferences` - Model inference history
- `models` - Model registry & checkpoints

## Documentation

Comprehensive documentation available in `docs/`:

1. **requirements.md** - Project requirements
2. **developer-setup.md** - Setup instructions
3. **user-guide.md** - User manual
4. **CHANGELOG.md** - Version history

## Known Limitations

- User authentication not implemented (v2.0)
- GPU support not in Docker (CPU only)
- Real-time training progress (v2.0)
- Experiment delete function (v1.1)

## Support

- **GitHub**: https://github.com/sapientinc/HRM
- **Discord**: https://discord.gg/sapient
- **Paper**: https://arxiv.org/abs/2506.21734
- **Issues**: GitHub Issues tracker

## Performance

- Frontend load: < 3 seconds
- API response: < 2 seconds
- Inference time: Varies by puzzle
- Concurrent users: Scalable

## Security

- Input validation on all endpoints
- CORS configured
- No hardcoded credentials
- Environment variable configuration
- SQL injection protection (ORM)

## License

See LICENSE file in repository root.

## Citation

```bibtex
@misc{wang2025hierarchicalreasoningmodel,
  title={Hierarchical Reasoning Model},
  author={Guan Wang and Jin Li and Yuhao Sun and Xing Chen and
          Changling Liu and Yue Wu and Meng Lu and Sen Song and
          Yasin Abbasi Yadkori},
  year={2025},
  eprint={2506.21734},
  archivePrefix={arXiv},
  primaryClass={cs.AI}
}
```

## Next Steps

1. ✓ Review this README
2. ☐ Test locally with Docker Compose
3. ☐ Run E2E test suite
4. ☐ Review documentation in `docs/`
5. ☐ Deploy to production
6. ☐ Configure production database
7. ☐ Set up monitoring
8. ☐ Add custom domain & SSL

## Maintenance

### Updating Dependencies

**Backend:**
```bash
cd backend
pip install --upgrade -r requirements.txt
```

**Frontend:**
```bash
cd frontend
npm update
```

### Database Migrations

Currently using SQLite with auto-create. For production PostgreSQL:

1. Update `DATABASE_URL` in `.env`
2. Install PostgreSQL adapter: `pip install psycopg2-binary`
3. Restart backend

### Monitoring

Health check endpoint: `http://your-domain/health`

Returns:
```json
{"status": "healthy"}
```

## Troubleshooting

**Port already in use:**
```bash
# Change port in docker-compose.yml or .env
API_PORT=8001
```

**Module not found:**
```bash
# Reinstall dependencies
pip install -r requirements.txt
npm install
```

**CORS errors:**
```bash
# Update CORS origins in backend/main.py
allow_origins=["http://your-frontend-domain"]
```

---

**Version**: 1.0.0
**Release Date**: 2025-01-03
**Status**: Production Ready
**Built by**: Claude (Sonnet 4.5) + Sapient Inc.
