import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { api } from "@/api"
import type { ClassFilters } from "@/types/domain"

export const classKeys = {
  all: ["classes"] as const,
  list: (filters: ClassFilters) => ["classes", "list", filters] as const,
}

export function useClasses(filters: ClassFilters) {
  return useQuery({
    queryKey: classKeys.list(filters),
    queryFn: () => api.listClasses(filters),
    placeholderData: keepPreviousData, // keeps old results visible while filtering
  })
}