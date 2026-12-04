import type { CSSProperties, ElementType, ReactNode } from "react"
import { useInView } from "@/hooks/use-in-view"
import { cn } from "@/lib/utils"

/**
 * Aparece una sola vez al entrar en vista. `index` escalona hermanos (el CSS lo
 * acota a 5 pasos). Es un contenedor aparte, no la tarjeta misma, para que el
 * hover de la tarjeta conserve su propio transform.
 */
export function Reveal({
  as: Tag = "div",
  index = 0,
  className,
  children,
}: {
  as?: ElementType
  index?: number
  className?: string
  children: ReactNode
}) {
  const { ref, inView } = useInView<HTMLElement>()
  return (
    <Tag
      ref={ref}
      data-inview={inView}
      className={cn("reveal", className)}
      style={{ "--i": index } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
