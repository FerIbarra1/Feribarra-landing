import type { ReactNode } from "react"
import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"

/** Etiqueta mono «01 / …» + título de sección. `aside` va a la derecha. */
export function SectionHeader({
  label,
  title,
  headingId,
  size = "lg",
  aside,
  className,
}: {
  label: string
  title: string
  headingId: string
  size?: "lg" | "md"
  aside?: ReactNode
  className?: string
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-wrap items-end justify-between gap-x-6 gap-y-4",
        className,
      )}
    >
      <div className="flex max-w-[40rem] flex-col gap-3">
        <span className="section-label">{label}</span>
        <h2
          id={headingId}
          className={size === "lg" ? "text-h2" : "text-h2-sm"}
        >
          {title}
        </h2>
      </div>
      {aside}
    </Reveal>
  )
}
