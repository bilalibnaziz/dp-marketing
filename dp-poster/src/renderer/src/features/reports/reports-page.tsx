import { useEffect, useState } from 'react'
import { Download, BarChart2 } from 'lucide-react'
import StatCard from '../../components/common/stat-card'
import { api } from '../../lib/api'
import type { Post, Client } from '../../../../shared/types'

export default function ReportsPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([api.posts.list(), api.clients.list()]).then(([p, c]) => {
      setPosts(p); setClients(c); setLoading(false)
    })
  }, [])

  const total = posts.length
  const posted = posts.filter((p) => p.status === 'posted').length
  const scheduled = posts.filter((p) => p.status === 'scheduled').length
  const drafts = posts.filter((p) => ['draft', 'idea'].includes(p.status)).length
  const pending = posts.filter((p) => ['waiting_approval', 'internal_review'].includes(p.status)).length
  const rejected = posts.filter((p) => p.status === 'rejected').length

  const byPlatform: Record<string, number> = {}
  for (const post of posts) {
    for (const p of post.platforms) {
      byPlatform[p] = (byPlatform[p] ?? 0) + 1
    }
  }

  const byClient: Record<string, { name: string; count: number }> = {}
  for (const post of posts) {
    if (!byClient[post.clientId]) {
      const client = clients.find((c) => c.id === post.clientId)
      byClient[post.clientId] = { name: client?.brandName ?? 'Unknown', count: 0 }
    }
    byClient[post.clientId].count++
  }

  const exportCSV = () => {
    const rows = [
      ['Title', 'Client', 'Status', 'Platforms', 'Scheduled At', 'Published At', 'Created At'],
      ...posts.map((p) => [
        p.title, p.clientName ?? '', p.status, p.platforms.join(';'),
        p.scheduledAt ?? '', p.publishedAt ?? '', p.createdAt,
      ]),
    ]
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `dp-poster-report-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mx-auto max-w-6xl px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#1f2f2b]">Reports</h1>
          <p className="mt-1 text-sm text-[#5f6c66]">Content performance overview</p>
        </div>
        <button onClick={exportCSV} className="btn-secondary flex items-center gap-1.5">
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-32 animate-pulse rounded-2xl bg-[#f1f4ec]" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-5">
            <StatCard label="Total Posts" value={total} description="all time" />
            <StatCard label="Posted" value={posted} description="published successfully" pill="Done" pillColor="bg-[#1f3a34] text-white" />
            <StatCard label="Scheduled" value={scheduled} description="upcoming" pill="Upcoming" pillColor="bg-[#e7f7dc] text-[#1f3a34]" />
            <StatCard label="Drafts" value={drafts} description="in progress" />
            <StatCard label="Pending Approval" value={pending} description="awaiting review" />
            <StatCard label="Rejected" value={rejected} description="need rework" pillColor="bg-red-50 text-red-700" />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6">
            {/* Platform breakdown */}
            <div className="rounded-2xl border border-[#d8ded2] bg-white p-6">
              <h3 className="mb-4 font-semibold text-[#1f2f2b]">Posts by Platform</h3>
              {Object.keys(byPlatform).length === 0 ? (
                <p className="text-sm text-[#5f6c66]">No platform data yet.</p>
              ) : (
                <div className="space-y-3">
                  {Object.entries(byPlatform)
                    .sort(([, a], [, b]) => b - a)
                    .map(([platform, count]) => (
                      <div key={platform}>
                        <div className="mb-1 flex items-center justify-between text-sm">
                          <span className="capitalize text-[#1f2f2b]">{platform.replace('_', ' ')}</span>
                          <span className="font-medium text-[#1f2f2b]">{count}</span>
                        </div>
                        <div className="h-2 rounded-full bg-[#f1f4ec]">
                          <div
                            className="h-2 rounded-full bg-[#1f3a34]"
                            style={{ width: `${(count / total) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Client breakdown */}
            <div className="rounded-2xl border border-[#d8ded2] bg-white p-6">
              <h3 className="mb-4 font-semibold text-[#1f2f2b]">Posts by Client</h3>
              {Object.keys(byClient).length === 0 ? (
                <p className="text-sm text-[#5f6c66]">No client data yet.</p>
              ) : (
                <div className="space-y-3">
                  {Object.values(byClient)
                    .sort((a, b) => b.count - a.count)
                    .map(({ name, count }) => (
                      <div key={name}>
                        <div className="mb-1 flex items-center justify-between text-sm">
                          <span className="text-[#1f2f2b]">{name}</span>
                          <span className="font-medium text-[#1f2f2b]">{count}</span>
                        </div>
                        <div className="h-2 rounded-full bg-[#f1f4ec]">
                          <div
                            className="h-2 rounded-full bg-[#b7ee9b]"
                            style={{ width: `${(count / total) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>

          {/* Status breakdown */}
          <div className="mt-6 rounded-2xl border border-[#d8ded2] bg-white p-6">
            <div className="flex items-center gap-2 mb-4">
              <BarChart2 className="h-4 w-4 text-[#5f6c66]" />
              <h3 className="font-semibold text-[#1f2f2b]">Post Status Distribution</h3>
            </div>
            <div className="flex gap-3 flex-wrap">
              {[
                { label: 'Idea', status: 'idea' },
                { label: 'Draft', status: 'draft' },
                { label: 'Designed', status: 'designed' },
                { label: 'In Review', status: 'internal_review' },
                { label: 'Waiting', status: 'waiting_approval' },
                { label: 'Approved', status: 'approved' },
                { label: 'Scheduled', status: 'scheduled' },
                { label: 'Posted', status: 'posted' },
                { label: 'Rejected', status: 'rejected' },
              ].map(({ label, status }) => {
                const count = posts.filter((p) => p.status === status).length
                return (
                  <div key={status} className="rounded-xl border border-[#d8ded2] px-4 py-3 text-center min-w-[90px]">
                    <p className="text-2xl font-semibold text-[#1f2f2b]">{count}</p>
                    <p className="text-xs text-[#5f6c66]">{label}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
