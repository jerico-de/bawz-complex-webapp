import { useQueries } from "@tanstack/react-query"
import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import { api } from "@/api"
import { PageHeader } from "@/components/common/PageHeader"
import { StatusBadge } from "@/components/common/StatusBadge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { formatDate, formatPeso, formatTime } from "@/lib/format"
import { bookingKeys } from "./hooks"

export function TrackPage() {
  const [params, setParams] = useSearchParams()
  const refs = params.getAll("ref")
  const [input, setInput] = useState("")

  const results = useQueries({
    queries: refs.map((ref) => ({
      queryKey: bookingKeys.detail(ref),
      queryFn: () => api.trackBooking(ref),
      retry: false, // "not found" is a real answer, not a glitch
    })),
  })

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <PageHeader title="Track booking" description="Enter the booking reference from your confirmation." />

      <form
        className="mb-6 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (input.trim()) setParams({ ref: input.trim().toUpperCase() })
        }}
      >
        <Input placeholder="e.g. BWZ-4F2K9A" value={input} onChange={(e) => setInput(e.target.value)} aria-label="Booking reference" />
        <Button type="submit">Find booking</Button>
      </form>

      <div className="space-y-4">
        {refs.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Place a booking at checkout and its reference will show up here.
          </p>
        )}

        {results.map((r, i) => {
          if (r.isPending) return <Skeleton key={refs[i]} className="h-40 rounded-xl" />
          if (r.isError)
            return (
              <Card key={refs[i]}>
                <CardContent className="py-8 text-center text-sm">
                  <p className="font-medium">{refs[i]}</p>
                  <p className="mt-1 text-muted-foreground">{r.error.message}</p>
                </CardContent>
              </Card>
            )

          const b = r.data
          return (
            <Card key={b.ref}>
              <CardContent className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-sm text-muted-foreground">{b.ref}</p>
                    <h2 className="text-lg font-semibold">{b.className}</h2>
                  </div>
                  <StatusBadge status={b.status} />
                </div>
                <p className="text-sm text-muted-foreground">
                  {formatDate(b.date)} · {formatTime(b.startTime)} · {b.room} · {b.instructorName}
                </p>
                <p className="text-sm">
                  Total: <span className="font-medium">{formatPeso(b.price)}</span>
                </p>

                {b.status === "pending_payment" && (
                  <p className="rounded-lg bg-warning/10 p-3 text-sm text-warning">
                    Your spot is held until{" "}
                    {new Date(b.holdExpiresAt).toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" })}. Pay and
                    upload your proof before then.
                  </p>
                )}
                {b.status === "payment_submitted" && (
                  <p className="rounded-lg bg-info/10 p-3 text-sm text-info">
                    We received your proof and will verify it soon.
                  </p>
                )}
                {b.status === "confirmed" ? (
                  <p className="text-sm">Show your QR code at check-in.</p>
                ) : (
                  <p className="text-xs text-muted-foreground">Your QR code appears here once the booking is confirmed.</p>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}