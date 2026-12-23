import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { FormField } from "@/components/common/FormField"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { roleHome, useAuth } from "./auth-context"
import { loginSchema } from "./schemas"
import type { LoginValues } from "./schemas"

export function LoginPage() {
  const { user, signIn, signInAs } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) })

  if (user) return <Navigate to={roleHome[user.role]} replace />

  const onSubmit = handleSubmit(async (values) => {
    try {
      const u = await signIn(values.email, values.password)
      navigate(from ?? roleHome[u.role], { replace: true })
    } catch (e) {
      setError("root", { message: e instanceof Error ? e.message : "Something went wrong. Please try again." })
    }
  })

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <Card>
        <CardHeader>
          <CardTitle>Log in</CardTitle>
          <CardDescription>Welcome back. Log in to manage your bookings.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={onSubmit} noValidate className="space-y-4">
            <FormField label="Email" htmlFor="email" error={errors.email?.message}>
              <Input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
            </FormField>
            <FormField label="Password" htmlFor="password" error={errors.password?.message}>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                aria-invalid={!!errors.password}
                {...register("password")}
              />
            </FormField>

            {errors.root && (
              <p role="alert" className="text-sm text-destructive">
                {errors.root.message}
              </p>
            )}

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Logging in…" : "Log in"}
            </Button>
          </form>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
          </div>

          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => toast.info("Google sign-in will be connected with Supabase Auth.")}
          >
            Continue with Google
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            New here?{" "}
            <Link to="/signup" className="text-foreground underline underline-offset-4">
              Create an account
            </Link>
          </p>

          {import.meta.env.DEV && (
            <div className="rounded-lg border border-dashed p-3">
              <p className="mb-2 text-xs text-muted-foreground">Dev shortcuts (hidden in production)</p>
              <div className="flex flex-wrap gap-2">
                {(["customer", "instructor", "admin"] as const).map((role) => (
                  <Button
                    key={role}
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      signInAs(role)
                      navigate(roleHome[role])
                    }}
                  >
                    {role}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}