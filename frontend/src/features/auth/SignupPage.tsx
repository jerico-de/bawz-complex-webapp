import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Link, Navigate, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { FormField } from "@/components/common/FormField"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { roleHome, useAuth } from "./auth-context"
import { signupSchema } from "./schemas"
import type { SignupValues } from "./schemas"

export function SignupPage() {
  const { user, signUp } = useAuth()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { acceptTerms: false },
  })

  if (user) return <Navigate to={roleHome[user.role]} replace />

  const onSubmit = handleSubmit(async (values) => {
    try {
      await signUp(values)
      toast.success("Welcome to Bawz Complex!")
      navigate("/account", { replace: true })
    } catch (e) {
      const message = e instanceof Error ? e.message : "Something went wrong. Please try again."
      setError(message.includes("already exists") ? "email" : "root", { message })
    }
  })

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <Card>
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>Book classes, track payments and earn rewards.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} noValidate className="space-y-4">
            <FormField label="Full name" htmlFor="fullName" error={errors.fullName?.message}>
              <Input id="fullName" autoComplete="name" aria-invalid={!!errors.fullName} {...register("fullName")} />
            </FormField>
            <FormField label="Email" htmlFor="email" error={errors.email?.message}>
              <Input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
            </FormField>
            <FormField label="Birthdate" htmlFor="birthdate" error={errors.birthdate?.message}>
              <Input
                id="birthdate"
                type="date"
                max={new Date().toISOString().slice(0, 10)}
                autoComplete="bday"
                aria-invalid={!!errors.birthdate}
                {...register("birthdate")}
              />
            </FormField>
            <FormField label="Password" htmlFor="password" error={errors.password?.message} hint="At least 8 characters.">
              <Input
                id="password"
                type="password"
                autoComplete="new-password"
                aria-invalid={!!errors.password}
                {...register("password")}
              />
            </FormField>
            <FormField label="Confirm password" htmlFor="confirmPassword" error={errors.confirmPassword?.message}>
              <Input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                aria-invalid={!!errors.confirmPassword}
                {...register("confirmPassword")}
              />
            </FormField>

            <div className="space-y-1.5">
              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" className="mt-0.5 size-4 accent-brand" {...register("acceptTerms")} />
                <span>I agree to the Privacy Policy and the Terms and Conditions.</span>
              </label>
              {errors.acceptTerms && (
                <p role="alert" className="text-xs text-destructive">
                  {errors.acceptTerms.message}
                </p>
              )}
            </div>

            {errors.root && (
              <p role="alert" className="text-sm text-destructive">
                {errors.root.message}
              </p>
            )}

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Creating account…" : "Create account"}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="text-foreground underline underline-offset-4">
              Log in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}