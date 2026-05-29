import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Calendar, FileText, Users, ImageIcon,
  CheckSquare, BarChart2, Settings, Sparkles,
} from 'lucide-react'
import { cn } from '../../lib/utils'

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/calendar', label: 'Calendar', icon: Calendar },
  { to: '/posts', label: 'Posts', icon: FileText },
  { to: '/clients', label: 'Clients', icon: Users },
  { to: '/media', label: 'Media Library', icon: ImageIcon },
  { to: '/approvals', label: 'Approvals', icon: CheckSquare },
  { to: '/reports', label: 'Reports', icon: BarChart2 },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function AppSidebar() {
  return (
    <aside className="flex h-full w-56 flex-col border-r border-[#d8ded2] bg-white">
      {/* Logo */}
      <div className="flex items-center gap-2.5 border-b border-[#d8ded2] px-5 py-4">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1f3a34]">
          <Sparkles className="h-4 w-4 text-[#b7ee9b]" />
        </div>
        <span className="text-sm font-semibold text-[#1f2f2b]">DP Poster</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-0.5">
          {NAV.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors',
                    isActive
                      ? 'bg-[#f1f4ec] font-medium text-[#1f2f2b]'
                      : 'text-[#5f6c66] hover:bg-[#f7f8f3] hover:text-[#1f2f2b]',
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-[#d8ded2] px-5 py-3">
        <p className="text-xs text-[#5f6c66]">Designer Panda</p>
        <p className="text-xs text-[#5f6c66]">v1.0.0</p>
      </div>
    </aside>
  )
}
