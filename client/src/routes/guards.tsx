import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const location = useLocation()
  return localStorage.getItem('NumlyVirtual-role') ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />
}

export function AdminRoute({ children }: { children: ReactNode }) {
  return localStorage.getItem('NumlyVirtual-role') === 'admin' ? children : <Navigate to="/login" replace />
}
