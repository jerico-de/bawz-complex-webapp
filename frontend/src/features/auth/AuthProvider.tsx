import { useMemo, useState } from "react"
import type { ReactNode } from "react"
import { AuthContext } from "./auth-context"
import type { Role, User } from "./auth-context"

const KEY = "bawz.auth"

const DEMO_USERS: Record<Role, User> = {
  customer: { id: "u-1", name: "Jerico Crisostomo", email: "jerico@example.com", role: "customer" },
  instructor: { id: "u-2", name: "Ira Reyes", email: "ira@bawz.example", role: "instructor" },
  admin: { id: "u-3", name: "Kyle Sepe", email: "kyle@bawz.example", role: "admin" },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem(KEY)
      return raw ? (JSON.parse(raw) as User) : null
    } catch {
      return null
    }
  })

  const value = useMemo(
    () => ({
      user,
      signInAs: (role: Role) => {
        const next = DEMO_USERS[role]
        localStorage.setItem(KEY, JSON.stringify(next))
        setUser(next)
      },
      signOut: () => {
        localStorage.removeItem(KEY)
        setUser(null)
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}