import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Users, Search } from 'lucide-react'
import EmptyState from '../../components/common/empty-state'
import ClientForm from './client-form'
import { api } from '../../lib/api'
import type { Client } from '../../../../shared/types'

export default function ClientsPage() {
  const navigate = useNavigate()
  const [clients, setClients] = useState<Client[]>([])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)

  const load = () => api.clients.list().then((c) => { setClients(c); setLoading(false) })

  useEffect(() => { load() }, [])

  const filtered = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.brandName.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="mx-auto max-w-6xl px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#1f2f2b]">Clients</h1>
          <p className="mt-1 text-sm text-[#5f6c66]">{clients.length} active brands</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-1.5">
          <Plus className="h-4 w-4" /> Add Client
        </button>
      </div>

      {/* Search */}
      <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#d8ded2] bg-white px-4 py-2.5 w-80">
        <Search className="h-4 w-4 text-[#5f6c66]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search clients…"
          className="bg-transparent text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none flex-1"
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-40 animate-pulse rounded-2xl bg-[#f1f4ec]" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No clients yet"
          description="Add your first client to start managing their content."
          action={
            <button onClick={() => setShowForm(true)} className="btn-primary">
              Add Client
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-3 gap-5">
          {filtered.map((client) => (
            <div
              key={client.id}
              onClick={() => navigate(`/clients/${client.id}`)}
              className="cursor-pointer rounded-2xl border border-[#d8ded2] bg-white p-6 transition-shadow hover:shadow-sm"
            >
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white"
                  style={{ backgroundColor: client.primaryColor ?? '#1f3a34' }}
                >
                  {client.brandName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium text-[#1f2f2b]">{client.brandName}</p>
                  <p className="text-xs text-[#5f6c66]">{client.name}</p>
                </div>
              </div>
              {client.category && (
                <span className="badge-muted">{client.category}</span>
              )}
              {client.packageType && (
                <p className="mt-3 text-xs text-[#5f6c66]">Package: {client.packageType}</p>
              )}
              {client.monthlyPostQuantity && (
                <p className="text-xs text-[#5f6c66]">{client.monthlyPostQuantity} posts/month</p>
              )}
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <ClientForm
          onClose={() => setShowForm(false)}
          onSaved={() => { setShowForm(false); load() }}
        />
      )}
    </div>
  )
}
