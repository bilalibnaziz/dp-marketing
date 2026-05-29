import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Copy, Pencil, Trash2, FileText } from 'lucide-react'
import StatusBadge from '../../components/common/status-badge'
import PlatformBadge from '../../components/common/platform-badge'
import EmptyState from '../../components/common/empty-state'
import { api } from '../../lib/api'
import { formatDateTime, truncate } from '../../lib/utils'
import type { Post, PostStatus } from '../../../../shared/types'

const STATUS_FILTERS: { label: string; value: PostStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Draft', value: 'draft' },
  { label: 'Waiting Approval', value: 'waiting_approval' },
  { label: 'Approved', value: 'approved' },
  { label: 'Scheduled', value: 'scheduled' },
  { label: 'Posted', value: 'posted' },
]

export default function PostsPage() {
  const navigate = useNavigate()
  const [posts, setPosts] = useState<Post[]>([])
  const [statusFilter, setStatusFilter] = useState<PostStatus | 'all'>('all')
  const [loading, setLoading] = useState(true)

  const load = () =>
    api.posts.list(statusFilter !== 'all' ? { status: statusFilter } : undefined)
      .then((p) => { setPosts(p); setLoading(false) })

  useEffect(() => { load() }, [statusFilter])

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this post?')) return
    await api.posts.delete(id)
    load()
  }

  const handleDuplicate = async (id: string) => {
    await api.posts.duplicate(id)
    load()
  }

  const copyCaption = (caption: string) => navigator.clipboard.writeText(caption)

  return (
    <div className="mx-auto max-w-6xl px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#1f2f2b]">Posts</h1>
          <p className="mt-1 text-sm text-[#5f6c66]">{posts.length} posts</p>
        </div>
        <button onClick={() => navigate('/posts/new')} className="btn-primary flex items-center gap-1.5">
          <Plus className="h-4 w-4" /> New Post
        </button>
      </div>

      {/* Status filter pills */}
      <div className="mb-6 flex gap-2 flex-wrap">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setStatusFilter(f.value)}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${statusFilter === f.value ? 'bg-[#1f3a34] text-white' : 'border border-[#d8ded2] bg-white text-[#5f6c66] hover:text-[#1f2f2b]'}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded-xl bg-[#f1f4ec]" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No posts yet"
          description="Create your first post to get started."
          action={<button onClick={() => navigate('/posts/new')} className="btn-primary">Create Post</button>}
        />
      ) : (
        <div className="rounded-2xl border border-[#d8ded2] bg-white divide-y divide-[#d8ded2]">
          {/* Table header */}
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 px-6 py-3 text-xs font-medium text-[#5f6c66]">
            <span>Post</span>
            <span>Client</span>
            <span>Platforms</span>
            <span>Date</span>
            <span>Actions</span>
          </div>

          {posts.map((post) => (
            <div key={post.id} className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 items-center px-6 py-4 hover:bg-[#f7f8f3]">
              <div>
                <p className="text-sm font-medium text-[#1f2f2b]">{post.title}</p>
                <p className="mt-0.5 text-xs text-[#5f6c66]">{truncate(post.caption, 60)}</p>
                <StatusBadge status={post.status} className="mt-1.5" />
              </div>
              <p className="text-sm text-[#5f6c66]">{post.clientName ?? '—'}</p>
              <div className="flex flex-wrap gap-1">
                {post.platforms.slice(0, 2).map((p) => (
                  <PlatformBadge key={p} platform={p} />
                ))}
                {post.platforms.length > 2 && (
                  <span className="badge-muted">+{post.platforms.length - 2}</span>
                )}
              </div>
              <p className="text-xs text-[#5f6c66]">{formatDateTime(post.scheduledAt ?? post.createdAt)}</p>
              <div className="flex items-center gap-1">
                <button onClick={() => copyCaption(post.caption)} title="Copy caption" className="rounded-lg p-1.5 text-[#5f6c66] hover:bg-[#f1f4ec] hover:text-[#1f2f2b]">
                  <Copy className="h-3.5 w-3.5" />
                </button>
                <button onClick={() => navigate(`/posts/${post.id}/edit`)} title="Edit" className="rounded-lg p-1.5 text-[#5f6c66] hover:bg-[#f1f4ec] hover:text-[#1f2f2b]">
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button onClick={() => handleDuplicate(post.id)} title="Duplicate" className="rounded-lg p-1.5 text-[#5f6c66] hover:bg-[#f1f4ec] hover:text-[#1f2f2b]">
                  <Copy className="h-3.5 w-3.5" />
                </button>
                <button onClick={() => handleDelete(post.id)} title="Delete" className="rounded-lg p-1.5 text-[#5f6c66] hover:bg-red-50 hover:text-[#d94b4b]">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
