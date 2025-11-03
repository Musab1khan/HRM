# Changelog

All notable changes to the HRM Web Application project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-01-03

### Added - Initial Release

#### Frontend
- Modern React 18 application with Vite build system
- Four main pages: Home, Experiments, Inference, About
- Full internationalization support (English + Urdu)
- Right-to-left (RTL) layout support for Urdu language
- Responsive design for mobile and desktop
- Modern UI with gradient themes and smooth animations
- React Router for client-side navigation
- Axios for API integration
- Language toggle in navigation bar

#### Backend
- FastAPI REST API server
- SQLAlchemy ORM with SQLite database
- Database models for Experiments, Inferences, and Models
- Health check endpoint
- Inference API endpoint with puzzle upload
- Experiment management (CRUD operations)
- Puzzle types endpoint
- CORS middleware for frontend integration
- Pydantic models for request/response validation

#### Deployment
- Docker support with multi-stage builds
- Docker Compose configuration for easy local setup
- Nginx reverse proxy configuration
- Render.com deployment configuration
- Environment variable configuration (.env files)

#### Testing
- Playwright E2E test suite (11 tests)
- Tests for all major user flows
- API endpoint testing
- Language toggle testing
- Responsive design testing
- GitHub Actions CI/CD pipeline

#### Documentation
- Comprehensive requirements document
- Developer setup guide with step-by-step instructions
- User guide with feature descriptions and tutorials
- API documentation (Swagger/OpenAPI)
- This changelog
- Updated README with web app information

#### Infrastructure
- Project restructuring for fullstack architecture
- Backend and frontend separation
- Artifacts directory for test results and recordings
- Deliverable directory for production packages
- Tests directory with E2E test suite

### Technical Details

#### Dependencies
**Frontend:**
- react: ^18.3.1
- react-router-dom: ^6.x
- i18next: latest
- react-i18next: latest
- axios: latest
- vite: ^5.x

**Backend:**
- fastapi: 0.115.0
- uvicorn[standard]: 0.32.1
- sqlalchemy: 2.0.36
- pydantic: 2.12.3
- python-multipart: 0.0.20
- aiofiles: 24.1.0
- pillow: 11.1.0

**Testing:**
- playwright: 1.55.0
- pytest-playwright: 0.7.1
- pytest: 8.4.2

#### Architecture
- **Frontend**: React SPA with component-based architecture
- **Backend**: FastAPI with async endpoints
- **Database**: SQLAlchemy ORM with SQLite (upgradeable to PostgreSQL)
- **API**: RESTful design with JSON responses
- **Deployment**: Containerized with Docker

### Changed
- Original CLI-only HRM project now has web interface
- Puzzle visualization moved from static HTML to React component
- Training scripts remain unchanged in root directory

### Security
- CORS configuration for API security
- Input validation on all endpoints
- Environment variable configuration for secrets
- No hardcoded credentials

### Known Issues
- GPU support not yet integrated in Docker (CPU inference only)
- User authentication not implemented (planned for v2.0)
- Real-time training progress not available (planned for v2.0)
- Delete functionality for experiments not implemented (planned for v1.1)

### Migration Guide
**From Original HRM:**
1. Original training scripts remain functional in root directory
2. New web interface does not affect existing workflows
3. Data directory structure unchanged
4. Models directory compatible with web app

**For Production Deployment:**
1. Update environment variables in .env
2. Configure PostgreSQL database
3. Set up reverse proxy (Nginx included)
4. Enable HTTPS with SSL certificate
5. Configure domain name

## [Unreleased]

### Planned for v1.1
- User authentication and authorization
- Experiment deletion functionality
- Model upload interface
- Training progress tracking
- WebSocket support for real-time updates

### Planned for v2.0
- Advanced puzzle visualization
- Model comparison tools
- Batch inference support
- API rate limiting
- User dashboard with analytics

---

## Version History

- **1.0.0** (2025-01-03): Initial web application release
- **Original**: Command-line ML research project

## Contributors

- Guan Wang (Original HRM Research)
- Jin Li (Original HRM Research)
- Yuhao Sun (Original HRM Research)
- Claude AI Assistant (Web Application Development)
- Sapient Inc. (Project Sponsor)

## References

- Original Paper: [arXiv:2506.21734](https://arxiv.org/abs/2506.21734)
- GitHub: [https://github.com/sapientinc/HRM](https://github.com/sapientinc/HRM)
- Discord: [https://discord.gg/sapient](https://discord.gg/sapient)
