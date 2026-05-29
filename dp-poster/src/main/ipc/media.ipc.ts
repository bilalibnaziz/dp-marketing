import { ipcMain, app } from 'electron'
import { getDb, generateId } from '../database/index'
import type { MediaAsset } from '../../shared/types'
import path from 'path'
import fs from 'fs'

function getMediaDir(): string {
  const dir = path.join(app.getPath('userData'), 'media')
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  return dir
}

function rowToAsset(row: Record<string, unknown>): MediaAsset {
  return {
    id: row.id as string,
    clientId: row.client_id as string | undefined,
    fileName: row.file_name as string,
    fileType: row.file_type as MediaAsset['fileType'],
    filePath: row.file_path as string,
    thumbnailPath: row.thumbnail_path as string | undefined,
    size: row.size as number,
    tags: JSON.parse((row.tags as string) || '[]'),
    createdAt: row.created_at as string,
  }
}

export function registerMediaHandlers() {
  ipcMain.handle('media:list', (_e, clientId?: string) => {
    const query = clientId
      ? 'SELECT * FROM media_assets WHERE client_id = ? ORDER BY created_at DESC'
      : 'SELECT * FROM media_assets ORDER BY created_at DESC'
    const rows = clientId
      ? getDb().prepare(query).all(clientId)
      : getDb().prepare(query).all()
    return rows.map((r) => rowToAsset(r as Record<string, unknown>))
  })

  ipcMain.handle('media:upload', (_e, params: { sourcePath: string; clientId?: string; tags?: string[] }) => {
    const mediaDir = getMediaDir()
    const ext = path.extname(params.sourcePath)
    const id = generateId()
    const destName = `${id}${ext}`
    const destPath = path.join(mediaDir, destName)

    fs.copyFileSync(params.sourcePath, destPath)
    const stats = fs.statSync(destPath)
    const lower = params.sourcePath.toLowerCase()
    const fileType: MediaAsset['fileType'] =
      /\.(jpg|jpeg|png|gif|webp|svg)$/.test(lower) ? 'image' :
      /\.(mp4|mov|avi|webm)$/.test(lower) ? 'video' :
      /\.pdf$/.test(lower) ? 'pdf' : 'other'

    const now = new Date().toISOString()
    getDb().prepare(`
      INSERT INTO media_assets (id, client_id, file_name, file_type, file_path, size, tags, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id, params.clientId ?? null, path.basename(params.sourcePath), fileType,
      destPath, stats.size, JSON.stringify(params.tags ?? []), now,
    )

    return rowToAsset({
      id, client_id: params.clientId, file_name: path.basename(params.sourcePath),
      file_type: fileType, file_path: destPath, thumbnail_path: null,
      size: stats.size, tags: JSON.stringify(params.tags ?? []), created_at: now,
    })
  })

  ipcMain.handle('media:delete', (_e, id: string) => {
    const row = getDb().prepare('SELECT * FROM media_assets WHERE id = ?').get(id) as Record<string, unknown> | undefined
    if (row?.file_path) {
      try { fs.unlinkSync(row.file_path as string) } catch {}
    }
    getDb().prepare('DELETE FROM media_assets WHERE id = ?').run(id)
    return { success: true }
  })
}
