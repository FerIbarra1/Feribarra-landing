import { Fragment, type CSSProperties } from "react"
import { ArrowDown, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const idx = (i: number) => ({ "--i": i }) as CSSProperties

/**
 * SICRED: Solicitud → … → Desembolso. Vertical en móvil, horizontal desde md.
 * Los conectores avanzan siempre y un pulso enciende cada etapa en orden
 * (ver .step y .flow-line en globals.css).
 */
export function PipelineVisual({ label, steps }: { label: string; steps: string[] }) {
  return (
    <ol
      aria-label={label}
      className="flex flex-col items-start rounded-2xl bg-surface-2 p-4 font-mono text-[12px] font-medium md:flex-row md:items-center md:p-5"
    >
      {steps.map((s, i) => (
        <Fragment key={s}>
          <li className="shrink-0">
            <span
              className="step block rounded-[10px] border border-border bg-surface px-2.5 py-2"
              style={idx(i)}
            >
              {s}
            </span>
          </li>
          {i < steps.length - 1 && (
            <li aria-hidden="true" role="presentation" className="flow-line" />
          )}
        </Fragment>
      ))}
    </ol>
  )
}

const TONE: Record<string, string> = {
  warn: "bg-warn",
  accent: "bg-accent",
  ok: "bg-ok",
}

/** SGCG: tres eventos del motor de flujos, cada uno con su punto de estado. */
export function AlertsVisual({
  label,
  alerts,
}: {
  label: string
  alerts: { label: string; tag: string; tone: string }[]
}) {
  return (
    <ul
      aria-label={label}
      className="flex flex-col gap-2.5 rounded-2xl bg-surface-2 p-4 font-mono text-[12.5px]"
    >
      {alerts.map((a) => (
        <li key={a.label} className="flex items-start justify-between gap-3">
          <span className="flex items-start gap-2">
            <span
              aria-hidden="true"
              className={cn("mt-[0.45em] h-2 w-2 shrink-0 rounded-full", TONE[a.tone] ?? "bg-muted")}
            />
            {a.label}
          </span>
          <span className="shrink-0 text-muted">{a.tag}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * Promass: 11 servicios en una cuadrícula de 12 celdas; «pagos» (la 5.ª) va en
 * acento y respira. La última celda queda vacía a propósito.
 */
export function FleetVisual({ label, legend }: { label: string; legend: string }) {
  return (
    <>
      <div
        role="img"
        aria-label={label}
        className="grid grid-cols-6 gap-1.5 rounded-2xl bg-surface-2 p-4"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={cn(
              "h-[30px] rounded-lg",
              i === 4 && "cell-pay border border-accent bg-accent",
              i < 11 && i !== 4 && "border border-border bg-surface",
              i === 11 && "border border-dashed border-border",
            )}
          />
        ))}
      </div>
      <p className="flex items-start gap-2 font-mono text-[12.5px] text-muted">
        <span aria-hidden="true" className="mt-[0.35em] h-2.5 w-2.5 shrink-0 rounded-[3px] bg-accent" />
        {legend}
      </p>
    </>
  )
}

/**
 * Punto Textil: Pedido → Almacén → Entregas → Pago (el cobro en acento).
 * Vertical en móvil, en línea desde md.
 */
export function FlowVisual({ label, steps }: { label: string; steps: string[] }) {
  return (
    <ol
      aria-label={label}
      className="flex flex-col items-start gap-1 rounded-2xl bg-surface-2 p-4 font-mono text-chip md:flex-row md:flex-wrap md:items-center md:gap-1.5"
    >
      {steps.map((s, i) => {
        const last = i === steps.length - 1
        return (
          <Fragment key={s}>
            <li>
              <span
                className={cn(
                  "block rounded-lg px-2.5 py-1.5",
                  last
                    ? "bg-accent text-accent-ink"
                    : "step step-4 border border-border bg-surface",
                )}
                style={idx(i)}
              >
                {s}
              </span>
            </li>
            {!last && (
              <li aria-hidden="true" role="presentation" className="pl-3 text-muted md:p-0">
                <ArrowDown className="h-3.5 w-3.5 md:hidden" />
                <ArrowRight className="hidden h-3.5 w-3.5 md:block" />
              </li>
            )}
          </Fragment>
        )
      })}
    </ol>
  )
}
