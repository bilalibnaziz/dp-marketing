import { Outlet } from 'react-router-dom'
import AppSidebar from './app-sidebar'
import Topbar from './topbar'

export default function AppShell() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#f7f8f3]">
      <AppSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
