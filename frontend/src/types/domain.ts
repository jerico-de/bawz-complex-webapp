export const GENRES = ["Hip-hop", "K-pop", "Heels", "Choreo", "Street styles", "Open floor"] as const
export type Genre = (typeof GENRES)[number]

export const LEVELS = ["Beginner", "Intermediate", "Advanced", "All levels", "Open"] as const
export type Level = (typeof LEVELS)[number]

export type Instructor = {
  id: string
  name: string
  displayName: string
  genres: Genre[]
  bio: string
  photoUrl: string | null
}

export type ClassSession = {
  id: string
  name: string
  genre: Genre
  level: Level
  instructorId: string
  instructorName: string
  room: string
  date: string // YYYY-MM-DD
  startTime: string // HH:mm (24h)
  endTime: string
  price: number // PHP
  capacity: number
  booked: number
  status: "scheduled" | "cancelled"
}

export type ClassFilters = {
  search?: string
  genre?: Genre | ""
  level?: Level | ""
  date?: string
  instructorId?: string
}