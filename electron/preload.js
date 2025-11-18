const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  processImage: (imagePath, operations) =>
    ipcRenderer.invoke('process-image', { imagePath, operations }),

  selectFile: () =>
    ipcRenderer.invoke('select-file'),

  saveFile: (defaultPath, data) =>
    ipcRenderer.invoke('save-file', { defaultPath, data })
});
