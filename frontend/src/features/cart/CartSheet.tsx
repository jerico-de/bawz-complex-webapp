import { Trash2 } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { formatDate, formatPeso, formatTime } from "@/lib/format"
import { useCart } from "./cart-context"

export function CartSheet() {
  const { items, total, open, setOpen, remove } = useCart()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Your cart</SheetTitle>
          <SheetDescription>
            {items.length === 0 ? "Nothing here yet." : `${items.length} class${items.length === 1 ? "" : "es"}`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 space-y-3 overflow-y-auto px-4">
          {items.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">Add a class to get started.</p>
          ) : (
            items.map((item) => (
              <div key={item.sessionId} className="flex items-start justify-between gap-3 rounded-lg border p-3">
                <div className="min-w-0 space-y-0.5 text-sm">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-muted-foreground">
                    {formatDate(item.date)} · {formatTime(item.startTime)}
                  </p>
                  <p className="text-muted-foreground">
                    {item.instructorName} · {item.room}
                  </p>
                  <p className="pt-1 font-medium">{formatPeso(item.price)}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => remove(item.sessionId)}
                >
                  <Trash2 />
                </Button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total</span>
              <span className="text-lg font-semibold">{formatPeso(total)}</span>
            </div>
            <Button render={<Link to="/checkout" onClick={() => setOpen(false)} />} nativeButton={false} className="w-full">
              Checkout
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}