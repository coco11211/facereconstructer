# Face Analysis Pro

A professional, feature-rich desktop application for advanced face analysis with stunning UI/UX design. Built with Electron, React, and Python.

![Face Analysis Pro](https://img.shields.io/badge/Version-1.0.0-blue)
![Platform](https://img.shields.io/badge/Platform-Windows%2011-brightgreen)
![License](https://img.shields.io/badge/License-MIT-yellow)

## Features

### 🗺️ Depth Map Generation
- AI-powered depth estimation using Intel's MiDaS model
- Beautiful heat map visualization with MAGMA colormap
- High-quality 3D depth information extraction

### 📍 Facial Landmark Detection
- 468 facial landmark points using MediaPipe
- Color-coded regions (jawline, eyes, nose, mouth)
- Bone structure visualization
- Real-time facial mesh rendering

### 🎨 Artistic Black & White Conversion
- High-contrast artistic processing
- Edge-preserving bilateral filtering
- CLAHE contrast enhancement
- Vignette effect for dramatic look
- Unsharp masking for professional sharpness

### 💎 Premium UI/UX Features
- Figma-level design quality
- Dark mode with glassmorphism effects
- Smooth animations with Framer Motion
- Drag-and-drop file upload
- Real-time processing feedback
- One-click export functionality
- Support for all major image formats (JPG, PNG, BMP, WEBP, TIFF)

## System Requirements

- **Operating System**: Windows 11 (Windows 10 compatible)
- **RAM**: 8GB minimum, 16GB recommended
- **Storage**: 2GB free space
- **Graphics**: Dedicated GPU recommended for faster processing
- **Display**: 1920x1080 or higher resolution

## Installation

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd facereconstructer
   ```

2. **Install Node.js dependencies**
   ```bash
   npm install
   ```

3. **Install Python dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   cd ..
   ```

### Prerequisites

#### Node.js and npm
- Download and install Node.js (v18 or higher) from [nodejs.org](https://nodejs.org/)
- npm comes bundled with Node.js

#### Python
- Download and install Python 3.9 or higher from [python.org](https://www.python.org/)
- Make sure to check "Add Python to PATH" during installation

#### Visual C++ Build Tools (for Windows)
Some Python packages require Visual C++ build tools:
- Download from [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
- Or install Visual Studio with "Desktop development with C++" workload

## Running the Application

### Development Mode

```bash
npm start
```

This will:
1. Start the React development server on port 3000
2. Launch the Electron app
3. Initialize the Python backend

### Building for Production

```bash
npm run build:win
```

This creates a distributable Windows installer in the `dist` folder.

## Usage

### 1. Upload an Image
- **Drag & Drop**: Drag an image file into the upload area
- **Click to Browse**: Click the upload area to select a file from your computer
- **Supported formats**: JPG, JPEG, PNG, BMP, WEBP, TIFF

### 2. Select Processing Options
Choose which analyses to perform:
- ✅ **Depth Map**: Generate 3D depth visualization
- ✅ **Face Landmarks**: Detect and visualize facial features
- ✅ **Artistic B&W**: Convert to high-contrast black & white

You can select all, some, or individual options based on your needs.

### 3. Process the Image
Click the **Process Image** button to start the analysis. Processing typically takes 5-15 seconds depending on:
- Image resolution
- Number of selected operations
- System performance

### 4. View and Export Results
- Use the tabs to switch between different processed versions
- Click the **download icon** in the image viewer to save any result
- Click **New Image** to start over with a different photo

## Tips for Best Results

- 📸 Use clear, well-lit face images
- 👤 Front-facing photos work best
- 🎯 Ensure the face is the primary subject
- 📏 Higher resolution images produce better depth maps
- 💡 Good lighting improves landmark detection

## Technology Stack

### Frontend
- **Electron**: Desktop application framework
- **React 18**: UI library
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **React Dropzone**: Drag-and-drop file upload
- **Heroicons**: Beautiful icons

### Backend
- **Python 3.9+**: Processing engine
- **OpenCV**: Computer vision library
- **MediaPipe**: Facial landmark detection
- **PyTorch**: Deep learning framework
- **MiDaS**: Depth estimation model
- **NumPy**: Numerical computing
- **Pillow**: Image processing

## Project Structure

```
facereconstructer/
├── electron/               # Electron main process
│   ├── main.js            # Main application entry
│   └── preload.js         # Preload script for security
├── frontend/              # React frontend
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.js         # Main App component
│   │   ├── index.js       # Entry point
│   │   └── index.css      # Global styles
│   ├── package.json       # Frontend dependencies
│   ├── tailwind.config.js # Tailwind configuration
│   └── postcss.config.js  # PostCSS configuration
├── backend/               # Python processing
│   ├── process.py         # Main processing script
│   ├── server.py          # Backend server
│   └── requirements.txt   # Python dependencies
├── package.json           # Root package configuration
└── README.md             # This file
```

## Troubleshooting

### Python not found
**Error**: "python is not recognized as an internal or external command"

**Solution**:
- Ensure Python is installed and added to PATH
- Try using `python3` instead of `python`
- Restart your terminal/command prompt after installation

### Module not found errors
**Error**: "ModuleNotFoundError: No module named 'cv2'"

**Solution**:
```bash
cd backend
pip install -r requirements.txt
```

### Electron fails to start
**Error**: "A JavaScript error occurred in the main process"

**Solution**:
- Delete `node_modules` and run `npm install` again
- Make sure all dependencies are installed
- Check that port 3000 is not in use

### Processing is slow
**Solution**:
- Use a smaller image (the app auto-resizes to max 1920px)
- Close other resource-intensive applications
- Make sure you have at least 8GB RAM available
- For CUDA-enabled GPUs, install PyTorch with CUDA support:
  ```bash
  pip install torch torchvision --index-url https://download.pytorch.org/whl/cu118
  ```

### Depth map model download fails
**Solution**:
- Ensure you have a stable internet connection
- The first run downloads the MiDaS model (~100MB)
- If it fails, the app will use a fallback depth estimation method

## Performance Optimization

### For faster processing:

1. **Use GPU acceleration** (if available):
   ```bash
   pip install torch torchvision --index-url https://download.pytorch.org/whl/cu118
   ```

2. **Resize large images** before processing (app does this automatically)

3. **Process one operation at a time** for faster results

4. **Close background applications** to free up system resources

## Development

### Setting up development environment

```bash
# Install dependencies
npm install
cd frontend && npm install && cd ..
cd backend && pip install -r requirements.txt && cd ..

# Run in development mode
npm start
```

### Code structure
- `electron/main.js`: Electron app initialization and IPC handlers
- `frontend/src/App.js`: Main React application logic
- `frontend/src/components/`: Reusable React components
- `backend/process.py`: Image processing logic

### Making changes
1. Frontend changes: Edit files in `frontend/src/`
2. Backend changes: Edit `backend/process.py`
3. Electron changes: Edit `electron/main.js`

Changes to the React frontend will hot-reload automatically. For backend or Electron changes, restart the application.

## Building Executables

### Windows Installer

```bash
npm run build:win
```

Output: `dist/Face Analysis Pro Setup 1.0.0.exe`

The installer includes:
- All application files
- Python backend
- Required dependencies
- Desktop shortcut
- Start menu entry

### Build configurations
Edit `package.json` in the root directory to customize:
- App name and version
- Icon (place in `assets/icon.ico`)
- Installation directory
- File associations

## Contributing

This is a complete, production-ready application. Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Fork and customize

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- **Intel** - MiDaS depth estimation model
- **Google** - MediaPipe facial landmark detection
- **OpenCV** - Computer vision library
- **PyTorch** - Deep learning framework

## Support

For issues, questions, or suggestions:
1. Check the Troubleshooting section
2. Review closed issues on GitHub
3. Open a new issue with detailed information

---

**Made with ❤️ for Face Analysis**

*Version 1.0.0 - Professional Face Analysis Application*