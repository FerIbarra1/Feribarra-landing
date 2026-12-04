import { Fragment } from "react"
import { ArrowRight } from "lucide-react"

/**
 * Cambia cada «→» del texto por un ícono dibujado. Geist no trae esa flecha y
 * el navegador la sustituiría con la de otra fuente; así todas son de un mismo
 * trazo. El texto traducido sigue viviendo en los diccionarios.
 */
export function ArrowText({ text }: { text: string }) {
  const parts = text.split("→")
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <ArrowRight
              aria-label="→"
              role="img"
              className="mx-[0.35em] inline-block h-[1em] w-[1em] -translate-y-px align-middle"
              strokeWidth={2}
            />
          )}
          {part}
        </Fragment>
      ))}
    </>
  )
}
