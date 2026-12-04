import type { ReactNode } from "react"
import { Lock } from "lucide-react"
import { useI18n } from "@/i18n/use-i18n"
import { useLive } from "@/hooks/use-live"
import { Reveal } from "@/components/reveal"
import { SectionHeader } from "@/components/section-header"
import { ArrowText } from "@/components/arrow-text"
import {
    AlertsVisual,
    FleetVisual,
    FlowVisual,
    PipelineVisual,
} from "@/components/work-visuals"
import { cn } from "@/lib/utils"

function Chips({ items }: { items: string[] }) {
    return (
        <ul className="flex flex-wrap gap-1.5">
            {items.map((x) => (
                <li key={x} className="chip">
                    {x}
                </li>
            ))}
        </ul>
    )
}

function Meta({ meta, right }: { meta: string; right: ReactNode }) {
    return (
        <div className="flex flex-wrap justify-between gap-x-3 gap-y-2 font-mono text-chip uppercase tracking-wide text-muted">
            <span>
                <ArrowText text={meta} />
            </span>
            {right}
        </div>
    )
}

function PrivateTag({ label }: { label: string }) {
    return (
        <span className="flex items-center gap-1.5">
            <Lock aria-hidden="true" className="h-3.5 w-3.5" />
            {label}
        </span>
    )
}

const card = "fi-card flex h-full min-w-0 flex-col gap-5 rounded-card p-6 sm:p-9"

export function WorkSection() {
    const { dict } = useI18n()
    const w = dict.work
    const { ref, live } = useLive<HTMLElement>()

    return (
        <section
            id="trabajo"
            ref={ref}
            data-live={live}
            aria-labelledby="trabajo-title"
            className="container-page pb-10 pt-24 md:pt-[120px]"
        >
            <SectionHeader
                label={w.label}
                title={w.title}
                headingId="trabajo-title"
                className="mb-12"
                aside={
                    <p className="max-w-[380px] text-small text-muted">{w.note}</p>
                }
            />

            <div className="flex flex-wrap gap-5">
                {/* SICRED — destacada */}
                <Reveal index={0} className="min-w-0 flex-[2_1_620px]">
                    <article className={cn(card, "gap-[22px]")}>
                        <Meta meta={w.sicred.meta} right={<PrivateTag label={w.private} />} />
                        <h3 className="text-h3-lg">{w.sicred.title}</h3>
                        <p className="max-w-[620px] text-muted">{w.sicred.desc}</p>
                        <PipelineVisual label={w.sicred.pipelineLabel} steps={w.sicred.steps} />
                        <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                            <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                                <span className="text-[1.75rem] font-semibold tracking-[-0.03em] text-accent">
                                    <ArrowText text={w.sicred.metric} />
                                </span>
                                <span className="text-small text-muted">{w.sicred.metricLabel}</span>
                            </p>
                            <Chips items={w.sicred.tech} />
                        </div>
                    </article>
                </Reveal>

                {/* SGCG */}
                <Reveal index={1} className="min-w-0 flex-[1_1_360px]">
                    <article className={card}>
                        <Meta meta={w.sgcg.meta} right={<PrivateTag label={w.private} />} />
                        <h3 className="text-h3">{w.sgcg.title}</h3>
                        <p className="text-muted">{w.sgcg.desc}</p>
                        <AlertsVisual label={w.sgcg.alertsLabel} alerts={w.sgcg.alerts} />
                        <div className="mt-auto">
                            <Chips items={w.sgcg.tech} />
                        </div>
                    </article>
                </Reveal>

                {/* Plataforma de seguros multi-inquilino */}
                <Reveal index={2} className="min-w-0 flex-[1_1_360px]">
                    <article className={card}>
                        <Meta meta={w.promass.meta} right={<PrivateTag label={w.private} />} />
                        <h3 className="text-h3">{w.promass.title}</h3>
                        <p className="text-muted">{w.promass.desc}</p>
                        <FleetVisual label={w.promass.fleetLabel} legend={w.promass.legend} />
                        <div className="mt-auto">
                            <Chips items={w.promass.tech} />
                        </div>
                    </article>
                </Reveal>

                {/* Punto Textil Mayoreo */}
                <Reveal index={3} className="min-w-0 flex-[1_1_360px]">
                    <article className={card}>
                        <Meta
                            meta={w.ptm.meta}
                            right={
                                <span className="flex items-center gap-1.5">
                                    <span
                                        aria-hidden="true"
                                        className="fi-pulse h-[7px] w-[7px] rounded-full bg-ok"
                                    />
                                    {w.ptm.status}
                                </span>
                            }
                        />
                        <h3 className="text-h3">{w.ptm.title}</h3>
                        <p className="text-muted">{w.ptm.desc}</p>
                        <FlowVisual label={w.ptm.flowLabel} steps={w.ptm.flow} />
                        <div className="mt-auto">
                            <Chips items={w.ptm.tech} />
                        </div>
                    </article>
                </Reveal>
            </div>

            {/* Otros sistemas */}
            <Reveal className="mt-5 rounded-card border border-border px-6 py-7 sm:px-8">
                <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-6">
                    {w.others.map((o) => (
                        <li key={o.tag} className="flex flex-col gap-1">
                            <span className="font-mono text-chip uppercase tracking-wide text-accent">
                                {o.tag}
                            </span>
                            <span className="font-semibold">{o.title}</span>
                            <span className="text-small text-muted">{o.desc}</span>
                        </li>
                    ))}
                </ul>
            </Reveal>

            <Reveal className="mt-5">
                <p className="max-w-[52rem] text-small text-muted">{w.teamNote}</p>
            </Reveal>
        </section>
    )
}
