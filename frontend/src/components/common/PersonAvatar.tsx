import { cn } from "@/lib/utils"

const sizes = { sm: "size-10 text-sm", md: "size-16 text-lg", lg: "size-28 text-3xl" } as const

// Initials in a circle until real photos (Cloudinary) exist.
export function PersonAvatar({ name, photoUrl, size = "md", className }: {
  name: string
  photoUrl?: string | null
  size?: keyof typeof sizes
  className?: string
}) {
  const initials = name.replace(/^Coach\s+/i, "").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
  if (photoUrl) {
    return <img src={photoUrl} alt={name} className={cn("rounded-full object-cover", sizes[size], className)} />
  }
  return (
    <div
      aria-hidden="true"
      className={cn("grid shrink-0 place-items-center rounded-full bg-brand/15 font-semibold text-brand", sizes[size], className)}
    >
      {initials}
    </div>
  )
}