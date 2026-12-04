import type { CSSProperties } from "react"
import { useI18n } from "@/i18n/use-i18n"
import { useInView } from "@/hooks/use-in-view"
import { useCountUp } from "@/hooks/use-count-up"

type StatItem = {
    value: number
    suffix: string
    unit: string
    label: string
}

function Stat({ item, index }: { item: StatItem; index: number }) {
    const { ref, inView } = useInView<HTMLDivElement>()
    // Los contadores arrancan escalonados, uno tras otro, al entrar en vista.
    const count = useCountUp(item.value, inView, 1400, index * 140)

    return (
        <div
            ref={ref}
            data-inview={inView}
            className="reveal bg-surface px-6 py-8 max-md:odd:pl-0 md:first:pl-0"
            style={{ "--i": index } as CSSProperties}
        >
            {/* Los lectores de pantalla oyen el valor final, nunca los dígitos corriendo. */}
            <p className="text-stat tabular text-text">
                <span aria-hidden="true" className="inline-block min-w-[2ch]">
                    {count}
                    {item.suffix}
                </span>
                {item.unit && (
                    <span aria-hidden="true" className="ml-1.5 text-xl text-accent">
                        {item.unit}
                    </span>
                )}
                <span className="sr-only-fi">
                    {item.value}
                    {item.suffix} {item.unit}
                </span>
            </p>
            <p className="mt-2 text-small text-muted">{item.label}</p>
        </div>
    )
}

export function MetricsSection() {
    const { dict } = useI18n()
    const { label, items } = dict.stats

    return (
        <section
            aria-label={label}
            className="border-y border-border bg-surface"
        >
            <div className="container-page">
                <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-4">
                    {items.map((item, i) => (
                        <Stat key={item.label} item={item} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
