import { useState } from 'react'
import { X } from 'lucide-react'
import { api } from '../../lib/api'
import type { Client } from '../../../../shared/types'

interface ClientFormProps {
  client?: Client
  onClose: () => void
  onSaved: () => void
}

export default function ClientForm({ client, onClose, onSaved }: ClientFormProps) {
  const [form, setForm] = useState({
    name: client?.name ?? '',
    brandName: client?.brandName ?? '',
    category: client?.category ?? '',
    primaryColor: client?.primaryColor ?? '#1f3a34',
    website: client?.website ?? '',
    facebookUrl: client?.facebookUrl ?? '',
    instagramUrl: client?.instagramUrl ?? '',
    tiktokUrl: client?.tiktokUrl ?? '',
    linkedinUrl: client?.linkedinUrl ?? '',
    youtubeUrl: client?.youtubeUrl ?? '',
    contactPerson: client?.contactPerson ?? '',
    whatsapp: client?.whatsapp ?? '',
    email: client?.email ?? '',
    packageType: client?.packageType ?? '',
    monthlyPostQuantity: client?.monthlyPostQuantity ?? 0,
    monthlyRetainer: client?.monthlyRetainer ?? 0,
    notes: client?.notes ?? '',
  })
  const [saving, setSaving] = useState(false)

  const set = (key: string, val: string | number) => setForm((f) => ({ ...f, [key]: val }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (client) {
        await api.clients.update(client.id, form)
      } else {
        await api.clients.create(form)
      }
      onSaved()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="relative w-full max-w-2xl rounded-2xl border border-[#d8ded2] bg-white shadow-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 flex items-center justify-between border-b border-[#d8ded2] bg-white px-6 py-4">
          <h2 className="text-lg font-semibold text-[#1f2f2b]">{client ? 'Edit Client' : 'Add Client'}</h2>
          <button onClick={onClose} className="rounded-lg p-1.5 hover:bg-[#f1f4ec]">
            <X className="h-4 w-4 text-[#5f6c66]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Contact / Agency Name *" value={form.name} onChange={(v) => set('name', v)} required />
            <Field label="Brand Name *" value={form.brandName} onChange={(v) => set('brandName', v)} required />
            <Field label="Business Category" value={form.category} onChange={(v) => set('category', v)} />
            <Field label="Package Type" value={form.packageType} onChange={(v) => set('packageType', v)} placeholder="e.g. Starter, Growth" />
            <Field label="Monthly Posts" type="number" value={String(form.monthlyPostQuantity)} onChange={(v) => set('monthlyPostQuantity', Number(v))} />
            <Field label="Monthly Retainer (PKR)" type="number" value={String(form.monthlyRetainer)} onChange={(v) => set('monthlyRetainer', Number(v))} />
          </div>

          <hr className="border-[#d8ded2]" />
          <p className="text-sm font-medium text-[#1f2f2b]">Social Links</p>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Website" value={form.website} onChange={(v) => set('website', v)} placeholder="https://" />
            <Field label="Facebook" value={form.facebookUrl} onChange={(v) => set('facebookUrl', v)} placeholder="https://facebook.com/…" />
            <Field label="Instagram" value={form.instagramUrl} onChange={(v) => set('instagramUrl', v)} placeholder="https://instagram.com/…" />
            <Field label="TikTok" value={form.tiktokUrl} onChange={(v) => set('tiktokUrl', v)} placeholder="https://tiktok.com/@…" />
            <Field label="LinkedIn" value={form.linkedinUrl} onChange={(v) => set('linkedinUrl', v)} placeholder="https://linkedin.com/…" />
            <Field label="YouTube" value={form.youtubeUrl} onChange={(v) => set('youtubeUrl', v)} placeholder="https://youtube.com/…" />
          </div>

          <hr className="border-[#d8ded2]" />
          <p className="text-sm font-medium text-[#1f2f2b]">Contact</p>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Contact Person" value={form.contactPerson} onChange={(v) => set('contactPerson', v)} />
            <Field label="WhatsApp" value={form.whatsapp} onChange={(v) => set('whatsapp', v)} placeholder="+92…" />
            <Field label="Email" type="email" value={form.email} onChange={(v) => set('email', v)} />
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-[#5f6c66]">Brand Color</label>
              <div className="flex items-center gap-2">
                <input type="color" value={form.primaryColor} onChange={(e) => set('primaryColor', e.target.value)} className="h-9 w-14 cursor-pointer rounded border border-[#d8ded2]" />
                <span className="text-sm text-[#5f6c66]">{form.primaryColor}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-[#5f6c66]">Notes</label>
            <textarea
              value={form.notes}
              onChange={(e) => set('notes', e.target.value)}
              rows={3}
              className="rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none focus:ring-1 focus:ring-[#1f3a34] resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? 'Saving…' : client ? 'Save Changes' : 'Add Client'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function Field({
  label, value, onChange, type = 'text', required, placeholder,
}: {
  label: string; value: string; onChange: (v: string) => void
  type?: string; required?: boolean; placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-[#5f6c66]">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        className="rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none focus:ring-1 focus:ring-[#1f3a34]"
      />
    </div>
  )
}
