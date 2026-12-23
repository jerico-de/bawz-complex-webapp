import { z } from "zod"

const email = z.string().min(1, "Enter your email").email("Enter a valid email address")

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password"),
})
export type LoginValues = z.infer<typeof loginSchema>

export const signupSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name"),
    email,
    birthdate: z
      .string()
      .min(1, "Enter your birthdate")
      .refine((v) => new Date(v) <= new Date(), "Birthdate can't be in the future"),
    password: z.string().min(8, "Use at least 8 characters"),
    confirmPassword: z.string().min(1, "Confirm your password"),
    acceptTerms: z.boolean().refine((v) => v, "Please accept the Privacy Policy and Terms and Conditions"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords don't match",
  })
export type SignupValues = z.infer<typeof signupSchema>