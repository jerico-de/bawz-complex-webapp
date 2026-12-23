import { useMemo, useState } from "react"
import { PageHeader } from "@/components/common/PageHeader"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { formatDate, formatPeso, formatTime } from "@/lib/format"
import { slotLabel } from "@/lib/slots"
import { GENRES, LEVELS } from "@/types/domain"
import type { ClassFilters, ClassSession } from "@/types/domain"
import { useClasses } from "./hooks"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { useCart } from "@/features/cart/cart-context"

const selectClass =
  "h-9 rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"

function ClassCard({ session }: { session: ClassSession }) {
  const slots = slotLabel(session.capacity, session.booked)
  const cart = useCart()
  const navigate = useNavigate()
  const inCart = cart.has(session.id)
  const full = session.booked >= session.capacity

  const item = {
    sessionId: session.id,
    name: session.name,
    date: session.date,
    startTime: session.startTime,
    instructorName: session.instructorName,
    room: session.room,
    price: session.price,
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-tight">{session.name}</h3>
          <Badge variant="outline">{session.level}</Badge>
        </div>
        <div className="space-y-0.5 text-sm text-muted-foreground">
          <p>
            {formatDate(session.date)} · {formatTime(session.startTime)}
          </p>
          <p>
            {session.instructorName} · {session.room}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-semibold">{formatPeso(session.price)}</span>
          <Badge variant={slots.tone}>{slots.text}</Badge>
        </div>
        <div className="flex gap-2">
          <Button
            variant={inCart ? "secondary" : "brand"}
            size="sm"
            className="flex-1"
            disabled={full}
            onClick={() => {
              if (inCart) {
                cart.remove(session.id)
              } else {
                cart.add(item)
                toast.success("Added to cart")
              }
            }}
          >
            {inCart ? "In cart · remove" : "Add to cart"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={full}
            onClick={() => {
              if (!inCart) cart.add(item)
              navigate("/checkout")
            }}
          >
            Book now
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function ClassesPage() {
  const [filters, setFilters] = useState<ClassFilters>({ search: "", genre: "", level: "", date: "" })
  const { data, isPending, isError, error, refetch, isFetching } = useClasses(filters)

  const days = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date()
        d.setDate(d.getDate() + i)
        const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
        return { value, label: formatDate(value) }
      }),
    [],
  )

  const set = (patch: Partial<ClassFilters>) => setFilters((f) => ({ ...f, ...patch }))
  const clear = () => setFilters({ search: "", genre: "", level: "", date: "" })

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title="Classes" description="Pick a class and add it to your cart." />

      <div className="mb-6 flex flex-wrap gap-3">
        <Input
          className="w-full sm:w-64"
          placeholder="Search classes or coaches"
          value={filters.search}
          onChange={(e) => set({ search: e.target.value })}
        />
        <select className={selectClass} value={filters.date} onChange={(e) => set({ date: e.target.value })}>
          <option value="">Any day this week</option>
          {days.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
        <select
          className={selectClass}
          value={filters.genre}
          onChange={(e) => set({ genre: e.target.value as ClassFilters["genre"] })}
        >
          <option value="">All genres</option>
          {GENRES.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
        <select
          className={selectClass}
          value={filters.level}
          onChange={(e) => set({ level: e.target.value as ClassFilters["level"] })}
        >
          <option value="">All levels</option>
          {LEVELS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>

      {isPending && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-44 rounded-xl" />
          ))}
        </div>
      )}

      {isError && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <p className="font-medium">Couldn't load classes</p>
            <p className="text-sm text-muted-foreground">{error.message}</p>
            <Button variant="outline" onClick={() => refetch()}>
              Try again
            </Button>
          </CardContent>
        </Card>
      )}

      {data && data.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <p className="font-medium">No classes match</p>
            <Button variant="outline" onClick={clear}>
              Clear filters
            </Button>
          </CardContent>
        </Card>
      )}

      {data && data.length > 0 && (
        <div className={`grid gap-4 transition-opacity sm:grid-cols-2 lg:grid-cols-3 ${isFetching ? "opacity-60" : ""}`}>
          {data.map((s) => (
            <ClassCard key={s.id} session={s} />
          ))}
        </div>
      )}
    </div>
  )
}