import { ipcMain } from 'electron'
import { getDb, generateId } from '../database/index'
import type { Post, DashboardStats } from '../../shared/types'

function rowToPost(row: Record<string, unknown>): Post {
  return {
    id: row.id as string,
    clientId: row.client_id as string,
    clientName: row.client_name as string | undefined,
    title: row.title as string,
    caption: row.caption as string,
    hashtags: row.hashtags as string | undefined,
    firstComment: row.first_comment as string | undefined,
    platforms: JSON.parse((row.platforms as string) || '[]'),
    mediaIds: JSON.parse((row.media_ids as string) || '[]'),
    postType: row.post_type as Post['postType'],
    status: row.status as Post['status'],
    scheduledAt: row.scheduled_at as string | undefined,
    publishedAt: row.published_at as string | undefined,
    campaignId: row.campaign_id as string | undefined,
    assignedTo: row.assigned_to as string | undefined,
    internalNotes: row.internal_notes as string | undefined,
    clientNotes: row.client_notes as string | undefined,
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  }
}

export function registerPostHandlers() {
  ipcMain.handle('posts:list', (_e, filters?: { clientId?: string; status?: string }) => {
    let query = `
      SELECT p.*, c.name as client_name
      FROM posts p
      LEFT JOIN clients c ON p.client_id = c.id
      WHERE 1=1
    `
    const params: unknown[] = []
    if (filters?.clientId) { query += ' AND p.client_id = ?'; params.push(filters.clientId) }
    if (filters?.status) { query += ' AND p.status = ?'; params.push(filters.status) }
    query += ' ORDER BY p.created_at DESC'
    const rows = getDb().prepare(query).all(...params)
    return rows.map((r) => rowToPost(r as Record<string, unknown>))
  })

  ipcMain.handle('posts:get', (_e, id: string) => {
    const row = getDb().prepare(`
      SELECT p.*, c.name as client_name FROM posts p
      LEFT JOIN clients c ON p.client_id = c.id WHERE p.id = ?
    `).get(id)
    return row ? rowToPost(row as Record<string, unknown>) : null
  })

  ipcMain.handle('posts:create', (_e, data: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>) => {
    const id = generateId()
    const now = new Date().toISOString()
    getDb().prepare(`
      INSERT INTO posts (id, client_id, title, caption, hashtags, first_comment, platforms, media_ids,
        post_type, status, scheduled_at, published_at, campaign_id, assigned_to, internal_notes,
        client_notes, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id, data.clientId, data.title, data.caption, data.hashtags ?? null, data.firstComment ?? null,
      JSON.stringify(data.platforms), JSON.stringify(data.mediaIds), data.postType, data.status,
      data.scheduledAt ?? null, data.publishedAt ?? null, data.campaignId ?? null,
      data.assignedTo ?? null, data.internalNotes ?? null, data.clientNotes ?? null, now, now,
    )
    return { id, ...data, createdAt: now, updatedAt: now }
  })

  ipcMain.handle('posts:update', (_e, id: string, data: Partial<Post>) => {
    const now = new Date().toISOString()
    const existing = getDb().prepare('SELECT * FROM posts WHERE id = ?').get(id) as Record<string, unknown>
    if (!existing) return null
    getDb().prepare(`
      UPDATE posts SET
        title = ?, caption = ?, hashtags = ?, first_comment = ?, platforms = ?, media_ids = ?,
        post_type = ?, status = ?, scheduled_at = ?, published_at = ?, campaign_id = ?,
        assigned_to = ?, internal_notes = ?, client_notes = ?, updated_at = ?
      WHERE id = ?
    `).run(
      data.title ?? existing.title, data.caption ?? existing.caption, data.hashtags ?? existing.hashtags,
      data.firstComment ?? existing.first_comment, data.platforms ? JSON.stringify(data.platforms) : existing.platforms,
      data.mediaIds ? JSON.stringify(data.mediaIds) : existing.media_ids,
      data.postType ?? existing.post_type, data.status ?? existing.status,
      data.scheduledAt ?? existing.scheduled_at, data.publishedAt ?? existing.published_at,
      data.campaignId ?? existing.campaign_id, data.assignedTo ?? existing.assigned_to,
      data.internalNotes ?? existing.internal_notes, data.clientNotes ?? existing.client_notes, now, id,
    )
    const row = getDb().prepare(`
      SELECT p.*, c.name as client_name FROM posts p LEFT JOIN clients c ON p.client_id = c.id WHERE p.id = ?
    `).get(id)
    return row ? rowToPost(row as Record<string, unknown>) : null
  })

  ipcMain.handle('posts:delete', (_e, id: string) => {
    getDb().prepare('DELETE FROM posts WHERE id = ?').run(id)
    return { success: true }
  })

  ipcMain.handle('posts:duplicate', (_e, id: string) => {
    const row = getDb().prepare('SELECT * FROM posts WHERE id = ?').get(id) as Record<string, unknown>
    if (!row) return null
    const newId = generateId()
    const now = new Date().toISOString()
    getDb().prepare(`
      INSERT INTO posts (id, client_id, title, caption, hashtags, first_comment, platforms, media_ids,
        post_type, status, campaign_id, assigned_to, internal_notes, client_notes, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft', ?, ?, ?, ?, ?, ?)
    `).run(
      newId, row.client_id, `${row.title} (copy)`, row.caption, row.hashtags, row.first_comment,
      row.platforms, row.media_ids, row.post_type, row.campaign_id, row.assigned_to,
      row.internal_notes, row.client_notes, now, now,
    )
    return { success: true, id: newId }
  })

  ipcMain.handle('dashboard:stats', (): DashboardStats => {
    const db = getDb()
    const now = new Date()
    const weekStart = new Date(now)
    weekStart.setDate(now.getDate() - now.getDay())
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekStart.getDate() + 6)
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)

    const totalClients = (db.prepare('SELECT COUNT(*) as c FROM clients').get() as { c: number }).c
    const scheduledThisWeek = (db.prepare(
      `SELECT COUNT(*) as c FROM posts WHERE status = 'scheduled' AND scheduled_at BETWEEN ? AND ?`
    ).get(weekStart.toISOString(), weekEnd.toISOString()) as { c: number }).c
    const pendingApproval = (db.prepare(
      `SELECT COUNT(*) as c FROM posts WHERE status IN ('waiting_approval', 'internal_review')`
    ).get() as { c: number }).c
    const drafts = (db.prepare(`SELECT COUNT(*) as c FROM posts WHERE status IN ('draft', 'idea')`).get() as { c: number }).c
    const readyToPost = (db.prepare(`SELECT COUNT(*) as c FROM posts WHERE status = 'approved'`).get() as { c: number }).c
    const postedThisMonth = (db.prepare(
      `SELECT COUNT(*) as c FROM posts WHERE status = 'posted' AND published_at >= ?`
    ).get(monthStart.toISOString()) as { c: number }).c

    return { totalClients, scheduledThisWeek, pendingApproval, drafts, readyToPost, postedThisMonth }
  })
}
