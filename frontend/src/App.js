import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FileUpload from './components/FileUpload';
import ImageViewer from './components/ImageViewer';
import ProcessingPanel from './components/ProcessingPanel';
import Header from './components/Header';
import LoadingOverlay from './components/LoadingOverlay';

function App() {
  const [originalImage, setOriginalImage] = useState(null);
  const [processedImages, setProcessedImages] = useState({
    depthMap: null,
    landmarks: null,
    blackWhite: null
  });
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [selectedView, setSelectedView] = useState('original');

  const handleFileSelect = useCallback(async (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setOriginalImage(e.target.result);
      setProcessedImages({
        depthMap: null,
        landmarks: null,
        blackWhite: null
      });
      setSelectedView('original');
    };
    reader.readAsDataURL(file);
  }, []);

  const processImage = async (operations) => {
    if (!originalImage) return;

    setLoading(true);
    setLoadingMessage('Analyzing face...');

    try {
      // Create a temporary file path for processing
      const base64Data = originalImage.split(',')[1];
      const mimeType = originalImage.split(',')[0].split(':')[1].split(';')[0];
      const ext = mimeType.split('/')[1];

      // For Electron, we need to save the file temporarily
      const tempPath = `temp_upload.${ext}`;

      // Convert base64 to blob and save
      const blob = await fetch(originalImage).then(r => r.blob());

      // Use Electron API to process
      if (window.electronAPI) {
        setLoadingMessage('Processing depth map...');
        const result = await window.electronAPI.processImage(originalImage, operations);

        setProcessedImages({
          depthMap: result.depthMap || null,
          landmarks: result.landmarks || null,
          blackWhite: result.blackWhite || null
        });

        setLoadingMessage('Complete!');
      } else {
        // Fallback for web testing - simulate processing
        await simulateProcessing(operations);
      }
    } catch (error) {
      console.error('Processing error:', error);
      alert('Failed to process image: ' + error.message);
    } finally {
      setTimeout(() => {
        setLoading(false);
        setLoadingMessage('');
      }, 500);
    }
  };

  const simulateProcessing = async (operations) => {
    // Simulate processing for development/testing
    await new Promise(resolve => setTimeout(resolve, 2000));

    setProcessedImages({
      depthMap: operations.depthMap ? originalImage : null,
      landmarks: operations.landmarks ? originalImage : null,
      blackWhite: operations.blackWhite ? originalImage : null
    });
  };

  const handleExport = async (imageData, filename) => {
    if (!imageData) return;

    if (window.electronAPI) {
      const result = await window.electronAPI.saveFile(filename, imageData);
      if (result.success) {
        alert('Image saved successfully!');
      } else {
        alert('Failed to save image: ' + result.error);
      }
    } else {
      // Fallback download for web
      const link = document.createElement('a');
      link.href = imageData;
      link.download = filename;
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 text-white">
      <Header />

      <main className="container mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {!originalImage ? (
            <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
              <FileUpload onFileSelect={handleFileSelect} />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main viewer */}
              <div className="lg:col-span-2">
                <ImageViewer
                  originalImage={originalImage}
                  processedImages={processedImages}
                  selectedView={selectedView}
                  onViewChange={setSelectedView}
                  onExport={handleExport}
                  onNewImage={() => setOriginalImage(null)}
                />
              </div>

              {/* Processing panel */}
              <div className="lg:col-span-1">
                <ProcessingPanel
                  onProcess={processImage}
                  hasImage={!!originalImage}
                  isProcessing={loading}
                />
              </div>
            </div>
          )}
        </motion.div>
      </main>

      <AnimatePresence>
        {loading && <LoadingOverlay message={loadingMessage} />}
      </AnimatePresence>
    </div>
  );
}

export default App;
