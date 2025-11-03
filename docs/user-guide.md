# HRM User Guide

## Introduction

The Hierarchical Reasoning Model (HRM) Web Application provides an intuitive interface for solving complex reasoning tasks including Sudoku puzzles, maze pathfinding, and Abstraction and Reasoning Corpus (ARC) challenges.

## Getting Started

### Accessing the Application

**Local Development:**
- Frontend: `http://localhost:5173`
- API Documentation: `http://localhost:8000/docs`

**Production:**
- Visit your deployed URL (e.g., `https://your-hrm-app.com`)

### Language Selection

The application supports two languages:

1. **English** (default)
2. **Urdu** (اردو) - Right-to-left (RTL) layout

**To switch languages:**
- Click the language toggle button in the navigation bar
- The interface will automatically adjust to RTL layout for Urdu

## Features Guide

### 1. Home Page

The home page provides an overview of the HRM system.

**Key Sections:**
- **Hero Section**: Introduction to HRM
- **Features**: Three main capabilities (Sudoku, Maze, ARC)
- **Statistics**: Model parameters, training samples, accuracy

**Actions:**
- Click **"Get Started"** to go to the Inference page
- Click **"Learn More"** to read about the research

### 2. Experiments Page

Manage and track your model training experiments.

#### Viewing Experiments

- All experiments are displayed as cards
- Each card shows:
  - Experiment name
  - Puzzle type
  - Status (Pending/Running/Completed/Failed)
  - Creation date

#### Creating a New Experiment

1. Click the **"Create Experiment"** button
2. Fill in the form:
   - **Experiment Name**: Descriptive name
   - **Puzzle Type**: Select Sudoku, Maze, or ARC
   - **Description** (optional): Additional details
3. Click **"Submit"**
4. The experiment appears in the list

#### Viewing Experiment Details

- Click the **"View"** button on any experiment card
- See detailed information about training progress and results

### 3. Inference Page

Run model predictions on your puzzles.

#### Running Inference

1. **Select Puzzle Type**:
   - Choose from: Sudoku, Maze, or ARC

2. **Upload Puzzle**:
   - Click **"Choose File"**
   - Select a JSON file containing your puzzle
   - Supported format: JSON (see format specifications below)

3. **Run Inference**:
   - Click **"Run Inference"** button
   - Wait for the model to process (usually < 5 seconds)

#### Understanding Results

**Success:**
- **Solution**: The solved puzzle data
- **Confidence**: Model's confidence score (0-100%)
- **Steps**: Number of reasoning steps taken

**Error:**
- Error message will be displayed
- Common issues: Invalid puzzle format, unsupported puzzle type

#### Puzzle File Formats

**Sudoku (9x9):**
```json
{
  "grid": [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    ...
  ]
}
```
(0 = empty cell)

**Maze (30x30):**
```json
{
  "maze": [...],
  "start": [0, 0],
  "end": [29, 29]
}
```

**ARC:**
```json
{
  "train": [...],
  "test": [...]
}
```

### 4. About Page

Learn about the HRM research project.

**Sections:**
- **Overview**: Project introduction
- **Key Features**: Technical highlights
- **Capabilities**: Detailed feature descriptions
- **Research**: Academic background
- **Citation**: BibTeX citation for research paper
- **Community**: Links to Discord and GitHub

## Tips and Best Practices

### For Best Results

1. **Puzzle Format**: Ensure your JSON files match the expected format
2. **File Size**: Keep puzzle files under 10MB
3. **Browser**: Use modern browsers (Chrome, Firefox, Safari, Edge)
4. **Network**: Stable internet connection for API calls

### Troubleshooting

**Problem: Page not loading**
- Solution: Check your internet connection
- Refresh the page (F5 or Ctrl+R)

**Problem: Language toggle not working**
- Solution: Clear browser cache
- Try incognito/private mode

**Problem: Upload failing**
- Solution: Verify JSON file is valid
- Check file extension is .json
- Ensure file size < 10MB

**Problem: Inference taking too long**
- Solution: Check API server status
- Try with a smaller puzzle
- Contact support if persistent

### Keyboard Shortcuts

- **Tab**: Navigate between form fields
- **Enter**: Submit forms
- **Escape**: Close modals

### Mobile Usage

The application is fully responsive:

- **Navigation**: Hamburger menu (on small screens)
- **Touch**: Tap to select options
- **Swipe**: Not currently supported

## API Usage (Advanced)

For developers who want to integrate directly with the API:

### Authentication

Currently no authentication required. Future versions will implement API keys.

### Endpoints

**Health Check:**
```bash
GET /health
```

**Run Inference:**
```bash
POST /api/v1/inference
Content-Type: application/json

{
  "puzzle_type": "sudoku",
  "puzzle_data": {...},
  "language": "en"
}
```

**List Experiments:**
```bash
GET /api/v1/experiments
```

**Create Experiment:**
```bash
POST /api/v1/experiments
Content-Type: application/json

{
  "name": "My Experiment",
  "puzzle_type": "sudoku",
  "description": "Testing new approach"
}
```

### Rate Limits

Currently no rate limits. Production deployment may implement limits.

## FAQ

**Q: Is my data stored?**
A: Experiments and inferences are stored in the database. No puzzle data is shared externally.

**Q: Can I delete my experiments?**
A: Currently view-only. Delete functionality coming soon.

**Q: What puzzle sizes are supported?**
A: Sudoku (9x9), Maze (up to 30x30), ARC (variable size)

**Q: How accurate is the model?**
A: Near 100% accuracy on standard benchmarks. See research paper for details.

**Q: Can I train my own model?**
A: Yes, use the original HRM codebase for training. This web app is for inference.

**Q: Mobile app available?**
A: Not yet. The web app works on mobile browsers.

## Support

- **Bug Reports**: [GitHub Issues](https://github.com/sapientinc/HRM/issues)
- **Community**: [Discord](https://discord.gg/sapient)
- **Documentation**: See `docs/` folder
- **Research Paper**: [arXiv:2506.21734](https://arxiv.org/abs/2506.21734)

## Updates and Changelog

See [CHANGELOG.md](../CHANGELOG.md) for version history and updates.

---

**Version**: 1.0.0
**Last Updated**: 2025-01-03
**Authors**: Sapient Inc. & Claude AI Assistant
