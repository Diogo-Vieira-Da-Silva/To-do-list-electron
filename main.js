 const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    minWidth: 800,
    minHeight: 500,
    title: 'Gerenciador de Tarefas',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  mainWindow.loadFile('index.html');
  mainWindow.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

const arquivoTarefas = path.join(__dirname, 'tarefas.json');

ipcMain.handle('buscar-tarefas', () => {
  if (!fs.existsSync(arquivoTarefas)) {
    fs.writeFileSync(arquivoTarefas, JSON.stringify([], null, 2));
  }

  const dados = fs.readFileSync(arquivoTarefas, 'utf-8');
  return JSON.parse(dados);
});

ipcMain.handle('salvar-tarefas', (event, tarefas) => {
  fs.writeFileSync(arquivoTarefas, JSON.stringify(tarefas, null, 2));
  return { sucesso: true };
});
