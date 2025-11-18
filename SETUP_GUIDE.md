# Setup Guide - Face Analysis Pro

Complete step-by-step installation guide for Windows 11.

## Prerequisites Installation

### Step 1: Install Node.js

1. Visit [https://nodejs.org/](https://nodejs.org/)
2. Download the LTS (Long Term Support) version
3. Run the installer
4. **Important**: Check all default options including "Add to PATH"
5. Verify installation:
   ```cmd
   node --version
   npm --version
   ```

### Step 2: Install Python

1. Visit [https://www.python.org/downloads/](https://www.python.org/downloads/)
2. Download Python 3.9 or higher
3. Run the installer
4. **CRITICAL**: Check "Add Python to PATH" at the bottom of the installer
5. Click "Install Now"
6. Verify installation:
   ```cmd
   python --version
   pip --version
   ```

### Step 3: Install Visual C++ Build Tools

Required for some Python packages:

1. Visit [https://visualstudio.microsoft.com/visual-cpp-build-tools/](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
2. Download "Build Tools for Visual Studio"
3. Run the installer
4. Select "Desktop development with C++"
5. Click Install (this may take 15-30 minutes)

## Application Installation

### Step 1: Get the Code

If you have Git:
```cmd
git clone <repository-url>
cd facereconstructer
```

Or download and extract the ZIP file.

### Step 2: Install Node Dependencies

Open Command Prompt or PowerShell in the project folder:

```cmd
npm install
```

This will:
- Install root dependencies
- Install frontend dependencies automatically
- May take 5-10 minutes

### Step 3: Install Python Dependencies

```cmd
cd backend
pip install -r requirements.txt
cd ..
```

This will:
- Install OpenCV, MediaPipe, PyTorch, and other libraries
- Download required models
- May take 10-20 minutes depending on internet speed

**Note**: The first time you run the app, it will download the MiDaS depth model (~100MB).

## Running the Application

### First Run

```cmd
npm start
```

This will:
1. Start the React development server (may take a minute)
2. Open the Electron app automatically
3. Initialize the Python backend

**Wait for**: "Compiled successfully!" message before the app window opens.

### Subsequent Runs

Just run:
```cmd
npm start
```

## Building the Installer

To create a Windows installer:

```cmd
npm run build:win
```

This creates:
- `dist/Face Analysis Pro Setup 1.0.0.exe`

The installer will:
- Install the app to Program Files
- Create a desktop shortcut
- Add to Start Menu
- Include all dependencies

## Common Issues & Solutions

### Issue: "python is not recognized"

**Solution**:
1. Reinstall Python
2. Make sure "Add Python to PATH" is checked
3. Restart Command Prompt
4. If still not working, manually add Python to PATH:
   - Search "Environment Variables" in Windows
   - Edit "Path" variable
   - Add: `C:\Users\YourName\AppData\Local\Programs\Python\Python39`

### Issue: "npm is not recognized"

**Solution**:
1. Reinstall Node.js
2. Make sure to check "Add to PATH"
3. Restart Command Prompt

### Issue: Installation fails with "permission denied"

**Solution**:
1. Run Command Prompt as Administrator
2. Or install in a folder where you have write permissions

### Issue: "Cannot find module 'electron'"

**Solution**:
```cmd
rm -rf node_modules
npm install
```

### Issue: Python package installation fails

**Solution**:
1. Make sure Visual C++ Build Tools are installed
2. Try upgrading pip:
   ```cmd
   python -m pip install --upgrade pip
   ```
3. Try installing packages one by one:
   ```cmd
   pip install opencv-python
   pip install mediapipe
   pip install torch torchvision
   ```

### Issue: App is very slow

**Solutions**:
1. Use smaller images (app auto-resizes to 1920px)
2. Install GPU version of PyTorch:
   ```cmd
   pip uninstall torch torchvision
   pip install torch torchvision --index-url https://download.pytorch.org/whl/cu118
   ```
3. Close other applications
4. Make sure you have 8GB+ RAM available

### Issue: Depth map doesn't work

**Solution**:
- Ensure internet connection on first run (downloads model)
- The app will use a fallback method if the model fails to load
- Check Python console for error messages

## Verification Checklist

Before running, verify:

- [ ] Node.js installed (`node --version` works)
- [ ] npm installed (`npm --version` works)
- [ ] Python installed (`python --version` works)
- [ ] pip installed (`pip --version` works)
- [ ] Visual C++ Build Tools installed
- [ ] `npm install` completed successfully
- [ ] `pip install -r backend/requirements.txt` completed successfully
- [ ] No error messages in the installation process

## Performance Tips

### For best performance:

1. **System Requirements**:
   - 8GB RAM minimum (16GB recommended)
   - SSD storage
   - Dedicated GPU (optional but helps)

2. **Settings**:
   - Close background applications
   - Disable antivirus scanning for the app folder (if trusted)
   - Use wired internet for first run (model download)

3. **Image Tips**:
   - Use images under 10MB
   - Clear, well-lit photos work best
   - Front-facing portraits give best results

## Development Mode

For developers:

```cmd
# Terminal 1: Start React dev server
cd frontend
npm start

# Terminal 2: Start Electron
cd ..
electron .
```

This gives you:
- Hot reloading for React changes
- DevTools in Electron window
- Better debugging

## Getting Help

1. Check README.md for features and usage
2. Review this SETUP_GUIDE.md for installation
3. Check error messages in:
   - Command Prompt/PowerShell
   - Electron DevTools Console (Ctrl+Shift+I in app)
   - Python backend logs

## Next Steps

Once installed:

1. Read the README.md for features and usage
2. Try the sample workflow with a test image
3. Explore different processing options
4. Customize settings in the app
5. Build the installer for distribution

## System Architecture

```
User Interface (React + Electron)
          ↓
    IPC Communication
          ↓
Python Backend (OpenCV, MediaPipe, PyTorch)
          ↓
    Processed Results
          ↓
User Interface (Display & Export)
```

## File Locations

After installation:

- **Application**: `<project-folder>/`
- **Node modules**: `<project-folder>/node_modules/`
- **Python packages**: `<Python-install>/Lib/site-packages/`
- **Build output**: `<project-folder>/dist/`
- **Models cache**: `<user-home>/.cache/torch/hub/`

## Updating

To update the application:

```cmd
# Update Node dependencies
npm install

# Update Python dependencies
cd backend
pip install -r requirements.txt --upgrade
cd ..
```

---

**Need help?** Check the README.md or open an issue on GitHub.

**Ready to start?** Run `npm start` and enjoy Face Analysis Pro!
