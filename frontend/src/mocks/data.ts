import type { ClassSession, Genre, Instructor, Level } from "@/types/domain"

const placeholderBio = (name: string) =>
  `Placeholder biography for ${name}. Replace this with a short introduction, teaching style and background.`
const placeholderAchievements = ["Placeholder achievement", "Placeholder achievement"]

export const instructors: Instructor[] = [
  { id: "i1", name: "Ira Reyes", displayName: "Coach Ira", genres: ["Hip-hop", "Street styles"], bio: placeholderBio("Coach Ira"), achievements: placeholderAchievements, social: { instagram: "@coachira" }, photoUrl: null },
  { id: "i2", name: "Kyle Sepe", displayName: "Coach Kyle", genres: ["K-pop"], bio: placeholderBio("Coach Kyle"), achievements: placeholderAchievements, social: { instagram: "@coachkyle" }, photoUrl: null },
  { id: "i3", name: "Theresse Isip", displayName: "Coach Theresse", genres: ["Heels"], bio: placeholderBio("Coach Theresse"), achievements: placeholderAchievements, social: { instagram: "@coachtheresse" }, photoUrl: null },
  { id: "i4", name: "Iron Sumulong", displayName: "Coach Iron", genres: ["Choreo"], bio: placeholderBio("Coach Iron"), achievements: placeholderAchievements, social: { tiktok: "@coachiron" }, photoUrl: null },
  { id: "i5", name: "Jerico Crisostomo", displayName: "Coach Jerico", genres: ["Hip-hop"], bio: placeholderBio("Coach Jerico"), achievements: placeholderAchievements, social: { instagram: "@coachjerico" }, photoUrl: null },
  { id: "i6", name: "Aennon Tabungar", displayName: "Coach Aennon", genres: ["Hip-hop", "Street styles"], bio: placeholderBio("Coach Aennon"), achievements: placeholderAchievements, social: {}, photoUrl: null },
  { id: "i7", name: "Lerna Montevirgen", displayName: "Coach Lerna", genres: ["K-pop", "Open floor"], bio: placeholderBio("Coach Lerna"), achievements: placeholderAchievements, social: { instagram: "@coachlerna" }, photoUrl: null },
  { id: "i8", name: "PJ Santos", displayName: "Coach PJ", genres: ["K-pop", "Choreo"], bio: placeholderBio("Coach PJ"), achievements: placeholderAchievements, social: { youtube: "@coachpj" }, photoUrl: null },
]

type Template = {
  name: string
  genre: Genre
  level: Level
  instructorId: string
  room: string
  dow: number // 0 = Sunday
  start: string
  end: string
  price: number
  capacity: number
}

const templates: Template[] = [
  { name: "Hip-hop foundations", genre: "Hip-hop", level: "Beginner", instructorId: "i1", room: "Studio A", dow: 2, start: "19:00", end: "20:30", price: 450, capacity: 30 },
  { name: "Hip-hop grooves", genre: "Hip-hop", level: "Intermediate", instructorId: "i5", room: "Studio B", dow: 4, start: "19:00", end: "20:30", price: 450, capacity: 15 },
  { name: "Street style lab", genre: "Street styles", level: "All levels", instructorId: "i1", room: "Studio A", dow: 6, start: "14:00", end: "15:30", price: 450, capacity: 25 },
  { name: "Hip-hop power", genre: "Hip-hop", level: "Advanced", instructorId: "i6", room: "Studio C", dow: 0, start: "16:00", end: "17:30", price: 550, capacity: 12 },
  { name: "K-pop choreo", genre: "K-pop", level: "Intermediate", instructorId: "i2", room: "Studio A", dow: 3, start: "18:30", end: "20:00", price: 450, capacity: 28 },
  { name: "K-pop basics", genre: "K-pop", level: "Beginner", instructorId: "i7", room: "Studio B", dow: 6, start: "10:00", end: "11:30", price: 450, capacity: 15 },
  { name: "K-pop performance", genre: "K-pop", level: "Advanced", instructorId: "i8", room: "Studio A", dow: 5, start: "18:00", end: "19:30", price: 550, capacity: 20 },
  { name: "Heels and floorwork", genre: "Heels", level: "Beginner", instructorId: "i3", room: "Studio B", dow: 4, start: "20:45", end: "22:15", price: 500, capacity: 15 },
  { name: "Choreography lab", genre: "Choreo", level: "Advanced", instructorId: "i4", room: "Studio C", dow: 5, start: "19:45", end: "21:30", price: 600, capacity: 12 },
  { name: "Open floor practice", genre: "Open floor", level: "Open", instructorId: "i7", room: "Studio B", dow: 0, start: "10:00", end: "12:00", price: 200, capacity: 15 },
]

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`

function build(): ClassSession[] {
  const out: ClassSession[] = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (let i = 0; i < 14; i++) {
    const day = new Date(today)
    day.setDate(today.getDate() + i)

    for (const t of templates.filter((x) => x.dow === day.getDay())) {
      const id = `${t.name}-${iso(day)}`.toLowerCase().replace(/[^a-z0-9]+/g, "-")
      const seed = [...id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) // stable "random" fill
      const instructor = instructors.find((x) => x.id === t.instructorId)!

      out.push({
        id,
        name: t.name,
        genre: t.genre,
        level: t.level,
        instructorId: t.instructorId,
        instructorName: instructor.displayName,
        room: t.room,
        date: iso(day),
        startTime: t.start,
        endTime: t.end,
        price: t.price,
        capacity: t.capacity,
        booked: Math.min(t.capacity, Math.round(t.capacity * (0.3 + (seed % 65) / 100))),
        status: "scheduled",
      })
    }
  }
  return out
}

export const sessions = build()