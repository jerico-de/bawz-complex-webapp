import { instructors, sessions } from "@/mocks/data"
import type { Booking } from "@/types/domain"
import type { Api } from "./types"

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms))

// Mock "database" for bookings. Kept in localStorage so it survives a refresh.
const STORE = "bawz.mock.bookings"
const loadBookings = (): Booking[] => {
  try {
    return JSON.parse(localStorage.getItem(STORE) ?? "[]") as Booking[]
  } catch {
    return []
  }
}
const saveBookings = (b: Booking[]) => localStorage.setItem(STORE, JSON.stringify(b))
const makeRef = () => "BWZ-" + Math.random().toString(36).slice(2, 8).toUpperCase()

export const mockApi: Api = {
  async listClasses(filters = {}) {
    await delay()
    const q = filters.search?.trim().toLowerCase()
    return sessions.filter(
      (s) =>
        s.status === "scheduled" &&
        (!filters.genre || s.genre === filters.genre) &&
        (!filters.level || s.level === filters.level) &&
        (!filters.date || s.date === filters.date) &&
        (!filters.instructorId || s.instructorId === filters.instructorId) &&
        (!q || `${s.name} ${s.instructorName} ${s.genre}`.toLowerCase().includes(q)),
    )
  },

  async listInstructors() {
    await delay()
    return instructors
  },

  async getInstructor(id) {
    await delay()
    const found = instructors.find((i) => i.id === id)
    if (!found) throw new Error("Instructor not found")
    return found
  },

  async createCheckout({ guest, sessionIds, hasProof }) {
    await delay(700)
    if (sessionIds.length === 0) throw new Error("Your cart is empty.")

    const chosen = sessionIds.map((id) => {
      const s = sessions.find((x) => x.id === id)
      if (!s) throw new Error("A class in your cart is no longer available.")
      if (s.booked >= s.capacity) throw new Error(`${s.name} is fully booked. Remove it from your cart to continue.`)
      return s
    })

    const now = Date.now()
    const created: Booking[] = chosen.map((s) => ({
      ref: makeRef(), // a reference exists immediately, even while pending
      sessionId: s.id,
      className: s.name,
      date: s.date,
      startTime: s.startTime,
      room: s.room,
      instructorName: s.instructorName,
      price: s.price,
      status: hasProof ? "payment_submitted" : "pending_payment",
      guestName: guest.fullName,
      guestEmail: guest.email,
      createdAt: new Date(now).toISOString(),
      holdExpiresAt: new Date(now + 30 * 60_000).toISOString(), // 30-minute slot hold
    }))

    saveBookings([...created, ...loadBookings()])
    return { bookings: created }
  },

  async trackBooking(ref) {
    await delay(400)
    const found = loadBookings().find((b) => b.ref === ref.trim().toUpperCase())
    if (!found) throw new Error("We couldn't find a booking with that reference.")
    return found
  },
}