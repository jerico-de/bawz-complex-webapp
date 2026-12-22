import { instructors, sessions } from "@/mocks/data"
import type { Api } from "./types"

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms))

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
}