import { useNavigate } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import { useState } from 'react'

export default function Topbar() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  return (
    <header className="flex h-12 items-center justify-between border-b border-[#d8ded2] bg-white px-6">
      <div className="flex items-center gap-2 rounded-lg border border-[#d8ded2] bg-[#f7f8f3] px-3 py-1.5 w-64">
        <Search className="h-3.5 w-3.5 text-[#5f6c66]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search posts, clients…"
          className="bg-transparent text-sm text-[#1f2f2b] placeholder:text-[#5f6c66] focus:outline-none w-full"
        />
      </div>

      <button
        onClick={() => navigate('/posts/new')}
        className="btn-primary flex items-center gap-1.5 py-1.5 text-xs"
      >
        <Plus className="h-3.5 w-3.5" />
        New Post
      </button>
    </header>
  )
}
