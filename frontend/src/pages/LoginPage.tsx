import { Navigate, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { roleHome, useAuth } from "@/features/auth/auth-context"
import type { Role } from "@/features/auth/auth-context"

export function LoginPage() {
  const { user, signInAs } = useAuth()
  const navigate = useNavigate()

  if (user) return <Navigate to={roleHome[user.role]} replace />

  const go = (role: Role) => {
    signInAs(role)
    navigate(roleHome[role])
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <Card>
        <CardHeader>
          <CardTitle>Log in</CardTitle>
          <CardDescription>
            Development shortcut. Real login (email, Google) comes with Supabase Auth.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Button onClick={() => go("customer")}>Continue as customer</Button>
          <Button variant="outline" onClick={() => go("instructor")}>
            Continue as instructor
          </Button>
          <Button variant="outline" onClick={() => go("admin")}>
            Continue as admin
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}