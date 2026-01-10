import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../providers/AuthProvider'

export function RequireAuth() {
  const { state } = useAuth()
  const location = useLocation()

  if (state.status === 'loading') {
    return (
      <div className="min-h-dvh grid place-items-center bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
        <div className="text-sm text-slate-600 dark:text-slate-300">Loading…</div>
      </div>
    )
  }

  if (state.status === 'anonymous') {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

