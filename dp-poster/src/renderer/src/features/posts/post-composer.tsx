import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Copy, Check } from 'lucide-react'
import { api } from '../../lib/api'
import type { Client, Platform, PostStatus, PostType } from '../../../../shared/types'

const PLATFORMS: Platform[] = ['instagram', 'facebook', 'tiktok', 'linkedin', 'youtube', 'x', 'pinterest', 'google_business']
const PLATFORM_LABELS: Record<Platform, string> = {
  instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', linkedin: 'LinkedIn',
  youtube: 'YouTube', x: 'X', pinterest: 'Pinterest', google_business: 'Google Business',
}
const POST_TYPES: { value: PostType; label: string }[] = [
  { value: 'image', label: 'Image' }, { value: 'carousel', label: 'Carousel' },
  { value: 'reel', label: 'Reel' }, { value: 'story', label: 'Story' },
  { value: 'short_video', label: 'Short Video' }, { value: 'text', label: 'Text' },
  { value: 'offer', label: 'Offer' }, { value: 'festival', label: 'Festival' },
  { value: 'product', label: 'Product' }, { value: 'testimonial', label: 'Testimonial' },
]
const STATUSES: { value: PostStatus; label: string }[] = [
  { value: 'idea', label: 'Idea' }, { value: 'draft', label: 'Draft' },
  { value: 'designed', label: 'Designed' }, { value: 'internal_review', label: 'Internal Review' },
  { value: 'waiting_approval', label: 'Waiting Approval' }, { value: 'approved', label: 'Approved' },
  { value: 'scheduled', label: 'Scheduled' }, { value: 'posted', label: 'Posted' },
]

