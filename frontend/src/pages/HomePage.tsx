import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export function HomePage() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-24 text-center">
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
        Your dance space.
      </h1>

      <p className="max-w-xl text-muted-foreground">
        Classes, workshops and pop-ups with the instructors you love. Book your spot in a few taps.
      </p>

      <div className="flex gap-3">
        <Button render={<Link to="/classes" />}>
          Explore classes
        </Button>

        <Button
          variant="outline"
          render={<Link to="/instructors" />}
        >
          Instructors
        </Button>
      </div>
    </section>
  )
}