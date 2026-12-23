export const bookingKeys = {
  all: ["bookings"] as const,
  detail: (ref: string) => ["bookings", "detail", ref] as const,
}