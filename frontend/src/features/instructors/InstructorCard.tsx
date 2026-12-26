import { Link } from "react-router-dom"
import { PersonAvatar } from "@/components/common/PersonAvatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { Instructor } from "@/types/domain"

export function InstructorCard({ instructor }: { instructor: Instructor }) {
  return (
    <Link
      to={`/instructors/${instructor.id}`}
      className="group block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Card className="h-full transition-colors group-hover:border-ring/50">
        <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
          <PersonAvatar name={instructor.displayName} photoUrl={instructor.photoUrl} size="lg" />
          <div>
            <h3 className="font-semibold">{instructor.displayName}</h3>
            <p className="text-xs text-muted-foreground">{instructor.name}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-1.5">
            {instructor.genres.map((g) => (
              <Badge key={g} variant="outline">
                {g}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}