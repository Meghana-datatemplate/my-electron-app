const { contextBridge, ipcRenderer } = require('electron');

// Safely expose a small API to the renderer process.
// The renderer can call window.electronAPI.getVersion() etc.
contextBridge.exposeInMainWorld('electronAPI', {
  // Returns the app version string from package.json
  getVersion: () => ipcRenderer.invoke('get-app-version')
});
