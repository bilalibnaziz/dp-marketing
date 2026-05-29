import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckSquare } from 'lucide-react'
import StatusBadge from '../../components/common/status-badge'
import EmptyState from '../../components/common/empty-state'
import { api } from '../../lib/api'
import { formatDateTime } from '../../lib/utils'
import type { Post, Approval } from '../../../../shared/types'

export default function ApprovalsPage() {
  const navigate = useNavigate()
  const [posts, setPosts] = useState<Post[]>([])
  const [selected, setSelected] = useState<Post | null>(null)
  const [approvals, setApprovals] = useState<Approval[]>([])
  const [comment, setComment] = useState('')
  const [reviewerName, setReviewerName] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () => api.posts.list({ status: 'waiting_approval' }).then(setPosts)
  useEffect(() => { load() }, [])

  const selectPost = async (post: Post) => {
    setSelected(post)
    const a = await api.approvals.list(post.id)
    setApprovals(a)
  }

  const submitApproval = async (status: Approval['status']) => {
    if (!selected || !reviewerName) return
    setSaving(true)
    await api.approvals.create({
      postId: selected.id, reviewerName, reviewerRole: 'internal',
      status, comment: comment || undefined,
    })
    setComment('')
    load()
    const updated = await api.posts.get(selected.id)
    if (updated) setSelected(updated)
    setApprovals(await api.approvals.list(selected.id))
    setSaving(false)
  }

  return (
    <div className="mx-auto max-w-6xl px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold tracking-tight text-[#1f2f2b]">Approvals</h1>
        <p className="mt-1 text-sm text-[#5f6c66]">{posts.length} posts waiting for review</p>
      </div>

      <div className="grid grid-cols-[1fr_420px] gap-6">
        {/* Post list */}
        <div>
          {posts.length === 0 ? (
            <EmptyState
              icon={CheckSquare}
              title="All clear"
              description="No posts are waiting for approval."
            />
          ) : (
            <div className="rounded-2xl border border-[#d8ded2] bg-white divide-y divide-[#d8ded2]">
              {posts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => selectPost(post)}
                  className={`cursor-pointer px-6 py-4 transition-colors hover:bg-[#f7f8f3] ${selected?.id === post.id ? 'bg-[#f1f4ec]' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-[#1f2f2b]">{post.title}</p>
                    <StatusBadge status={post.status} />
                  </div>
                  <p className="mt-0.5 text-xs text-[#5f6c66]">
                    {post.clientName} · {formatDateTime(post.createdAt)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Approval panel */}
        <div>
          {selected ? (
            <div className="rounded-2xl border border-[#d8ded2] bg-white p-6 space-y-5">
              <div>
                <h3 className="font-semibold text-[#1f2f2b]">{selected.title}</h3>
                <p className="mt-1 text-xs text-[#5f6c66]">{selected.clientName}</p>
                <StatusBadge status={selected.status} className="mt-2" />
              </div>

              <div>
                <p className="text-xs font-medium text-[#5f6c66] mb-1">Caption</p>
                <p className="rounded-xl bg-[#f7f8f3] p-3 text-sm text-[#1f2f2b] whitespace-pre-wrap">{selected.caption}</p>
                {selected.hashtags && (
                  <p className="mt-1 text-xs text-[#5f6c66]">{selected.hashtags}</p>
                )}
              </div>

              {/* History */}
              {approvals.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-[#5f6c66] mb-2">Approval History</p>
                  <div className="space-y-2">
                    {approvals.map((a) => (
                      <div key={a.id} className="rounded-xl border border-[#d8ded2] px-3 py-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-[#1f2f2b]">{a.reviewerName}</span>
                          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${a.status === 'approved' ? 'bg-[#e7f7dc] text-[#3f9b56]' : a.status === 'rejected' ? 'bg-red-50 text-red-700' : 'bg-yellow-50 text-yellow-700'}`}>
                            {a.status.replace('_', ' ')}
                          </span>
                        </div>
                        {a.comment && <p className="mt-1 text-xs text-[#5f6c66]">{a.comment}</p>}
                        <p className="mt-1 text-xs text-[#5f6c66]">{formatDateTime(a.createdAt)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Submit approval */}
              <div className="space-y-3 border-t border-[#d8ded2] pt-4">
                <p className="text-xs font-medium text-[#1f2f2b]">Submit Review</p>
                <input
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Your name *"
                  className="w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none focus:ring-1 focus:ring-[#1f3a34]"
                />
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Comment (optional)…"
                  rows={2}
                  className="w-full rounded-xl border border-[#d8ded2] bg-[#f7f8f3] px-3 py-2 text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none focus:ring-1 focus:ring-[#1f3a34] resize-none"
                />
                <div className="flex gap-2">
                  <button
                    disabled={saving || !reviewerName}
                    onClick={() => submitApproval('approved')}
                    className="flex-1 rounded-full bg-[#3f9b56] px-4 py-2 text-sm font-medium text-white hover:bg-[#2d7a40] disabled:opacity-50"
                  >
                    Approve
                  </button>
                  <button
                    disabled={saving || !reviewerName}
                    onClick={() => submitApproval('revision_needed')}
                    className="flex-1 rounded-full border border-[#d8ded2] bg-white px-4 py-2 text-sm font-medium text-[#e0a738] hover:bg-yellow-50 disabled:opacity-50"
                  >
                    Revision
                  </button>
                  <button
                    disabled={saving || !reviewerName}
                    onClick={() => submitApproval('rejected')}
                    className="flex-1 rounded-full border border-[#d8ded2] bg-white px-4 py-2 text-sm font-medium text-[#d94b4b] hover:bg-red-50 disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>
                <button
                  onClick={() => navigate(`/posts/${selected.id}/edit`)}
                  className="w-full text-center text-xs text-[#5f6c66] hover:text-[#1f2f2b]"
                >
                  Edit post →
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#d8ded2] bg-white p-10 text-center">
              <p className="text-sm text-[#5f6c66]">Select a post to review</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
