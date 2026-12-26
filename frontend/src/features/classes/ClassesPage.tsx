import { useMemo, useState } from "react"
import { PageHeader } from "@/components/common/PageHeader"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { formatDate } from "@/lib/format"
import { GENRES, LEVELS } from "@/types/domain"
import type { ClassFilters } from "@/types/domain"
import { ClassCard } from "./ClassCard"
import { useClasses } from "./hooks"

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
        <select
          className="h-9 rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          value={filters.date}
          onChange={(e) => set({ date: e.target.value })}
        >
          <option value="">Any day this week</option>
          {days.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
        <select
          className="h-9 rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          value={filters.genre}
          onChange={(e) => set({ genre: e.target.value as ClassFilters["genre"] })}
        >
          <option value="">All genres</option>
          {GENRES.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
        <select
          className="h-9 rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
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