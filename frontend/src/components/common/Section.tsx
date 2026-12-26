import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"

type Props = {
  id?: string
  title: string
  description?: string
  action?: { label: string; to: string }
  className?: string
  children: ReactNode
}

export function Section({ id, title, description, action, className, children }: Props) {
  return (
    <section id={id} className={cn("mx-auto w-full max-w-6xl px-4 py-14 sm:py-20", className)}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
          {description && <p className="mt-2 max-w-xl text-sm text-muted-foreground">{description}</p>}
        </div>
        {action && (
          <Link to={action.to} className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
            {action.label}
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}