import { useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useCart } from "@/features/cart/cart-context"
import { formatDate, formatPeso, formatTime } from "@/lib/format"
import { slotLabel } from "@/lib/slots"
import type { ClassSession } from "@/types/domain"

export function ClassCard({ session }: { session: ClassSession }) {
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