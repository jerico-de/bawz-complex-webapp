import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { ClassFilters } from "@/types/domain"
import { ClassCard } from "./ClassCard"
import { useClasses } from "./hooks"

type Props = { filters?: ClassFilters; limit?: number; emptyMessage?: string }

// A self-contained list with loading, error and empty states. Used by Home and instructor profiles.
export function ClassGrid({ filters = {}, limit, emptyMessage = "No classes scheduled right now." }: Props) {
  const { data, isPending, isError, error, refetch } = useClasses(filters)

  if (isPending) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: limit ?? 3 }).map((_, i) => (
          <Skeleton key={i} className="h-44 rounded-xl" />
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
          <p className="font-medium">Couldn't load classes</p>
          <p className="text-sm text-muted-foreground">{error.message}</p>
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </CardContent>
      </Card>
    )
  }

  const list = limit ? data.slice(0, limit) : data
  if (list.length === 0) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-sm text-muted-foreground">{emptyMessage}</CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <ClassCard key={s.id} session={s} />
      ))}
    </div>
  )
}