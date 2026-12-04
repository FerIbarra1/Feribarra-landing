import { useI18n } from "@/i18n/use-i18n"
import { useLive } from "@/hooks/use-live"
import { Reveal } from "@/components/reveal"
import { SectionHeader } from "@/components/section-header"
import { ArrowText } from "@/components/arrow-text"

export function StackSection() {
    const { dict } = useI18n()
    const s = dict.stack
    const { ref, live } = useLive<HTMLElement>()

    return (
        <section
            id="stack"
            ref={ref}
            data-live={live}
            aria-labelledby="stack-title"
            className="pb-10 pt-[100px]"
        >
            <div className="container-page">
                <SectionHeader
                    label={s.label}
                    title={s.title}
                    headingId="stack-title"
                    className="mb-10"
                />

                <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-4">
                    {s.groups.map((g, i) => (
                        <Reveal as="li" key={g.title} index={i}>
                            <div className="fi-card flex h-full flex-col gap-4 rounded-[20px] p-6">
                                <h3 className="font-semibold">{g.title}</h3>
                                <ul className="flex flex-wrap gap-1.5">
                                    {g.items.map((x) => (
                                        <li
                                            key={x}
                                            className="rounded-chip bg-surface-2 px-2.5 py-[5px] font-mono text-[12.5px] font-medium"
                                        >
                                            {x}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </div>

            {/* Marquesina decorativa; el contenido real va en la lista oculta. */}
            <ul className="sr-only-fi">
                {s.marquee.map((m) => (
                    <li key={m}>{m}</li>
                ))}
            </ul>
            <div
                aria-hidden="true"
                className="fi-marquee-wrap mt-14 overflow-hidden border-y border-border py-[22px]"
            >
                {/* pr-12 = un gap: así el desplazamiento de -50% cierra el ciclo sin salto. */}
                <div className="fi-marquee flex w-max gap-12 whitespace-nowrap pr-12 text-[1.75rem] font-semibold tracking-[-0.03em] text-muted">
                    {[...s.marquee, ...s.marquee].map((m, i) => (
                        <span key={i} className="flex items-center gap-12">
                            <span>
                                <ArrowText text={m} />
                            </span>
                            <span className="text-accent">/</span>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}
