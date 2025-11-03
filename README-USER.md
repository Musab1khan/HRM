# HRM Web Application - User Guide

## 🧠 What is HRM?

**Hierarchical Reasoning Model (HRM)** is an advanced AI system that solves complex reasoning tasks with near-perfect accuracy. This web application provides an easy-to-use interface to interact with the AI model.

---

## ✨ What Can This Application Do?

### 1. **Solve Sudoku Puzzles** 🧩
- Upload extremely difficult 9x9 Sudoku puzzles
- Get solutions with near 100% accuracy
- No manual solving required - AI does it instantly

### 2. **Solve Maze Problems** 🗺️
- Find optimal paths in complex 30x30 mazes
- Get the shortest route from start to finish
- Handles even the most difficult maze configurations

### 3. **Solve ARC (Abstract Reasoning) Puzzles** 🧠
- Tackle Abstraction and Reasoning Corpus challenges
- Test artificial general intelligence capabilities
- Solve pattern recognition and logic puzzles

### 4. **Manage Experiments** 📊
- Create and track AI training experiments
- View experiment history
- Monitor experiment status (Pending/Running/Completed)

### 5. **Multi-Language Interface** 🌐
- Switch between **English** and **Urdu** (اردو)
- Automatic right-to-left (RTL) layout for Urdu
- One-click language toggle

---

## 🎯 Main Features

### Home Page
- **Overview** of the HRM system
- **Feature Cards** showing all capabilities
- **Statistics**: 27M parameters, 1000 training samples, ~100% accuracy
- Quick access buttons: "Get Started" and "Learn More"

### Experiments Page
- **View all experiments** in a grid layout
- **Create new experiments** with custom settings
- Each experiment shows:
  - Name
  - Puzzle type (Sudoku/Maze/ARC)
  - Status (with color-coded badges)
  - Creation date
- **Filter and manage** your experiments

### Inference Page
- **Upload puzzle files** in JSON format
- **Select puzzle type** (Sudoku, Maze, or ARC)
- **Run AI inference** on your puzzles
- **View results** with:
  - Solution data
  - Confidence score (0-100%)
  - Number of reasoning steps
- **Error handling** with clear messages

### About Page
- **Project overview** and research background
- **Key features** of the HRM architecture
- **Capabilities** detailed explanation
- **Research paper** citation
- **Community links** (Discord, GitHub)

---

## 🚀 How to Use

### Getting Started

1. **Open the application** in your web browser
   - Local: `http://localhost:5173`

2. **Explore the Home page**
   - See what HRM can do
   - Read about the features

3. **Switch language** (optional)
   - Click the "اردو" button for Urdu
   - Click "English" to switch back

### Solving a Puzzle

1. **Go to "Inference" page**
2. **Select puzzle type**: Sudoku, Maze, or ARC
3. **Upload your puzzle file**:
   - Must be JSON format
   - File size < 10MB
4. **Click "Run Inference"**
5. **View the solution**:
   - See the solved puzzle
   - Check confidence score
   - Review reasoning steps

### Creating an Experiment

1. **Go to "Experiments" page**
2. **Click "Create Experiment" button**
3. **Fill in the form**:
   - **Name**: Give your experiment a descriptive name
   - **Puzzle Type**: Choose Sudoku, Maze, or ARC
   - **Description**: (Optional) Add notes
4. **Click "Submit"**
5. **View in the experiments list**

### Viewing Experiment Details

1. **Go to "Experiments" page**
2. **Find your experiment** in the grid
3. **Click "View" button**
4. **See full details**: status, dates, configuration

---

## 📁 Puzzle File Formats

### Sudoku (9x9)
```json
{
  "grid": [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9]
  ]
}
```
*Note: 0 = empty cell*

### Maze (30x30)
```json
{
  "maze": [[0, 1, 0, ...], ...],
  "start": [0, 0],
  "end": [29, 29]
}
```
*Note: 0 = path, 1 = wall*

### ARC Puzzle
```json
{
  "train": [
    {"input": [[...]], "output": [[...]]}
  ],
  "test": [
    {"input": [[...]]}
  ]
}
```

---

## 🎨 User Interface Features

### Navigation Bar (Top)
- **Logo**: "HRM" - click to go home
- **Menu items**: Home, Experiments, Inference, About
- **Language toggle**: Switch between English/Urdu
- **Gradient design**: Purple/blue theme

### Responsive Design
- **Desktop**: Full-width layout
- **Mobile**: Adapted for small screens
- **Tablets**: Optimized layout

