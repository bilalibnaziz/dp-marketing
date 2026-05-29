import { ipcMain } from 'electron'
import { getDb, generateId } from '../database/index'
import type { Approval } from '../../shared/types'

function rowToApproval(row: Record<string, unknown>): Approval {
  return {
    id: row.id as string,
    postId: row.post_id as string,
    reviewerName: row.reviewer_name as string,
    reviewerRole: row.reviewer_role as Approval['reviewerRole'],
    status: row.status as Approval['status'],
    comment: row.comment as string | undefined,
    createdAt: row.created_at as string,
  }
}

export function registerApprovalHandlers() {
  ipcMain.handle('approvals:list', (_e, postId?: string) => {
    const query = postId
      ? 'SELECT * FROM approvals WHERE post_id = ? ORDER BY created_at DESC'
      : 'SELECT * FROM approvals ORDER BY created_at DESC'
    const rows = postId
      ? getDb().prepare(query).all(postId)
      : getDb().prepare(query).all()
    return rows.map((r) => rowToApproval(r as Record<string, unknown>))
  })

  ipcMain.handle('approvals:create', (_e, data: Omit<Approval, 'id' | 'createdAt'>) => {
    const id = generateId()
    const now = new Date().toISOString()
    getDb().prepare(`
      INSERT INTO approvals (id, post_id, reviewer_name, reviewer_role, status, comment, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(id, data.postId, data.reviewerName, data.reviewerRole, data.status, data.comment ?? null, now)

    // Update post status based on approval
    if (data.status === 'approved') {
      getDb().prepare(`UPDATE posts SET status = 'approved', updated_at = ? WHERE id = ?`).run(now, data.postId)
    } else if (data.status === 'rejected') {
      getDb().prepare(`UPDATE posts SET status = 'rejected', updated_at = ? WHERE id = ?`).run(now, data.postId)
    } else if (data.status === 'revision_needed') {
      getDb().prepare(`UPDATE posts SET status = 'revision_needed', updated_at = ? WHERE id = ?`).run(now, data.postId)
    }

    return rowToApproval({ id, post_id: data.postId, reviewer_name: data.reviewerName,
      reviewer_role: data.reviewerRole, status: data.status, comment: data.comment, created_at: now })
  })
}
