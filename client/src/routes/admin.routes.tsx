import type { RouteObject } from 'react-router-dom'
import { AdminLayout } from '../pages/layouts/AdminLayout'
import { WorkspacePage } from '../pages/WorkspacePage'
import { AdminRoute } from './guards'

const pages = [['', 'Overview'], ['customers', 'Customers'], ['orders', 'Orders'], ['rentals', 'Rentals'], ['providers', 'Providers'], ['providers/:id', 'Provider details'], ['supplier-offers', 'Supplier offers'], ['pricing', 'Pricing management'], ['routing', 'Supplier routing'], ['countries', 'Countries'], ['services', 'Services'], ['operators', 'Operators'], ['wallet-transactions', 'Wallet transactions'], ['payments', 'Payments'], ['refunds', 'Refunds'], ['reports', 'Reports'], ['activity-logs', 'Activity logs'], ['settings', 'Admin settings']]
export const adminRoutes: RouteObject = { path: '/admin', element: <AdminRoute><AdminLayout /></AdminRoute>, children: pages.map(([path,title]) => ({ path, element: <WorkspacePage title={title || 'Overview'} admin /> })) }
