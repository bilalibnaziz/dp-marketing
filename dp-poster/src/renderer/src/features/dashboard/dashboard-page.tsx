import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Users, ArrowRight } from 'lucide-react'
import StatCard from '../../components/common/stat-card'
import StatusBadge from '../../components/common/status-badge'
import { api } from '../../lib/api'
import { formatDateTime } from '../../lib/utils'
import type { DashboardStats, Post } from '../../../../shared/types'

export default function DashboardPage() {
  const navigate = useNavigate()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [recentPosts, setRecentPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([api.dashboard.stats(), api.posts.list()]).then(([s, posts]) => {
      setStats(s)
      setRecentPosts(posts.slice(0, 5))
      setLoading(false)
    })
  }, [])

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="mx-auto max-w-6xl px-8 py-8">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <span className="inline-flex rounded-full bg-[#e7f7dc] px-3 py-1 text-xs font-medium text-[#1f3a34]">
            DP Poster
          </span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#1f2f2b]">
            {greeting}, Bilal
          </h1>
          <p className="mt-2 text-base text-[#5f6c66]">
            Here's what needs your attention today.
          </p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate('/clients')} className="btn-secondary flex items-center gap-1.5">
            <Users className="h-4 w-4" /> Add Client
          </button>
          <button onClick={() => navigate('/posts/new')} className="btn-primary flex items-center gap-1.5">
            <Plus className="h-4 w-4" /> Create Post
          </button>
        </div>
      </div>

      {/* Stats */}
      {loading ? (
        <div className="grid grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-32 animate-pulse rounded-2xl bg-[#f1f4ec]" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-5">
          <StatCard label="Clients" value={stats?.totalClients ?? 0} description="active brands" />
          <StatCard
            label="This week"
            value={stats?.scheduledThisWeek ?? 0}
            description="posts scheduled"
            pill="Scheduled"
            pillColor="bg-[#e7f7dc] text-[#1f3a34]"
          />
          <StatCard
            label="Waiting approval"
            value={stats?.pendingApproval ?? 0}
            description="posts need review"
            pill={stats?.pendingApproval ? 'Needs action' : undefined}
            pillColor="bg-yellow-50 text-yellow-700"
          />
          <StatCard label="Drafts" value={stats?.drafts ?? 0} description="posts in progress" />
          <StatCard
            label="Ready to publish"
            value={stats?.readyToPost ?? 0}
            description="posts approved"
            pill={stats?.readyToPost ? 'Ready' : undefined}
            pillColor="bg-[#e7f7dc] text-[#3f9b56]"
          />
          <StatCard label="Posted this month" value={stats?.postedThisMonth ?? 0} description="published posts" />
        </div>
      )}

      {/* Recent Posts */}
      <div className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[#1f2f2b]">Recent Posts</h2>
          <button onClick={() => navigate('/posts')} className="flex items-center gap-1 text-sm text-[#5f6c66] hover:text-[#1f2f2b]">
            View all <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {recentPosts.length === 0 ? (
          <div className="rounded-2xl border border-[#d8ded2] bg-white p-10 text-center">
            <p className="text-[#5f6c66]">No posts yet.</p>
            <button onClick={() => navigate('/posts/new')} className="btn-primary mt-4">
              Create your first post
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#d8ded2] bg-white">
            {recentPosts.map((post, i) => (
              <div
                key={post.id}
                onClick={() => navigate(`/posts/${post.id}/edit`)}
                className={`flex cursor-pointer items-center justify-between px-6 py-4 transition-colors hover:bg-[#f7f8f3] ${i < recentPosts.length - 1 ? 'border-b border-[#d8ded2]' : ''}`}
              >
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium text-[#1f2f2b]">{post.title}</p>
                  <p className="text-xs text-[#5f6c66]">{post.clientName} · {formatDateTime(post.scheduledAt || post.createdAt)}</p>
                </div>
                <StatusBadge status={post.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
