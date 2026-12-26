// Placeholder content. Later this comes from the admin dashboard (marketing pages) via the API.

export type MembershipPlan = {
  id: string
  name: string
  description: string
  price: number | null // null = not announced yet
  benefits: string[]
}

export const membershipPlans: MembershipPlan[] = [
  {
    id: "silver",
    name: "Silver",
    description: "Description placeholder. Benefits are to be confirmed by the studio.",
    price: null,
    benefits: ["Benefit placeholder", "Benefit placeholder", "Duration to be confirmed"],
  },
  {
    id: "gold",
    name: "Gold",
    description: "Description placeholder. Benefits are to be confirmed by the studio.",
    price: null,
    benefits: ["Benefit placeholder", "Benefit placeholder", "Duration to be confirmed"],
  },
]

export type Studio = { id: string; name: string; tag: string; note: string }

export const studios: Studio[] = [
  { id: "a", name: "Studio A", tag: "Biggest", note: "Size and capacity to be confirmed." },
  { id: "b", name: "Studio B", tag: "Mid-size", note: "Size and capacity to be confirmed." },
  { id: "c", name: "Studio C", tag: "Smallest", note: "Size and capacity to be confirmed." },
]

export const faqs: { q: string; a: string }[] = [
  { q: "How do I book a class?", a: "Browse Classes, tap Add to cart (or Book now), then check out as a guest or with your account. Your spot is held for 30 minutes while you complete payment." },
  { q: "Can I book as a guest?", a: "Yes. Guests don't need an account, but they can't use credits and can't pay cash for class bookings. Guests pay by GCash or bank transfer and can follow their booking on the tracking page." },
  { q: "What payment methods are accepted?", a: "GCash and bank transfer are shown for now. Final payment methods are to be confirmed by the studio." },
  { q: "How do credits work?", a: "Registered customers can top up credits and use them at checkout. Credit rules are to be confirmed by the studio." },
  { q: "What is the cancellation policy?", a: "To be confirmed by the studio." },
  { q: "How do memberships work?", a: "Silver and Gold memberships are being finalized. Benefits, prices and duration will be announced." },
  { q: "How do studio rentals work?", a: "Send a rental request. Approval is not final confirmation: your rental is confirmed only after payment is submitted and verified." },
  { q: "How does check-in work?", a: "Once your booking is confirmed you get a booking reference and a QR code to show at check-in." },
]