// Show exact remaining slots only at or below the threshold (an admin setting later).
export function slotLabel(capacity: number, booked: number, threshold = 20) {
  const left = capacity - booked
  if (left <= 0) return { text: "Fully booked", tone: "destructive" as const }
  if (left > threshold) return { text: "Available", tone: "info" as const }
  return { text: `${left} spot${left === 1 ? "" : "s"} left`, tone: "warning" as const }
}