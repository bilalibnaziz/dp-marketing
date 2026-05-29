import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import StatusBadge from '../../components/common/status-badge'
import { api } from '../../lib/api'
import { formatDate } from '../../lib/utils'
import type { Post } from '../../../../shared/types'

type ViewMode = 'month' | 'list'

export default function CalendarPage() {
  const navigate = useNavigate()
  const [posts, setPosts] = useState<Post[]>([])
  const [view, setView] = useState<ViewMode>('month')
  const [current, setCurrent] = useState(new Date())

  useEffect(() => { api.posts.list().then(setPosts) }, [])

  const year = current.getFullYear()
  const month = current.getMonth()

  const postsInMonth = posts.filter((p) => {
    const d = p.scheduledAt ? new Date(p.scheduledAt) : null
    return d && d.getFullYear() === year && d.getMonth() === month
  })

  const prevMonth = () => setCurrent(new Date(year, month - 1, 1))
  const nextMonth = () => setCurrent(new Date(year, month + 1, 1))

  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
  const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) =>
    i < firstDay ? null : i - firstDay + 1
  )

  const postsByDay: Record<number, Post[]> = {}
  for (const p of postsInMonth) {
    const d = new Date(p.scheduledAt!).getDate()
    if (!postsByDay[d]) postsByDay[d] = []
    postsByDay[d].push(p)
  }

  return (
    <div className="mx-auto max-w-6xl px-8 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#1f2f2b]">Calendar</h1>
          <p className="mt-1 text-sm text-[#5f6c66]">{postsInMonth.length} posts this month</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-xl border border-[#d8ded2] bg-white overflow-hidden">
            {(['month', 'list'] as ViewMode[]).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-4 py-2 text-sm font-medium capitalize transition-colors ${view === v ? 'bg-[#1f3a34] text-white' : 'text-[#5f6c66] hover:text-[#1f2f2b]'}`}
              >
                {v}
              </button>
            ))}
          </div>
          <button onClick={() => navigate('/posts/new')} className="btn-primary flex items-center gap-1.5">
            <Plus className="h-4 w-4" /> New Post
          </button>
        </div>
      </div>

      {/* Month nav */}
      <div className="mb-5 flex items-center gap-4">
        <button onClick={prevMonth} className="rounded-lg border border-[#d8ded2] bg-white p-2 hover:bg-[#f1f4ec]">
          <ChevronLeft className="h-4 w-4 text-[#5f6c66]" />
        </button>
        <h2 className="text-lg font-semibold text-[#1f2f2b]">{MONTHS[month]} {year}</h2>
        <button onClick={nextMonth} className="rounded-lg border border-[#d8ded2] bg-white p-2 hover:bg-[#f1f4ec]">
          <ChevronRight className="h-4 w-4 text-[#5f6c66]" />
        </button>
      </div>

      {view === 'month' && (
        <div className="rounded-2xl border border-[#d8ded2] bg-white overflow-hidden">
          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-[#d8ded2]">
            {DAYS.map((d) => (
              <div key={d} className="px-3 py-2 text-center text-xs font-medium text-[#5f6c66]">{d}</div>
            ))}
          </div>

          {/* Cells */}
          <div className="grid grid-cols-7">
            {cells.map((day, i) => {
              const isToday = day && new Date().getDate() === day && new Date().getMonth() === month && new Date().getFullYear() === year
              return (
                <div
                  key={i}
                  className={`min-h-[100px] border-b border-r border-[#d8ded2] p-2 ${!day ? 'bg-[#f7f8f3]' : ''}`}
                >
                  {day && (
                    <>
                      <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${isToday ? 'bg-[#1f3a34] text-white' : 'text-[#5f6c66]'}`}>
                        {day}
                      </span>
                      <div className="mt-1 space-y-0.5">
                        {(postsByDay[day] ?? []).slice(0, 3).map((p) => (
                          <div
                            key={p.id}
                            onClick={() => navigate(`/posts/${p.id}/edit`)}
                            className="cursor-pointer truncate rounded bg-[#e7f7dc] px-1.5 py-0.5 text-xs text-[#1f3a34] hover:bg-[#b7ee9b]"
                            title={p.title}
                          >
                            {p.title}
                          </div>
                        ))}
                        {(postsByDay[day]?.length ?? 0) > 3 && (
                          <p className="text-xs text-[#5f6c66]">+{(postsByDay[day]?.length ?? 0) - 3} more</p>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {view === 'list' && (
        <div>
          {postsInMonth.length === 0 ? (
            <div className="rounded-2xl border border-[#d8ded2] bg-white p-10 text-center">
              <p className="text-[#5f6c66]">No posts scheduled this month.</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#d8ded2] bg-white divide-y divide-[#d8ded2]">
              {postsInMonth
                .sort((a, b) => (a.scheduledAt ?? '').localeCompare(b.scheduledAt ?? ''))
                .map((post) => (
                  <div
                    key={post.id}
                    onClick={() => navigate(`/posts/${post.id}/edit`)}
                    className="flex cursor-pointer items-center justify-between px-6 py-4 hover:bg-[#f7f8f3]"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#1f2f2b]">{post.title}</p>
                      <p className="text-xs text-[#5f6c66]">{post.clientName} · {formatDate(post.scheduledAt)}</p>
                    </div>
                    <StatusBadge status={post.status} />
                  </div>
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
