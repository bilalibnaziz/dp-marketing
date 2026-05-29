import { app, BrowserWindow, shell } from 'electron'
import path from 'path'
import { initDatabase } from './database/index'
import { registerClientHandlers } from './ipc/clients.ipc'
import { registerPostHandlers } from './ipc/posts.ipc'
import { registerMediaHandlers } from './ipc/media.ipc'
import { registerSettingsHandlers } from './ipc/settings.ipc'
import { registerApprovalHandlers } from './ipc/approvals.ipc'
import { registerBackupHandlers } from './ipc/backup.ipc'

let mainWindow: BrowserWindow | null = null

const isDev = !app.isPackaged

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1200,
    minHeight: 700,
    titleBarStyle: 'hiddenInset',
    frame: process.platform !== 'darwin',
    backgroundColor: '#f7f8f3',
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
    show: false,
  })

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show()
  })

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173')
    mainWindow.webContents.openDevTools({ mode: 'detach' })
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  initDatabase()
  registerClientHandlers()
  registerPostHandlers()
  registerMediaHandlers()
  registerSettingsHandlers()
  registerApprovalHandlers()
  registerBackupHandlers()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
