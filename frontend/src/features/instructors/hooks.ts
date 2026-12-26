import { useQuery } from "@tanstack/react-query"
import { api } from "@/api"

export const instructorKeys = {
  all: ["instructors"] as const,
  list: () => ["instructors", "list"] as const,
  detail: (id: string) => ["instructors", "detail", id] as const,
}

export function useInstructors() {
  return useQuery({ queryKey: instructorKeys.list(), queryFn: () => api.listInstructors() })
}

export function useInstructor(id: string) {
  return useQuery({
    queryKey: instructorKeys.detail(id),
    queryFn: () => api.getInstructor(id),
    retry: false, // "not found" is a real answer
  })
}