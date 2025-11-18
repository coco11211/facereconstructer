import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function ImageViewer({
  originalImage,
  processedImages,
  selectedView,
  onViewChange,
  onExport,
  onNewImage
}) {
  const views = [
    { id: 'original', label: 'Original', icon: '🖼️', image: originalImage },
    { id: 'depthMap', label: 'Depth Map', icon: '🗺️', image: processedImages.depthMap },
    { id: 'landmarks', label: 'Landmarks', icon: '📍', image: processedImages.landmarks },
    { id: 'blackWhite', label: 'Artistic B&W', icon: '🎨', image: processedImages.blackWhite },
  ];

  const currentView = views.find(v => v.id === selectedView);
  const currentImage = currentView?.image;

  return (
    <div className="glass-panel p-6 space-y-4">
      {/* View tabs */}
      <div className="flex items-center justify-between">
        <div className="flex space-x-2 overflow-x-auto">
          {views.map((view) => (
            <motion.button
              key={view.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onViewChange(view.id)}
              disabled={!view.image}
              className={`
                px-4 py-2 rounded-lg font-medium transition-all duration-300 whitespace-nowrap
                ${selectedView === view.id
                  ? 'bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-glow'
                  : view.image
                  ? 'bg-dark-700/50 text-gray-300 hover:bg-dark-600/50'
                  : 'bg-dark-700/30 text-gray-600 cursor-not-allowed'
                }
              `}
            >
              <span className="mr-2">{view.icon}</span>
              {view.label}
            </motion.button>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNewImage}
          className="btn-secondary flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>New Image</span>
        </motion.button>
      </div>

      {/* Image display */}
      <div className="relative aspect-video bg-dark-800 rounded-xl overflow-hidden">
        <AnimatePresence mode="wait">
          {currentImage ? (
            <motion.img
              key={selectedView}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              src={currentImage}
              alt={currentView.label}
              className="w-full h-full object-contain"
            />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center h-full text-gray-500"
            >
              <div className="text-center space-y-2">
                <svg className="w-16 h-16 mx-auto opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-sm">Process the image to view this result</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Zoom controls overlay */}
        {currentImage && (
          <div className="absolute bottom-4 right-4 flex space-x-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onExport(currentImage, `${selectedView}_${Date.now()}.png`)}
              className="glass-panel p-3 rounded-lg hover:bg-dark-700/70 transition-colors"
              title="Download"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </motion.button>
          </div>
        )}
      </div>

      {/* Image info */}
      {currentImage && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between text-sm text-gray-400"
        >
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span>{currentView.label}</span>
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Click download icon to save</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default ImageViewer;
