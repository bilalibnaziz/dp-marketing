import { ipcMain, app, dialog } from 'electron'
import path from 'path'
import fs from 'fs'

export function registerBackupHandlers() {
  ipcMain.handle('backup:create', async () => {
    const dbPath = path.join(app.getPath('userData'), 'data', 'dp-poster.db')
    const { filePath } = await dialog.showSaveDialog({
      title: 'Save Backup',
      defaultPath: `dp-poster-backup-${new Date().toISOString().split('T')[0]}.db`,
      filters: [{ name: 'DP Poster Backup', extensions: ['db'] }],
    })
    if (!filePath) return { success: false, cancelled: true }
    fs.copyFileSync(dbPath, filePath)
    return { success: true, path: filePath }
  })

  ipcMain.handle('backup:restore', async () => {
    const { filePaths } = await dialog.showOpenDialog({
      title: 'Restore Backup',
      filters: [{ name: 'DP Poster Backup', extensions: ['db'] }],
      properties: ['openFile'],
    })
    if (!filePaths[0]) return { success: false, cancelled: true }
    const dbPath = path.join(app.getPath('userData'), 'data', 'dp-poster.db')
    fs.copyFileSync(filePaths[0], dbPath)
    return { success: true }
  })
}
