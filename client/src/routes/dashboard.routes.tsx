import type { RouteObject } from 'react-router-dom'
import { DashboardLayout } from '../pages/layouts/DashboardLayout'
import { WorkspacePage } from '../pages/WorkspacePage'
import { ProtectedRoute } from './guards'

const pages = [['', 'Overview'], ['buy', 'Buy a number'], ['rentals', 'Rentals'], ['rentals/:id', 'Rental details'], ['inbox', 'Inbox'], ['orders', 'Orders'], ['wallet', 'Wallet'], ['transactions', 'Transactions'], ['api-keys', 'API keys'], ['settings', 'Settings'], ['support', 'Support']]
export const dashboardRoutes: RouteObject = { path: '/app', element: <ProtectedRoute><DashboardLayout /></ProtectedRoute>, children: pages.map(([path,title]) => ({ path, element: <WorkspacePage title={title || 'Overview'} /> })) }
