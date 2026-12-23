import type {
  Booking, CheckoutInput, CheckoutResult, ClassFilters, ClassSession, Instructor,
} from "@/types/domain"

export interface Api {
  listClasses(filters?: ClassFilters): Promise<ClassSession[]>
  listInstructors(): Promise<Instructor[]>
  getInstructor(id: string): Promise<Instructor>
  createCheckout(input: CheckoutInput): Promise<CheckoutResult>
  trackBooking(ref: string): Promise<Booking>
}