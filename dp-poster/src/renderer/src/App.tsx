import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './components/layout/app-shell'
import DashboardPage from './features/dashboard/dashboard-page'
import ClientsPage from './features/clients/clients-page'
import ClientDetailPage from './features/clients/client-detail-page'
import PostsPage from './features/posts/posts-page'
import PostComposer from './features/posts/post-composer'
import CalendarPage from './features/calendar/calendar-page'
import MediaPage from './features/media/media-library-page'
import ApprovalsPage from './features/approvals/approvals-page'
import ReportsPage from './features/reports/reports-page'
import SettingsPage from './features/settings/settings-page'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<AppShell />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="clients" element={<ClientsPage />} />
          <Route path="clients/:id" element={<ClientDetailPage />} />
          <Route path="posts" element={<PostsPage />} />
          <Route path="posts/new" element={<PostComposer />} />
          <Route path="posts/:id/edit" element={<PostComposer />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="media" element={<MediaPage />} />
          <Route path="approvals" element={<ApprovalsPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
