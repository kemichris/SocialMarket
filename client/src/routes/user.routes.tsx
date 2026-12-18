import { DashboardLayout } from '../pages/layouts/DashboardLayout'
import { WorkspacePage } from '../pages/WorkspacePage'

export const userRoutes = [{ element: <DashboardLayout />, children: [
  { path: '/dashboard', element: <WorkspacePage /> },
  { path: '/app/*', element: <WorkspacePage /> },
]}]
