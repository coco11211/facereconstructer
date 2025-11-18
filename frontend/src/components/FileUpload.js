import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';

function FileUpload({ onFileSelect }) {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.bmp', '.webp', '.tiff']
    },
    multiple: false
  });

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl"
    >
      <div
        {...getRootProps()}
        className={`
          glass-panel p-16 text-center cursor-pointer transition-all duration-300
          ${isDragActive ? 'gradient-border scale-105 shadow-glow-lg' : 'border-dashed border-2 border-dark-600'}
        `}
      >
        <input {...getInputProps()} />

        <motion.div
          animate={{
            y: isDragActive ? -10 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center space-y-6"
        >
          {/* Icon */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-accent-primary to-accent-secondary opacity-20 blur-2xl rounded-full"></div>
            <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center">
              <svg
                className="w-12 h-12 text-accent-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>
          </div>

          {/* Text */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">
              {isDragActive ? 'Drop your image here' : 'Upload Face Image'}
            </h2>
            <p className="text-gray-400">
              Drag and drop or click to select
            </p>
          </div>

          {/* Supported formats */}
          <div className="flex flex-wrap gap-2 justify-center">
            {['JPG', 'PNG', 'WEBP', 'BMP', 'TIFF'].map((format) => (
              <span
                key={format}
                className="px-3 py-1 text-xs font-semibold bg-dark-700/50 rounded-full text-gray-300"
              >
                {format}
              </span>
            ))}
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-6 w-full max-w-lg">
            {[
              { icon: '🗺️', label: 'Depth Map' },
              { icon: '📍', label: 'Landmarks' },
              { icon: '🎨', label: 'Artistic' }
            ].map((feature, index) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                className="glass-panel p-3 text-center"
              >
                <div className="text-2xl mb-1">{feature.icon}</div>
                <div className="text-xs text-gray-400">{feature.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default FileUpload;
