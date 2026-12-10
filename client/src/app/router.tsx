import { createBrowserRouter } from 'react-router-dom'
import { publicRoutes } from '../routes/public.routes'
import { dashboardRoutes } from '../routes/dashboard.routes'
import { adminRoutes } from '../routes/admin.routes'
import { NotFoundPage } from '../pages/NotFoundPage'

export const router = createBrowserRouter([publicRoutes, dashboardRoutes, adminRoutes, { path: '*', element: <NotFoundPage /> }])
