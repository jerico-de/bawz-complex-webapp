import { createContext, useContext } from "react"

export type Role = "customer" | "instructor" | "admin"
export type User = { id: string; name: string; email: string; role: Role }

export type AuthContextValue = {
  user: User | null
  signInAs: (role: Role) => void // DEV ONLY. Replaced by Supabase Auth later.
  signOut: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>")
  return ctx
}

export const roleHome: Record<Role, string> = {
  customer: "/account",
  instructor: "/instructor",
  admin: "/admin",
}