import { createContext, useContext } from "react"

export type Role = "customer" | "instructor" | "admin"
export type User = { id: string; name: string; email: string; role: Role }
export type SignUpInput = { fullName: string; email: string; birthdate: string; password: string }

export type AuthContextValue = {
  user: User | null
  signIn: (email: string, password: string) => Promise<User>
  signUp: (input: SignUpInput) => Promise<User>
  signInAs: (role: Role) => void // DEV ONLY shortcut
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