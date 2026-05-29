import { useEffect, useState } from 'react'
import { Save, Download, Upload } from 'lucide-react'
import { api } from '../../lib/api'
import type { AppSettings } from '../../../../shared/types'

export default function SettingsPage() {
  const [settings, setSettings] = useState<AppSettings>({
    agencyName: 'Designer Panda',
    timezone: 'Asia/Karachi',
    autoBackup: true,
  })
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.settings.get().then((s) => { setSettings(s); setLoading(false) })
  }, [])

  const set = (key: keyof AppSettings, val: string | boolean) =>
    setSettings((s) => ({ ...s, [key]: val }))

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    await api.settings.update(settings)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleBackup = async () => {
    const result = await api.backup.create()
    if (result.success) alert(`Backup saved to: ${result.path}`)
  }

  const handleRestore = async () => {
    if (!confirm('This will replace your current database with the backup. Continue?')) return
    const result = await api.backup.restore()
    if (result.success) {
      alert('Backup restored. Please restart the app.')
    }
  }

  if (loading) return <div className="p-8 text-[#5f6c66]">Loading…</div>

  return (
    <div className="mx-auto max-w-3xl px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold tracking-tight text-[#1f2f2b]">Settings</h1>
        <p className="mt-1 text-sm text-[#5f6c66]">Manage your workspace preferences</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Agency */}
        <div className="rounded-2xl border border-[#d8ded2] bg-white p-6 space-y-4">
          <h2 className="font-semibold text-[#1f2f2b]">Agency Profile</h2>
          <Field label="Agency Name" value={settings.agencyName} onChange={(v) => set('agencyName', v)} />
          <Field label="Email" type="email" value={settings.agencyEmail ?? ''} onChange={(v) => set('agencyEmail', v)} />
          <Field label="Phone" value={settings.agencyPhone ?? ''} onChange={(v) => set('agencyPhone', v)} />
        </div>

        {/* Defaults */}
        <div className="rounded-2xl border border-[#d8ded2] bg-white p-6 space-y-4">
          <h2 className="font-semibold text-[#1f2f2b]">Defaults</h2>
          <div>
            <label className="text-xs font-medium text-[#5f6c66]">Timezone</label>
            <select
              value={settings.timezone}
              onChange={(e) => set('timezone', e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] focus:outline-none focus:ring-1 focus:ring-[#1f3a34]"
            >
              <option value="Asia/Karachi">Asia/Karachi (PKT)</option>
              <option value="Asia/Dubai">Asia/Dubai (GST)</option>
              <option value="UTC">UTC</option>
              <option value="America/New_York">America/New_York (EST)</option>
              <option value="Europe/London">Europe/London (GMT)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-[#5f6c66]">Default Hashtags</label>
            <textarea
              value={settings.defaultHashtags ?? ''}
              onChange={(e) => set('defaultHashtags', e.target.value)}
              rows={2}
              placeholder="#designerpanda #branding"
              className="mt-1 w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none focus:ring-1 focus:ring-[#1f3a34] resize-none"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#1f2f2b]">Auto Backup</p>
              <p className="text-xs text-[#5f6c66]">Automatically back up your database daily</p>
            </div>
            <button
              type="button"
              onClick={() => set('autoBackup', !settings.autoBackup)}
              className={`relative h-6 w-11 rounded-full transition-colors ${settings.autoBackup ? 'bg-[#1f3a34]' : 'bg-[#d8ded2]'}`}
            >
              <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${settings.autoBackup ? 'translate-x-5' : 'translate-x-0.5'}`} />
            </button>
          </div>
        </div>

        <button type="submit" className="btn-primary flex items-center gap-1.5">
          <Save className="h-4 w-4" />
          {saved ? 'Saved!' : 'Save Settings'}
        </button>
      </form>

      {/* Backup / Restore */}
      <div className="mt-8 rounded-2xl border border-[#d8ded2] bg-white p-6 space-y-4">
        <h2 className="font-semibold text-[#1f2f2b]">Data Management</h2>
        <p className="text-sm text-[#5f6c66]">Export your database as a backup or restore from a previous backup file.</p>
        <div className="flex gap-3">
          <button onClick={handleBackup} className="btn-secondary flex items-center gap-1.5">
            <Download className="h-4 w-4" /> Create Backup
          </button>
          <button onClick={handleRestore} className="btn-secondary flex items-center gap-1.5">
            <Upload className="h-4 w-4" /> Restore Backup
          </button>
        </div>
      </div>

      {/* App info */}
      <div className="mt-6 rounded-2xl border border-[#d8ded2] bg-white p-6">
        <h2 className="font-semibold text-[#1f2f2b] mb-3">About</h2>
        <div className="space-y-1">
          <Row label="App" value="DP Poster" />
          <Row label="Version" value="1.0.0" />
          <Row label="Built by" value="Designer Panda" />
          <Row label="Architecture" value="Offline-first · SQLite · Electron" />
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, type = 'text' }: {
  label: string; value: string; onChange: (v: string) => void; type?: string
}) {
  return (
    <div>
      <label className="text-xs font-medium text-[#5f6c66]">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] focus:outline-none focus:ring-1 focus:ring-[#1f3a34]"
      />
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-[#5f6c66]">{label}</span>
      <span className="text-[#1f2f2b]">{value}</span>
    </div>
  )
}
