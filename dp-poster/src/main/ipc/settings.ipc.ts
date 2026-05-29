import { ipcMain } from 'electron'
import { getDb } from '../database/index'
import type { AppSettings } from '../../shared/types'

const DEFAULTS: AppSettings = {
  agencyName: 'Designer Panda',
  timezone: 'Asia/Karachi',
  autoBackup: true,
}

export function registerSettingsHandlers() {
  ipcMain.handle('settings:get', (): AppSettings => {
    const rows = getDb().prepare('SELECT key, value FROM settings').all() as { key: string; value: string }[]
    const map = Object.fromEntries(rows.map((r) => [r.key, r.value]))
    return {
      agencyName: map.agencyName ?? DEFAULTS.agencyName,
      agencyEmail: map.agencyEmail,
      agencyPhone: map.agencyPhone,
      timezone: map.timezone ?? DEFAULTS.timezone,
      defaultHashtags: map.defaultHashtags,
      autoBackup: map.autoBackup === 'true' || map.autoBackup === undefined ? true : false,
      backupPath: map.backupPath,
    }
  })

  ipcMain.handle('settings:update', (_e, data: Partial<AppSettings>) => {
    const stmt = getDb().prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)')
    const upsertMany = getDb().transaction((entries: [string, string][]) => {
      for (const [k, v] of entries) stmt.run(k, v)
    })
    const entries = Object.entries(data)
      .filter(([, v]) => v !== undefined)
      .map(([k, v]) => [k, String(v)] as [string, string])
    upsertMany(entries)
    return { success: true }
  })
}
