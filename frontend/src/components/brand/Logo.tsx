import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("font-wordmark text-lg", className)}>
      Bawz <span className="text-muted-foreground">Complex</span>
    </span>
  )
}