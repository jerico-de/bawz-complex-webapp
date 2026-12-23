import { z } from "zod"

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name"),
  email: z.string().min(1, "Enter your email").email("Enter a valid email address"),
  mobile: z
    .string()
    .trim()
    .min(1, "Enter your mobile number")
    .refine((s) => /^(\+63|0)9\d{9}$/.test(s.replace(/[\s-]/g, "")), "Enter a valid PH mobile number, like 0917 123 4567"),
  paymentMethod: z.enum(["gcash", "bank"]),
  proof: z
    .instanceof(File)
    .optional()
    .refine((f) => !f || f.size <= 5 * 1024 * 1024, "File must be 5 MB or smaller")
    .refine((f) => !f || /^(image\/|application\/pdf)/.test(f.type), "Upload an image or a PDF"),
  acceptTerms: z.boolean().refine((v) => v, "Please accept the Terms and Conditions"),
})
export type CheckoutValues = z.infer<typeof checkoutSchema>