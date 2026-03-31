  const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  buscarTarefas: () => ipcRenderer.invoke('buscar-tarefas'),
  salvarTarefas: (tarefas) => ipcRenderer.invoke('salvar-tarefas', tarefas)
});
