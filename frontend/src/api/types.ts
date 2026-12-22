import type { ClassFilters, ClassSession, Instructor } from "@/types/domain"

// The contract between the frontend and "the backend". The mock and the real
// Express API both implement this, so pages never need to change.
export interface Api {
  listClasses(filters?: ClassFilters): Promise<ClassSession[]>
  listInstructors(): Promise<Instructor[]>
  getInstructor(id: string): Promise<Instructor>
}