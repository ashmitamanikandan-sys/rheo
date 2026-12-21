const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('rheoDesktop', {
  isElectron: true,
  getFullscreen: () => ipcRenderer.invoke('rheo:get-fullscreen'),
  toggleFullscreen: () => ipcRenderer.invoke('rheo:toggle-fullscreen'),
  setFullscreen: (value) => ipcRenderer.invoke('rheo:set-fullscreen', Boolean(value)),
  onFullscreenChange: (callback) => {
    const handler = (_event, state) => callback(Boolean(state));
    ipcRenderer.on('rheo:fullscreen-changed', handler);
    return () => ipcRenderer.removeListener('rheo:fullscreen-changed', handler);
  },
});
