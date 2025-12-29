const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  chooseFile: () => ipcRenderer.invoke('choose-file'),
  readFile: (path) => ipcRenderer.invoke('read-file', path),
  writeFile: (path, content) => ipcRenderer.invoke('write-file', path, content),
  chooseDirectory: () => ipcRenderer.invoke('choose-directory'),
  listDirectory: (path) => ipcRenderer.invoke('list-directory', path)
});