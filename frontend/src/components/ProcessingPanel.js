import React, { useState } from 'react';
import { motion } from 'framer-motion';

function ProcessingPanel({ onProcess, hasImage, isProcessing }) {
  const [selectedOperations, setSelectedOperations] = useState({
    depthMap: true,
    landmarks: true,
    blackWhite: true
  });

  const operations = [
    {
      id: 'depthMap',
      label: 'Depth Map',
      icon: '🗺️',
      description: 'Generate 3D depth information',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'landmarks',
      label: 'Face Landmarks',
      icon: '📍',
      description: 'Detect facial features and bone structure',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'blackWhite',
      label: 'Artistic B&W',
      icon: '🎨',
      description: 'High-contrast artistic conversion',
      color: 'from-gray-500 to-slate-500'
    }
  ];

  const toggleOperation = (id) => {
    setSelectedOperations(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleProcess = () => {
    if (Object.values(selectedOperations).some(v => v)) {
      onProcess(selectedOperations);
    }
  };

  const allSelected = Object.values(selectedOperations).every(v => v);
  const noneSelected = Object.values(selectedOperations).every(v => !v);

  return (
    <div className="glass-panel p-6 space-y-6 sticky top-24">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-white">Processing Options</h2>
        <p className="text-sm text-gray-400">
          Select the analyses you want to perform
        </p>
      </div>

      {/* Operations */}
      <div className="space-y-3">
        {operations.map((operation, index) => (
          <motion.div
            key={operation.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleOperation(operation.id)}
              disabled={!hasImage || isProcessing}
              className={`
                w-full p-4 rounded-xl transition-all duration-300 text-left
                ${selectedOperations[operation.id]
                  ? `bg-gradient-to-r ${operation.color} shadow-glow`
                  : 'glass-panel hover:bg-dark-700/70'
                }
                ${(!hasImage || isProcessing) && 'opacity-50 cursor-not-allowed'}
              `}
            >
              <div className="flex items-start space-x-3">
                <div className="text-2xl">{operation.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-white">{operation.label}</h3>
                    <div className={`
                      w-5 h-5 rounded border-2 flex items-center justify-center transition-all
                      ${selectedOperations[operation.id]
                        ? 'border-white bg-white'
                        : 'border-gray-400'
                      }
                    `}>
                      {selectedOperations[operation.id] && (
                        <svg className="w-3 h-3 text-accent-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-gray-300 opacity-90">
                    {operation.description}
                  </p>
                </div>
              </div>
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="flex space-x-2">
        <button
          onClick={() => setSelectedOperations({ depthMap: true, landmarks: true, blackWhite: true })}
          disabled={allSelected || !hasImage || isProcessing}
          className="flex-1 px-3 py-2 text-sm bg-dark-700/50 rounded-lg hover:bg-dark-600/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Select All
        </button>
        <button
          onClick={() => setSelectedOperations({ depthMap: false, landmarks: false, blackWhite: false })}
          disabled={noneSelected || !hasImage || isProcessing}
          className="flex-1 px-3 py-2 text-sm bg-dark-700/50 rounded-lg hover:bg-dark-600/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Clear All
        </button>
      </div>

      {/* Process button */}
      <motion.button
        whileHover={!isProcessing && hasImage && !noneSelected ? { scale: 1.02 } : {}}
        whileTap={!isProcessing && hasImage && !noneSelected ? { scale: 0.98 } : {}}
        onClick={handleProcess}
        disabled={!hasImage || isProcessing || noneSelected}
        className={`
          w-full btn-primary py-4 flex items-center justify-center space-x-2
          ${(!hasImage || isProcessing || noneSelected) && 'opacity-50 cursor-not-allowed'}
        `}
      >
        {isProcessing ? (
          <>
            <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Processing...</span>
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>Process Image</span>
          </>
        )}
      </motion.button>

      {/* Info panel */}
      <div className="glass-panel p-4 space-y-2">
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-semibold">Tips</span>
        </div>
        <ul className="text-xs text-gray-400 space-y-1 ml-6">
          <li>• Use clear, well-lit face images</li>
          <li>• Processing takes 5-15 seconds</li>
          <li>• All processing is done locally</li>
        </ul>
      </div>
    </div>
  );
}

export default ProcessingPanel;
