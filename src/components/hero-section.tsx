import type { CSSProperties } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/i18n/use-i18n"
import { useLive } from "@/hooks/use-live"
import portrait from "@/assets/profile/fernando.jpg"

// Cada elemento del hero entra con un retraso de 80 ms × `d` (ver .hero-in).
const step = (d: number) => ({ "--d": d }) as CSSProperties

export function HeroSection() {
    const { dict } = useI18n()
    const h = dict.hero
    const { ref, live } = useLive<HTMLElement>()
    const term = h.terminal

    // `--ch` = caracteres de la línea: la terminal «teclea» cada una con steps().
    const typed = [
        { ch: 2 + term.command.length, node: (
            <>
                <span className="text-accent">~</span> {term.command}
            </>
        ) },
        ...term.rows.map((r) => ({
            ch: r.key.length + 1 + r.value.length,
            node: (
                <>
                    {r.key} <span className="text-text">{r.value}</span>
                </>
            ),
        })),
    ]

    return (
        <section
            id="inicio"
            ref={ref}
            data-live={live}
            className="dot-grid relative overflow-hidden"
        >
            <div className="container-page flex flex-wrap items-center gap-14 pb-[88px] pt-14 md:pt-24">
                <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
                    <div
                        className="hero-in inline-flex items-center gap-2.5 self-start rounded-full border border-border bg-surface px-3.5 py-2 font-mono text-label tracking-normal text-muted"
                        style={step(0)}
                    >
                        <span className="fi-pulse h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
                        {h.badge}
                    </div>

                    <h1 className="hero-in text-display" style={step(1)}>
                        {h.title.before}
                        <span className="text-accent">{h.title.accent}</span>
                        {h.title.after}
                    </h1>

                    <p className="hero-in max-w-[620px] text-lead text-muted" style={step(2)}>
                        {h.intro}
                    </p>

                    <div className="hero-in flex flex-wrap gap-3" style={step(3)}>
                        <Button asChild size="lg" className="gap-2.5">
                            <a href="#trabajo">
                                {h.ctaWork}
                                <ArrowRight aria-hidden="true" className="h-[18px] w-[18px]" />
                            </a>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                            <a href="#contacto">{h.ctaContact}</a>
                        </Button>
                    </div>

                    <div
                        className="hero-in flex flex-wrap gap-x-7 gap-y-1 pt-3 font-mono text-label tracking-normal text-muted"
                        style={step(4)}
                    >
                        {h.stackLines.map((line) => (
                            <span key={line}>{line}</span>
                        ))}
                    </div>
                </div>

                {/* Retrato + terminal flotante */}
                <div
                    className="hero-in relative flex min-w-0 flex-[1_1_380px] justify-center py-6"
                    style={step(3)}
                >
                    <div className="relative w-[340px] max-w-full">
                        <svg
                            className="fi-spin pointer-events-none absolute -left-10 -top-[30px] aspect-square w-[calc(100%+80px)]"
                            viewBox="0 0 420 420"
                            aria-hidden="true"
                            focusable="false"
                        >
                            <circle
                                cx="210"
                                cy="210"
                                r="200"
                                fill="none"
                                stroke="var(--accent)"
                                strokeOpacity=".35"
                                strokeWidth="1.5"
                                strokeDasharray="4 10"
                            />
                        </svg>

                        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-border bg-surface-2">
                            <img
                                src={portrait}
                                alt={h.photoAlt}
                                width={880}
                                height={1100}
                                fetchPriority="high"
                                decoding="async"
                                className="block h-full w-full object-cover object-[50%_18%]"
                            />
                        </div>

                        <div
                            role="group"
                            aria-label={term.label}
                            className="fi-float absolute -bottom-7 -left-3 w-[min(290px,calc(100%-8px))] overflow-hidden rounded-2xl border border-border bg-surface font-mono text-[12.5px] leading-[1.75] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)] sm:-left-12"
                        >
                            <div className="flex gap-1.5 border-b border-border px-3.5 py-2.5" aria-hidden="true">
                                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                            </div>
                            <div className="px-4 py-3 text-muted">
                                {typed.map((line, i) => (
                                    <div
                                        key={i}
                                        className="term-line"
                                        style={{ "--ch": line.ch, "--l": i } as CSSProperties}
                                    >
                                        {line.node}
                                    </div>
                                ))}
                                <div
                                    className="term-last"
                                    style={{ "--l": typed.length } as CSSProperties}
                                    aria-hidden="true"
                                >
                                    <span className="text-accent">~</span>{" "}
                                    <span className="fi-caret inline-block h-[15px] w-2 bg-accent align-[-2px]" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
