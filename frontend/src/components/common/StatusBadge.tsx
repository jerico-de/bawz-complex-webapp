import { Badge } from "@/components/ui/badge"
import type { BookingStatus } from "@/types/domain"

const map: Record<
  BookingStatus,
  { label: string; variant: "success" | "warning" | "destructive" | "info" | "secondary" | "outline" }
> = {
  pending_payment: { label: "Pending payment", variant: "warning" },
  payment_submitted: { label: "Payment submitted", variant: "info" },
  confirmed: { label: "Confirmed", variant: "success" },
  cancelled: { label: "Cancelled", variant: "destructive" },
  completed: { label: "Completed", variant: "secondary" },
  no_show: { label: "No-show", variant: "destructive" },
  expired: { label: "Expired", variant: "outline" },
}

export function StatusBadge({ status }: { status: BookingStatus }) {
  const { label, variant } = map[status]
  return <Badge variant={variant}>{label}</Badge>
}