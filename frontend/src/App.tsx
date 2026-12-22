import { Logo } from "@/components/brand/Logo"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function App() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <Logo className="text-2xl" />
      <h1 className="text-4xl font-bold tracking-tight">Your dance space.</h1>

      <div className="flex flex-wrap gap-3">
        <Button>Book a class</Button>
        <Button variant="brand">Add to cart</Button>
        <Button variant="outline">Instructors</Button>
        <Button variant="ghost">Cancel</Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <Badge variant="success">Confirmed</Badge>
        <Badge variant="warning">Pending payment</Badge>
        <Badge variant="destructive">Cancelled</Badge>
        <Badge variant="info">Waitlisted</Badge>
        <Badge variant="brand">Gold</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Hip-hop foundations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">Tue, 7:00 PM · Studio A</p>
          <Input placeholder="Search classes" />
        </CardContent>
      </Card>
    </main>
  )
}