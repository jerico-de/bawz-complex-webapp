import { useMemo, useState } from "react"
import { PageHeader } from "@/components/common/PageHeader"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { GENRES } from "@/types/domain"
import type { Genre } from "@/types/domain"
import { InstructorCard } from "./InstructorCard"
import { useInstructors } from "./hooks"

const selectClass =
  "h-9 rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"

export function InstructorsPage() {
  const { data, isPending, isError, error, refetch } = useInstructors()
  const [search, setSearch] = useState("")
  const [genre, setGenre] = useState<Genre | "">("")

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return (data ?? []).filter(
      (i) =>
        (!genre || i.genres.includes(genre)) &&
        (!q || `${i.name} ${i.displayName}`.toLowerCase().includes(q)),
    )
  }, [data, search, genre])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title="Instructors" description="Meet the coaches behind our classes." />

      <div className="mb-6 flex flex-wrap gap-3">
        <Input className="w-full sm:w-64" placeholder="Search coaches" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search coaches" />
        <select className={selectClass} value={genre} onChange={(e) => setGenre(e.target.value as Genre | "")} aria-label="Filter by specialty">
          <option value="">All specialties</option>
          {GENRES.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
      </div>

      {isPending && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-56 rounded-xl" />
          ))}
        </div>
      )}

      {isError && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <p className="font-medium">Couldn't load instructors</p>
            <p className="text-sm text-muted-foreground">{error.message}</p>
            <Button variant="outline" onClick={() => refetch()}>
              Try again
            </Button>
          </CardContent>
        </Card>
      )}

      {data && filtered.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">No coaches match your search.</CardContent>
        </Card>
      )}

      {filtered.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((i) => (
            <InstructorCard key={i.id} instructor={i} />
          ))}
        </div>
      )}
    </div>
  )
}