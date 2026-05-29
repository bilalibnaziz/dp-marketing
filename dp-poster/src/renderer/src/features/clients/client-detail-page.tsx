import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Edit, Trash2, ExternalLink } from 'lucide-react'
import StatusBadge from '../../components/common/status-badge'
import ClientForm from './client-form'
import { api } from '../../lib/api'
import { formatDateTime } from '../../lib/utils'
import type { Client, Post } from '../../../../shared/types'

export default function ClientDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [client, setClient] = useState<Client | null>(null)
  const [posts, setPosts] = useState<Post[]>([])
  const [tab, setTab] = useState<'overview' | 'posts'>('overview')
  const [editing, setEditing] = useState(false)

  const load = async () => {
    if (!id) return
    const [c, p] = await Promise.all([api.clients.get(id), api.posts.list({ clientId: id })])
    setClient(c)
    setPosts(p)
  }

  useEffect(() => { load() }, [id])

  const handleDelete = async () => {
    if (!id || !confirm('Delete this client and all their posts?')) return
    await api.clients.delete(id)
    navigate('/clients')
  }

  if (!client) return <div className="p-8 text-[#5f6c66]">Loading…</div>

  const socialLinks = [
    { label: 'Facebook', url: client.facebookUrl },
    { label: 'Instagram', url: client.instagramUrl },
    { label: 'TikTok', url: client.tiktokUrl },
    { label: 'LinkedIn', url: client.linkedinUrl },
    { label: 'YouTube', url: client.youtubeUrl },
    { label: 'Website', url: client.website },
  ].filter((l) => l.url)

  return (
    <div className="mx-auto max-w-5xl px-8 py-8">
      {/* Header */}
      <button onClick={() => navigate('/clients')} className="mb-6 flex items-center gap-1.5 text-sm text-[#5f6c66] hover:text-[#1f2f2b]">
        <ArrowLeft className="h-4 w-4" /> Back to Clients
      </button>

      <div className="mb-6 flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-bold text-white"
            style={{ backgroundColor: client.primaryColor ?? '#1f3a34' }}
          >
            {client.brandName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-[#1f2f2b]">{client.brandName}</h1>
            <p className="text-sm text-[#5f6c66]">{client.name}{client.category ? ` · ${client.category}` : ''}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setEditing(true)} className="btn-secondary flex items-center gap-1.5">
            <Edit className="h-4 w-4" /> Edit
          </button>
          <button onClick={handleDelete} className="flex items-center gap-1.5 rounded-full border border-[#d8ded2] bg-white px-4 py-2 text-sm text-[#d94b4b] hover:bg-red-50">
            <Trash2 className="h-4 w-4" /> Delete
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-1 border-b border-[#d8ded2]">
        {(['overview', 'posts'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium capitalize transition-colors ${tab === t ? 'border-b-2 border-[#1f3a34] text-[#1f2f2b]' : 'text-[#5f6c66] hover:text-[#1f2f2b]'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#d8ded2] bg-white p-6 space-y-4">
            <h3 className="font-semibold text-[#1f2f2b]">Details</h3>
            <Row label="Package" value={client.packageType} />
            <Row label="Monthly Posts" value={client.monthlyPostQuantity} />
            <Row label="Retainer" value={client.monthlyRetainer ? `PKR ${client.monthlyRetainer.toLocaleString()}` : undefined} />
            <Row label="Contact" value={client.contactPerson} />
            <Row label="WhatsApp" value={client.whatsapp} />
            <Row label="Email" value={client.email} />
          </div>

          <div className="rounded-2xl border border-[#d8ded2] bg-white p-6 space-y-3">
            <h3 className="font-semibold text-[#1f2f2b]">Social Channels</h3>
            {socialLinks.length === 0 ? (
              <p className="text-sm text-[#5f6c66]">No social links added.</p>
            ) : (
              socialLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.url!}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#d8ded2] px-4 py-2.5 text-sm text-[#1f2f2b] hover:bg-[#f7f8f3]"
                >
                  {l.label}
                  <ExternalLink className="h-3.5 w-3.5 text-[#5f6c66]" />
                </a>
              ))
            )}
          </div>

          {client.notes && (
            <div className="col-span-2 rounded-2xl border border-[#d8ded2] bg-white p-6">
              <h3 className="mb-2 font-semibold text-[#1f2f2b]">Notes</h3>
              <p className="whitespace-pre-wrap text-sm text-[#5f6c66]">{client.notes}</p>
            </div>
          )}
        </div>
      )}

      {tab === 'posts' && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-[#5f6c66]">{posts.length} posts</p>
            <button onClick={() => navigate(`/posts/new`)} className="btn-primary">New Post</button>
          </div>
          {posts.length === 0 ? (
            <p className="text-sm text-[#5f6c66]">No posts for this client yet.</p>
          ) : (
            <div className="rounded-2xl border border-[#d8ded2] bg-white divide-y divide-[#d8ded2]">
              {posts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => navigate(`/posts/${post.id}/edit`)}
                  className="flex cursor-pointer items-center justify-between px-6 py-4 hover:bg-[#f7f8f3]"
                >
                  <div>
                    <p className="text-sm font-medium text-[#1f2f2b]">{post.title}</p>
                    <p className="text-xs text-[#5f6c66]">{formatDateTime(post.scheduledAt ?? post.createdAt)}</p>
                  </div>
                  <StatusBadge status={post.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {editing && (
        <ClientForm
          client={client}
          onClose={() => setEditing(false)}
          onSaved={() => { setEditing(false); load() }}
        />
      )}
    </div>
  )
}

function Row({ label, value }: { label: string; value: string | number | undefined }) {
  if (!value) return null
  return (
    <div className="flex items-start justify-between">
      <span className="text-xs text-[#5f6c66]">{label}</span>
      <span className="text-sm text-[#1f2f2b]">{value}</span>
    </div>
  )
}
