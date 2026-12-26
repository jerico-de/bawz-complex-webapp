import { Link, useNavigate, useParams } from "react-router-dom"
import { PersonAvatar } from "@/components/common/PersonAvatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { ClassGrid } from "@/features/classes/ClassGrid"
import { useInstructor } from "./hooks"

export function InstructorProfilePage() {
  const { id = "" } = useParams()
  const navigate = useNavigate()
  const { data: coach, isPending, isError, error } = useInstructor(id)

  const nav = (
    <div className="mb-6 flex flex-wrap gap-2">
      {/* Back goes to wherever the visitor really came from */}
      <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
        ‹ Back
      </Button>
      <Button variant="ghost" size="sm" render={<Link to="/instructors" />} nativeButton={false}>
        View all instructors
      </Button>
    </div>
  )

  if (isPending) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        {nav}
        <Skeleton className="h-48 rounded-xl" />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        {nav}
        <Card>
          <CardContent className="py-12 text-center">
            <p className="font-medium">Coach not found</p>
            <p className="mt-1 text-sm text-muted-foreground">{error.message}</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const socials = Object.entries(coach.social).filter(([, handle]) => Boolean(handle))

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      {nav}

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <PersonAvatar name={coach.displayName} photoUrl={coach.photoUrl} size="lg" className="size-32 text-4xl" />
        <div className="space-y-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{coach.displayName}</h1>
            <p className="text-sm text-muted-foreground">{coach.name}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {coach.genres.map((g) => (
              <Badge key={g} variant="brand">
                {g}
              </Badge>
            ))}
          </div>
          {socials.length > 0 && (
            <p className="text-sm text-muted-foreground">
              {socials.map(([network, handle]) => `${handle} on ${network}`).join(" · ")}
            </p>
          )}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-[2fr_1fr]">
        <section>
          <h2 className="mb-2 text-lg font-semibold">About</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{coach.bio}</p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Achievements</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {coach.achievements.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 text-lg font-semibold">Upcoming classes</h2>
        <ClassGrid filters={{ instructorId: coach.id }} emptyMessage={`${coach.displayName} has no upcoming classes yet.`} />
      </section>
    </div>
  )
}