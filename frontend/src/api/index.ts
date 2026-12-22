import { mockApi } from "./mock"
import type { Api } from "./types"

// Later: if (import.meta.env.VITE_API_MODE === "http") export a fetch-based
// implementation that calls the Express API at VITE_API_URL.
export const api: Api = mockApi