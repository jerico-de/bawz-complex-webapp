import { useMemo, useState } from "react"
import type { ReactNode } from "react"
import { AuthContext } from "./auth-context"
import type { Role, User } from "./auth-context"

const KEY = "bawz.auth"
const wait = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms))

const DEMO_USERS: Record<Role, User> = {
  customer: { id: "u-1", name: "Jerico Santos", email: "jerico@example.com", role: "customer" },
  instructor: { id: "u-2", name: "Ira Reyes", email: "ira@bawz.example", role: "instructor" },
  admin: { id: "u-3", name: "Lia Bautista", email: "lia@bawz.example", role: "admin" },
}

// MOCK ONLY. Replaced by Supabase Auth. Email prefix picks the role so you can test all three.
function roleFromEmail(email: string): Role {
  if (email.startsWith("admin@")) return "admin"
  if (email.startsWith("instructor@")) return "instructor"
  return "customer"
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

  const value = useMemo(() => {
    const persist = (next: User) => {
      localStorage.setItem(KEY, JSON.stringify(next))
      setUser(next)
      return next
    }
    return {
      user,
      signIn: async (email: string, password: string) => {
        await wait()
        if (email.toLowerCase() === "fail@example.com" || password === "wrongpassword") {
          throw new Error("Invalid email or password.")
        }
        const role = roleFromEmail(email.toLowerCase())
        return persist({
          id: `u-${email}`,
          name: role === "customer" ? email.split("@")[0] : DEMO_USERS[role].name,
          email,
          role,
        })
      },
      signUp: async (input: { fullName: string; email: string; birthdate: string; password: string }) => {
        await wait()
        if (input.email.toLowerCase() === "taken@example.com") {
          throw new Error("An account with this email already exists.")
        }
        return persist({ id: `u-${input.email}`, name: input.fullName, email: input.email, role: "customer" })
      },
      signInAs: (role: Role) => {
        persist(DEMO_USERS[role])
      },
      signOut: () => {
        localStorage.removeItem(KEY)
        setUser(null)
      },
    }
  }, [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}