import { Navigate, Outlet, useLocation } from "react-router-dom"
import { roleHome, useAuth } from "./auth-context"
import type { Role } from "./auth-context"

export function RequireRole({ roles }: { roles: Role[] }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  if (!roles.includes(user.role)) return <Navigate to={roleHome[user.role]} replace />
  return <Outlet />
}