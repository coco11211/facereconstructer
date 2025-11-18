# Quick Start Guide

Get Face Analysis Pro running in 5 minutes!

## For Windows Users

### 1. Prerequisites
Make sure you have installed:
- **Node.js** (v18+) - [Download](https://nodejs.org/)
- **Python** (v3.9+) - [Download](https://www.python.org/)
- **Visual C++ Build Tools** - [Download](https://visualstudio.microsoft.com/visual-cpp-build-tools/)

**IMPORTANT**: When installing Python, check "Add Python to PATH"!

### 2. Automated Setup

Double-click `setup.bat` in the project folder.

This will automatically:
- Install Node.js dependencies
- Install Python dependencies
- Prepare the application

**Time**: 5-15 minutes (depending on internet speed)

### 3. Run the App

Double-click `start.bat` to launch the application!

**First run**: The app will download AI models (~100MB). This is one-time only.

## Alternative: Manual Setup

```bash
# Install Node dependencies
npm install

# Install Python dependencies
cd backend
pip install -r requirements.txt
cd ..

# Run the app
npm start
```

## First Use

1. **Drag & Drop** or **Click** to upload a face image
2. **Select** processing options (Depth Map, Landmarks, B&W)
3. **Click** "Process Image"
4. **Wait** 5-15 seconds for results
5. **Export** any result you like!

## Troubleshooting

### "python is not recognized"
- Reinstall Python and check "Add Python to PATH"
- Restart your Command Prompt

### "npm is not recognized"
- Reinstall Node.js
- Make sure it's added to PATH
- Restart your Command Prompt

### Installation fails
- Run Command Prompt as Administrator
- Try manual setup commands
- Check internet connection

### App is slow
- Use smaller images (< 5MB)
- Close other applications
- Ensure 8GB+ RAM available

## Need Help?

1. Check `SETUP_GUIDE.md` for detailed instructions
2. Check `README.md` for full documentation
3. Open an issue on GitHub

## What You Get

- **🗺️ Depth Maps**: 3D depth visualization
- **📍 Landmarks**: 468 facial feature points
- **🎨 Artistic B&W**: High-contrast black & white
- **💎 Beautiful UI**: Dark mode with smooth animations
- **⚡ Fast**: 5-15 second processing
- **🔒 Private**: All processing happens locally

Enjoy Face Analysis Pro!