export default function PostComposer() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const isEditing = !!id

  const [clients, setClients] = useState<Client[]>([])
  const [saving, setSaving] = useState(false)
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({
    clientId: '',
    title: '',
    caption: '',
    hashtags: '',
    firstComment: '',
    platforms: [] as Platform[],
    postType: 'image' as PostType,
    status: 'draft' as PostStatus,
    scheduledAt: '',
    assignedTo: '',
    internalNotes: '',
    clientNotes: '',
  })

  useEffect(() => {
    api.clients.list().then(setClients)
    if (id) {
      api.posts.get(id).then((post) => {
        if (post) {
          setForm({
            clientId: post.clientId,
            title: post.title,
            caption: post.caption,
            hashtags: post.hashtags ?? '',
            firstComment: post.firstComment ?? '',
            platforms: post.platforms,
            postType: post.postType,
            status: post.status,
            scheduledAt: post.scheduledAt ? post.scheduledAt.slice(0, 16) : '',
            assignedTo: post.assignedTo ?? '',
            internalNotes: post.internalNotes ?? '',
            clientNotes: post.clientNotes ?? '',
          })
        }
      })
    }
  }, [id])

  const set = (key: string, val: unknown) => setForm((f) => ({ ...f, [key]: val }))

  const togglePlatform = (p: Platform) => {
    setForm((f) => ({
      ...f,
      platforms: f.platforms.includes(p) ? f.platforms.filter((x) => x !== p) : [...f.platforms, p],
    }))
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.clientId || !form.title) return
    setSaving(true)
    try {
      const data = {
        ...form,
        mediaIds: [],
        scheduledAt: form.scheduledAt ? new Date(form.scheduledAt).toISOString() : undefined,
      }
      if (isEditing) await api.posts.update(id!, data)
      else await api.posts.create(data)
      navigate('/posts')
    } finally {
      setSaving(false)
    }
  }

  const copyCaption = () => {
    const text = [form.caption, form.hashtags].filter(Boolean).join('\n\n')
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mx-auto max-w-5xl px-8 py-8">
      <button onClick={() => navigate('/posts')} className="mb-6 flex items-center gap-1.5 text-sm text-[#5f6c66] hover:text-[#1f2f2b]">
        <ArrowLeft className="h-4 w-4" /> Back to Posts
      </button>

      <h1 className="mb-6 text-2xl font-semibold text-[#1f2f2b]">{isEditing ? 'Edit Post' : 'Create Post'}</h1>

      <form onSubmit={handleSave}>
        <div className="grid grid-cols-[1fr_380px] gap-6">
          {/* Left column */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-[#d8ded2] bg-white p-6 space-y-4">
              <h2 className="font-semibold text-[#1f2f2b]">Post Details</h2>
              <div>
                <label className="text-xs font-medium text-[#5f6c66]">Client *</label>
                <select
                  value={form.clientId}
                  onChange={(e) => set('clientId', e.target.value)}
                  required
                  className="mt-1 w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] focus:outline-none focus:ring-1 focus:ring-[#1f3a34]"
                >
                  <option value="">Select client…</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>{c.brandName}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-[#5f6c66]">Post Title *</label>
                <input
                  value={form.title}
                  onChange={(e) => set('title', e.target.value)}
                  required
                  placeholder="e.g. Eid Campaign Post 1"
                  className="mt-1 w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none focus:ring-1 focus:ring-[#1f3a34]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#5f6c66]">Post Type</label>
                  <select
                    value={form.postType}
                    onChange={(e) => set('postType', e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] focus:outline-none focus:ring-1 focus:ring-[#1f3a34]"
                  >
                    {POST_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-[#5f6c66]">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => set('status', e.target.value as PostStatus)}
                    className="mt-1 w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] focus:outline-none focus:ring-1 focus:ring-[#1f3a34]"
                  >
                    {STATUSES.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#d8ded2] bg-white p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-[#1f2f2b]">Caption</h2>
                <button type="button" onClick={copyCaption} className="flex items-center gap-1 text-xs text-[#5f6c66] hover:text-[#1f2f2b]">
                  {copied ? <Check className="h-3.5 w-3.5 text-[#3f9b56]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied!' : 'Copy caption'}
                </button>
              </div>
              <textarea
                value={form.caption}
                onChange={(e) => set('caption', e.target.value)}
                rows={6}
                placeholder="Write your caption here…"
                className="w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2.5 text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none focus:ring-1 focus:ring-[#1f3a34] resize-none"
              />
              <div>
                <label className="text-xs font-medium text-[#5f6c66]">Hashtags</label>
                <input
                  value={form.hashtags}
                  onChange={(e) => set('hashtags', e.target.value)}
                  placeholder="#branding #design #socialmedia"
                  className="mt-1 w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none focus:ring-1 focus:ring-[#1f3a34]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#5f6c66]">First Comment</label>
                <input
                  value={form.firstComment}
                  onChange={(e) => set('firstComment', e.target.value)}
                  placeholder="Optional first comment…"
                  className="mt-1 w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none focus:ring-1 focus:ring-[#1f3a34]"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-[#d8ded2] bg-white p-6 space-y-3">
              <h2 className="font-semibold text-[#1f2f2b]">Internal Notes</h2>
              <textarea
                value={form.internalNotes}
                onChange={(e) => set('internalNotes', e.target.value)}
                rows={3}
                placeholder="Internal team notes (not visible to client)…"
                className="w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2.5 text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none focus:ring-1 focus:ring-[#1f3a34] resize-none"
              />
              <div>
                <label className="text-xs font-medium text-[#5f6c66]">Client Notes</label>
                <textarea
                  value={form.clientNotes}
                  onChange={(e) => set('clientNotes', e.target.value)}
                  rows={2}
                  placeholder="Notes from or for the client…"
                  className="mt-1 w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none focus:ring-1 focus:ring-[#1f3a34] resize-none"
                />
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-[#d8ded2] bg-white p-6 space-y-4">
              <h2 className="font-semibold text-[#1f2f2b]">Platforms</h2>
              <div className="grid grid-cols-2 gap-2">
                {PLATFORMS.map((p) => (
                  <button
                    type="button"
                    key={p}
                    onClick={() => togglePlatform(p)}
                    className={`rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${form.platforms.includes(p) ? 'border-[#1f3a34] bg-[#1f3a34] text-white' : 'border-[#d8ded2] bg-[#f7f8f3] text-[#5f6c66] hover:border-[#1f3a34] hover:text-[#1f2f2b]'}`}
                  >
                    {PLATFORM_LABELS[p]}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#d8ded2] bg-white p-6 space-y-4">
              <h2 className="font-semibold text-[#1f2f2b]">Schedule</h2>
              <div>
                <label className="text-xs font-medium text-[#5f6c66]">Date & Time</label>
                <input
                  type="datetime-local"
                  value={form.scheduledAt}
                  onChange={(e) => set('scheduledAt', e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] focus:outline-none focus:ring-1 focus:ring-[#1f3a34]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#5f6c66]">Assigned To</label>
                <input
                  value={form.assignedTo}
                  onChange={(e) => set('assignedTo', e.target.value)}
                  placeholder="Team member name…"
                  className="mt-1 w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none focus:ring-1 focus:ring-[#1f3a34]"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button
                type="submit"
                disabled={saving}
                className="btn-primary w-full justify-center"
                onClick={() => set('status', 'scheduled')}
              >
                {saving ? 'Saving…' : 'Schedule Post'}
              </button>
              <button
                type="submit"
                disabled={saving}
                className="btn-secondary w-full justify-center"
                onClick={() => set('status', 'waiting_approval')}
              >
                Send for Approval
              </button>
              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-full border border-[#d8ded2] bg-white px-6 py-2.5 text-sm font-medium text-[#5f6c66] hover:bg-[#f1f4ec]"
                onClick={() => set('status', 'draft')}
              >
                Save as Draft
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