### Visual Elements
- **Gradient backgrounds**: Modern purple/blue theme
- **Cards**: Hover effects with shadows
- **Buttons**: Animated on hover
- **Icons**: Emoji-based for clarity (🧩 🗺️ 🧠)
- **Status badges**: Color-coded (yellow=pending, blue=running, green=completed, red=failed)

### Accessibility
- **Clear fonts**: Easy to read
- **High contrast**: Good visibility
- **Hover states**: Interactive feedback
- **Button focus**: Keyboard navigation supported

---

## 💡 Use Cases

### For Researchers
- Test AI model capabilities
- Compare different puzzle types
- Track experiment results
- Validate model accuracy

### For Students
- Learn about AI reasoning
- Experiment with complex puzzles
- Understand model architecture
- Access research paper

### For Developers
- Integrate via API
- Build custom applications
- Extend functionality
- Contribute improvements

### For Puzzle Enthusiasts
- Solve difficult Sudoku
- Find optimal maze paths
- Challenge abstract reasoning
- Get instant solutions

---

## 📊 Statistics & Performance

- **Model Size**: 27 Million parameters
- **Training Data**: Only 1,000 examples needed
- **Accuracy**: Near 100% on benchmarks
- **Speed**: Solutions in seconds
- **No Pre-training**: Works without Chain-of-Thought data

---

## 🌐 Language Support

### English (Default)
- All interface text in English
- Left-to-right layout
- Standard formatting

### Urdu (اردو)
- Complete Urdu translation
- Right-to-left (RTL) layout
- Proper Urdu formatting
- Switch with one click

**Supported Translations:**
- Navigation menu
- Page titles and headings
- Button labels
- Form fields
- Status messages
- Feature descriptions

---

## 🔗 Additional Resources

### API Documentation
- Visit: `http://localhost:8000/docs`
- Interactive Swagger UI
- Try endpoints directly
- See request/response examples

### Research Paper
- Read the full paper: [arXiv:2506.21734](https://arxiv.org/abs/2506.21734)
- Learn about the architecture
- Understand the methodology
- See benchmark results

### Community
- **Discord**: [https://discord.gg/sapient](https://discord.gg/sapient)
- **GitHub**: [https://github.com/sapientinc/HRM](https://github.com/sapientinc/HRM)
- Get help and support
- Report issues
- Contribute to development

---

## ❓ Frequently Asked Questions

**Q: What puzzle sizes are supported?**
- Sudoku: 9x9 grids
- Maze: Up to 30x30
- ARC: Variable size

**Q: How long does inference take?**
- Usually < 5 seconds
- Depends on puzzle complexity

**Q: Can I use my own puzzles?**
- Yes! Upload JSON files
- Follow format examples above

**Q: Is my data stored?**
- Experiments are saved in database
- Puzzles are processed but not permanently stored

**Q: Can I delete experiments?**
- View only for now
- Delete feature coming in v1.1

**Q: Does it work offline?**
- No, requires backend server
- Both frontend and backend must be running

**Q: What browsers are supported?**
- Chrome, Firefox, Safari, Edge
- Modern browsers recommended

**Q: Can I train my own models?**
- Yes, use original HRM codebase
- This app is for inference only

---

## 🛠️ Troubleshooting

### Page won't load
- Check if backend is running (port 8000)
- Check if frontend is running (port 5173)
- Try refreshing the browser

### Upload fails
- Verify JSON file is valid
- Check file size < 10MB
- Ensure correct format

### Language toggle not working
- Hard refresh: Ctrl + Shift + R
- Clear browser cache

### Inference takes too long
- Check backend server status
- Try smaller puzzle
- Check console for errors

---

## 📞 Support & Feedback

- **Bug Reports**: [GitHub Issues](https://github.com/sapientinc/HRM/issues)
- **Questions**: [Discord Community](https://discord.gg/sapient)
- **Documentation**: See `docs/` folder
- **Email**: Check project repository

---

## 📝 Version Information

- **Version**: 1.0.0
- **Release Date**: January 2025
- **Status**: Production Ready
- **Last Updated**: January 3, 2025

---

## 🎯 Quick Tips

1. **Start Simple**: Try Home page first
2. **Test Language Toggle**: Click اردو button
3. **Explore Pages**: Check all 4 pages
4. **Read About**: Learn model details
5. **Try Inference**: Upload a sample puzzle
6. **Create Experiment**: Track your work
7. **Use API Docs**: For advanced usage
8. **Join Community**: Get help on Discord

---

**Enjoy using the HRM Web Application! 🚀**

For more details, see:
- [Developer Setup Guide](docs/developer-setup.md)
- [Technical Documentation](docs/requirements.md)
- [User Guide](docs/user-guide.md)
