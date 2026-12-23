import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { api } from "@/api"
import { FormField } from "@/components/common/FormField"
import { PageHeader } from "@/components/common/PageHeader"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/features/auth/auth-context"
import { useCart } from "@/features/cart/cart-context"
import { formatDate, formatPeso, formatTime } from "@/lib/format"
import { checkoutSchema } from "./schemas"
import type { CheckoutValues } from "./schemas"

const methodClass =
  "flex cursor-pointer flex-col gap-0.5 rounded-lg border p-3 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand/10"

export function CheckoutPage() {
  const { items, total, clear } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: user?.name ?? "",
      email: user?.email ?? "",
      mobile: "",
      paymentMethod: "gcash",
      acceptTerms: false,
    },
  })

  const checkout = useMutation({
    mutationFn: (v: CheckoutValues) =>
      api.createCheckout({
        guest: { fullName: v.fullName, email: v.email, mobile: v.mobile },
        sessionIds: items.map((i) => i.sessionId),
        paymentMethod: v.paymentMethod,
        hasProof: Boolean(v.proof),
      }),
    onSuccess: ({ bookings }) => {
      toast.success(bookings.length > 1 ? `${bookings.length} bookings created` : "Booking created")
      navigate(`/track?${bookings.map((b) => `ref=${b.ref}`).join("&")}`)
      clear()
    },
    onError: (e) => setError("root", { message: e.message }),
  })

  const onSubmit = handleSubmit((values) => checkout.mutate(values))

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">Add a class to check out.</p>
        <Button render={<Link to="/classes" />} nativeButton={false} className="mt-6">
          Browse classes
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <PageHeader title="Checkout" description="No account needed. Your spot is held for 30 minutes after you place the booking." />

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <form onSubmit={onSubmit} noValidate className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your details</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <FormField label="Full name" htmlFor="fullName" error={errors.fullName?.message} className="sm:col-span-2">
                <Input id="fullName" autoComplete="name" aria-invalid={!!errors.fullName} {...register("fullName")} />
              </FormField>
              <FormField label="Email" htmlFor="email" error={errors.email?.message}>
                <Input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
              </FormField>
              <FormField label="Mobile number" htmlFor="mobile" error={errors.mobile?.message}>
                <Input id="mobile" type="tel" autoComplete="tel" placeholder="0917 123 4567" aria-invalid={!!errors.mobile} {...register("mobile")} />
              </FormField>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className={methodClass}>
                  <input type="radio" value="gcash" className="sr-only" {...register("paymentMethod")} />
                  <span className="font-medium">GCash</span>
                  <span className="text-muted-foreground">Manual transfer</span>
                </label>
                <label className={methodClass}>
                  <input type="radio" value="bank" className="sr-only" {...register("paymentMethod")} />
                  <span className="font-medium">Bank transfer</span>
                  <span className="text-muted-foreground">Manual transfer</span>
                </label>
              </div>
              <p className="text-xs text-muted-foreground">
                Payment details come from the studio (placeholder for now). Guests can't use credits or pay cash.
              </p>
              <FormField
                label="Proof of payment (optional)"
                htmlFor="proof"
                error={errors.proof?.message}
                hint="Image or PDF, up to 5 MB. No proof yet? Place the booking and upload it later from the tracking page."
              >
                <Input
                  id="proof"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => setValue("proof", e.target.files?.[0], { shouldValidate: true })}
                />
              </FormField>
            </CardContent>
          </Card>

          <div className="space-y-1.5">
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" className="mt-0.5 size-4 accent-brand" {...register("acceptTerms")} />
              <span>I agree to the Terms and Conditions.</span>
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

          <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={checkout.isPending}>
            {checkout.isPending ? "Placing booking…" : `Place booking · ${formatPeso(total)}`}
          </Button>
        </form>

        <Card className="h-fit lg:sticky lg:top-24">
          <CardHeader>
            <CardTitle>Order summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {items.map((i) => (
              <div key={i.sessionId} className="flex justify-between gap-3 text-sm">
                <div>
                  <p className="font-medium">{i.name}</p>
                  <p className="text-muted-foreground">
                    {formatDate(i.date)} · {formatTime(i.startTime)}
                  </p>
                </div>
                <span>{formatPeso(i.price)}</span>
              </div>
            ))}
            <div className="flex justify-between border-t pt-3 font-semibold">
              <span>Total</span>
              <span>{formatPeso(total)}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}