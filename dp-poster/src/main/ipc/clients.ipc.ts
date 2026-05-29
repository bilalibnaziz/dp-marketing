import { ipcMain } from 'electron'
import { getDb, generateId } from '../database/index'
import type { Client } from '../../shared/types'

function rowToClient(row: Record<string, unknown>): Client {
  return {
    id: row.id as string,
    name: row.name as string,
    brandName: row.brand_name as string,
    category: row.category as string | undefined,
    logoUrl: row.logo_url as string | undefined,
    primaryColor: row.primary_color as string | undefined,
    secondaryColor: row.secondary_color as string | undefined,
    website: row.website as string | undefined,
    facebookUrl: row.facebook_url as string | undefined,
    instagramUrl: row.instagram_url as string | undefined,
    tiktokUrl: row.tiktok_url as string | undefined,
    linkedinUrl: row.linkedin_url as string | undefined,
    youtubeUrl: row.youtube_url as string | undefined,
    googleBusinessUrl: row.google_business_url as string | undefined,
    contactPerson: row.contact_person as string | undefined,
    whatsapp: row.whatsapp as string | undefined,
    email: row.email as string | undefined,
    packageType: row.package_type as string | undefined,
    monthlyPostQuantity: row.monthly_post_quantity as number | undefined,
    monthlyRetainer: row.monthly_retainer as number | undefined,
    notes: row.notes as string | undefined,
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  }
}

export function registerClientHandlers() {
  ipcMain.handle('clients:list', () => {
    const rows = getDb().prepare('SELECT * FROM clients ORDER BY name ASC').all()
    return rows.map(rowToClient)
  })

  ipcMain.handle('clients:get', (_e, id: string) => {
    const row = getDb().prepare('SELECT * FROM clients WHERE id = ?').get(id)
    return row ? rowToClient(row as Record<string, unknown>) : null
  })

  ipcMain.handle('clients:create', (_e, data: Omit<Client, 'id' | 'createdAt' | 'updatedAt'>) => {
    const id = generateId()
    const now = new Date().toISOString()
    getDb().prepare(`
      INSERT INTO clients (id, name, brand_name, category, logo_url, primary_color, secondary_color,
        website, facebook_url, instagram_url, tiktok_url, linkedin_url, youtube_url, google_business_url,
        contact_person, whatsapp, email, package_type, monthly_post_quantity, monthly_retainer, notes,
        created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id, data.name, data.brandName, data.category ?? null, data.logoUrl ?? null,
      data.primaryColor ?? null, data.secondaryColor ?? null, data.website ?? null,
      data.facebookUrl ?? null, data.instagramUrl ?? null, data.tiktokUrl ?? null,
      data.linkedinUrl ?? null, data.youtubeUrl ?? null, data.googleBusinessUrl ?? null,
      data.contactPerson ?? null, data.whatsapp ?? null, data.email ?? null,
      data.packageType ?? null, data.monthlyPostQuantity ?? null, data.monthlyRetainer ?? null,
      data.notes ?? null, now, now,
    )
    return { id, ...data, createdAt: now, updatedAt: now }
  })

  ipcMain.handle('clients:update', (_e, id: string, data: Partial<Client>) => {
    const now = new Date().toISOString()
    getDb().prepare(`
      UPDATE clients SET
        name = COALESCE(?, name), brand_name = COALESCE(?, brand_name),
        category = ?, logo_url = ?, primary_color = ?, secondary_color = ?,
        website = ?, facebook_url = ?, instagram_url = ?, tiktok_url = ?,
        linkedin_url = ?, youtube_url = ?, google_business_url = ?,
        contact_person = ?, whatsapp = ?, email = ?, package_type = ?,
        monthly_post_quantity = ?, monthly_retainer = ?, notes = ?,
        updated_at = ?
      WHERE id = ?
    `).run(
      data.name ?? null, data.brandName ?? null, data.category ?? null, data.logoUrl ?? null,
      data.primaryColor ?? null, data.secondaryColor ?? null, data.website ?? null,
      data.facebookUrl ?? null, data.instagramUrl ?? null, data.tiktokUrl ?? null,
      data.linkedinUrl ?? null, data.youtubeUrl ?? null, data.googleBusinessUrl ?? null,
      data.contactPerson ?? null, data.whatsapp ?? null, data.email ?? null,
      data.packageType ?? null, data.monthlyPostQuantity ?? null, data.monthlyRetainer ?? null,
      data.notes ?? null, now, id,
    )
    const row = getDb().prepare('SELECT * FROM clients WHERE id = ?').get(id)
    return row ? rowToClient(row as Record<string, unknown>) : null
  })

  ipcMain.handle('clients:delete', (_e, id: string) => {
    getDb().prepare('DELETE FROM clients WHERE id = ?').run(id)
    return { success: true }
  })
}
