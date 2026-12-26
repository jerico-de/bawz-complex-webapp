import { Link } from "react-router-dom"
import { Section } from "@/components/common/Section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { ClassGrid } from "@/features/classes/ClassGrid"
import { InstructorCard } from "@/features/instructors/InstructorCard"
import { useInstructors } from "@/features/instructors/hooks"
import { faqs, membershipPlans, studios } from "./content"

function Hero() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-20 text-center sm:py-28">
      <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">Your dance space.</h1>
      <p className="max-w-xl text-muted-foreground">
        Bawz Complex is a dance studio in Quezon City for hip-hop, K-pop, heels and street styles. Drop in to a class,
        train with working choreographers and perform what you learn.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button size="lg" render={<Link to="/classes" />} nativeButton={false}>
          Book a class
        </Button>
        <Button size="lg" variant="outline" render={<Link to="/instructors" />} nativeButton={false}>
          Instructors
        </Button>
      </div>
      <p className="flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
        Don't know where to start?
        <Button size="sm" variant="outline" render={<Link to="/getting-started" />} nativeButton={false}>
          Getting started
        </Button>
      </p>
    </section>
  )
}

function Memberships() {
  return (
    <Section title="Memberships" description="Plans are being finalized. Prices and benefits will be announced.">
      <div className="grid gap-4 md:grid-cols-2">
        {membershipPlans.map((plan) => (
          <Card key={plan.id}>
            <CardHeader>
              <CardTitle className="text-xl">{plan.name} Membership</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg text-muted-foreground">
                {plan.price === null ? "Price to be announced" : `₱${plan.price.toLocaleString("en-PH")}`}
              </p>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {plan.benefits.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                <Button render={<Link to="/signup" />} nativeButton={false}>
                  Purchase
                </Button>
                <Button variant="outline" render={<Link to="/signup" />} nativeButton={false}>
                  Gift membership
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}

function FeaturedClasses() {
  return (
    <Section
      title="Featured classes"
      description="Book as a guest or with an account."
      action={{ label: "See all", to: "/classes" }}
      className="pt-0 sm:pt-0"
    >
      <ClassGrid limit={6} />
    </Section>
  )
}

function InstructorHighlights() {
  const { data, isPending } = useInstructors()
  return (
    <Section title="Instructor highlights" action={{ label: "All instructors", to: "/instructors" }} className="pt-0 sm:pt-0">
      {isPending ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-56 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(data ?? []).slice(0, 4).map((i) => (
            <InstructorCard key={i.id} instructor={i} />
          ))}
        </div>
      )}
    </Section>
  )
}

function Studios() {
  return (
    <Section title="Studio" description="Three rooms for classes, practice, shoots and events." className="pt-0 sm:pt-0">
      <div className="grid gap-4 md:grid-cols-3">
        {studios.map((s) => (
          <Card key={s.id}>
            <CardContent className="space-y-2 p-5">
              <div className="grid aspect-video place-items-center rounded-lg bg-muted text-xs text-muted-foreground">
                Photo placeholder
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{s.name}</h3>
                <Badge variant="outline">{s.tag}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{s.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5">
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Need a space to practice, shoot or teach?</span>
          <br />
          Tell us what you have in mind and we'll get back to you.
        </p>
        <Button render={<Link to="/rental" />} nativeButton={false}>
          Rent a studio
        </Button>
      </div>
    </Section>
  )
}

function Faq() {
  return (
    <Section title="Frequently asked questions" className="pt-0 sm:pt-0">
      <div className="divide-y rounded-xl border bg-card">
        {faqs.map((f) => (
          <details key={f.q} className="group px-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="text-lg text-muted-foreground transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="pb-4 text-sm text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contact" title="Contact us" description="We'll get back to you as soon as we can." className="pt-0 sm:pt-0">
      <Card>
        <CardContent className="grid gap-6 p-6 sm:grid-cols-3">
          <div>
            <p className="text-xs text-muted-foreground">Address</p>
            <p className="text-sm">Address placeholder, Quezon City, Metro Manila</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Business hours</p>
            <p className="text-sm">Hours placeholder</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Contact</p>
            <p className="text-sm">Phone placeholder</p>
            <p className="text-sm">Email placeholder</p>
          </div>
        </CardContent>
      </Card>
    </Section>
  )
}

export function HomePage() {
  return (
    <>
      <Hero />
      <Memberships />
      <FeaturedClasses />
      <InstructorHighlights />
      <Studios />
      <Faq />
      <Contact />
    </>
  )
}