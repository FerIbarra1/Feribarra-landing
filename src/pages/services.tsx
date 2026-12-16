import type { CSSProperties } from "react"
import { ArrowRight, Globe, MapPin, Plus } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { LiveSitesSection } from "@/components/live-sites-section"
import { ContactSection } from "@/components/contact-section"
import { FooterSection } from "@/components/footer-section"
import { Reveal } from "@/components/reveal"
import { SectionHeader } from "@/components/section-header"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/i18n/use-i18n"
import type { Route } from "@/lib/routes"

// Mismo escalonado de entrada que el hero de la portada (ver .hero-in).
const step = (d: number) => ({ "--d": d }) as CSSProperties

function Hero() {
    const { dict } = useI18n()
    const h = dict.services.hero

    return (
        <section id="inicio" className="dot-grid relative overflow-hidden">
            <div className="container-page flex flex-col gap-7 pb-[88px] pt-14 md:pt-24">
                <div
                    className="hero-in inline-flex items-center gap-2.5 self-start rounded-full border border-border bg-surface px-3.5 py-2 font-mono text-label tracking-normal text-muted"
                    style={step(0)}
                >
                    <span className="fi-pulse h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
                    {h.badge}
                </div>

                <h1 className="hero-in max-w-[18ch] text-display" style={step(1)}>
                    {h.title.before}
                    <span className="text-accent">{h.title.accent}</span>
                    {h.title.after}
                </h1>

                <p className="hero-in max-w-[640px] text-lead text-muted" style={step(2)}>
                    {h.intro}
                </p>

                <div className="hero-in flex flex-wrap gap-3" style={step(3)}>
                    <Button asChild size="lg" className="gap-2.5">
                        <a href="#contacto">
                            {h.ctaContact}
                            <ArrowRight aria-hidden="true" className="h-[18px] w-[18px]" />
                        </a>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                        <a href="#sitios">{h.ctaProjects}</a>
                    </Button>
                </div>
            </div>
        </section>
    )
}

function Offers() {
    const { dict } = useI18n()
    const o = dict.services.offers

    return (
        <section
            id="servicios"
            aria-labelledby="servicios-title"
            className="container-page pb-10 pt-20"
        >
            <SectionHeader
                label={o.label}
                title={o.title}
                headingId="servicios-title"
                size="md"
                className="mb-8"
            />
            <ul className="grid gap-5 md:grid-cols-2">
                {o.items.map((item, i) => (
                    <Reveal as="li" key={item.id} index={i}>
                        <article className="fi-card flex h-full flex-col gap-4 rounded-[20px] p-7">
                            <h3 className="text-h4">{item.title}</h3>
                            <p className="text-muted">{item.desc}</p>
                            <p className="mt-auto pt-2 font-mono text-[12.5px] leading-relaxed text-muted">
                                {item.tech}
                            </p>
                        </article>
                    </Reveal>
                ))}
            </ul>
        </section>
    )
}

function Process() {
    const { dict } = useI18n()
    const p = dict.services.process

    return (
        <section
            id="proceso"
            aria-labelledby="proceso-title"
            className="container-page pb-10 pt-[100px]"
        >
            <SectionHeader
                label={p.label}
                title={p.title}
                headingId="proceso-title"
                size="md"
                className="mb-8"
            />
            <ol className="grid gap-px overflow-hidden rounded-[20px] border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
                {p.steps.map((s, i) => (
                    <Reveal as="li" key={s.title} index={i} className="bg-surface p-7">
                        <span className="font-mono text-label tracking-normal text-accent">
                            {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-3 text-h4">{s.title}</h3>
                        <p className="mt-2 text-small text-muted">{s.desc}</p>
                    </Reveal>
                ))}
            </ol>
        </section>
    )
}

function Where() {
    const { dict } = useI18n()
    const w = dict.services.where
    const icons = [MapPin, Globe]

    return (
        <section
            id="donde"
            aria-labelledby="donde-title"
            className="container-page pb-10 pt-[100px]"
        >
            <SectionHeader
                label={w.label}
                title={w.title}
                headingId="donde-title"
                size="md"
                className="mb-8"
            />
            <ul className="grid gap-5 md:grid-cols-2">
                {w.items.map((item, i) => {
                    const Icon = icons[i]
                    return (
                        <Reveal as="li" key={item.title} index={i}>
                            <div className="fi-card flex h-full gap-5 rounded-[20px] p-7">
                                <Icon aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-accent" />
                                <div>
                                    <h3 className="text-h4">{item.title}</h3>
                                    <p className="mt-2 text-muted">{item.desc}</p>
                                </div>
                            </div>
                        </Reveal>
                    )
                })}
            </ul>
        </section>
    )
}

// <details> nativo: accesible sin JavaScript y con las respuestas dentro del
// HTML para que los buscadores y los bots de IA las lean completas.
function Faq() {
    const { dict } = useI18n()
    const f = dict.services.faq

    return (
        <section
            id="preguntas"
            aria-labelledby="preguntas-title"
            className="container-page pb-10 pt-[100px]"
        >
            <SectionHeader
                label={f.label}
                title={f.title}
                headingId="preguntas-title"
                size="md"
                className="mb-8"
            />
            <div className="border-t border-border">
                {f.items.map((item) => (
                    <details key={item.q} className="group border-b border-border">
                        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-h4 [&::-webkit-details-marker]:hidden">
                            {item.q}
                            <Plus
                                aria-hidden="true"
                                className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
                            />
                        </summary>
                        <p className="max-w-[720px] pb-6 text-muted">{item.a}</p>
                    </details>
                ))}
            </div>
        </section>
    )
}

export default function ServicesPage({ route }: { route: Route }) {
    const { t, dict } = useI18n()
    const s = dict.services

    return (
        <>
            <a
                href="#contenido"
                className="fi-btn fixed left-4 top-4 z-[70] -translate-y-24 rounded-xl bg-accent px-4 py-3 text-small font-semibold text-accent-ink focus:translate-y-0"
            >
                {t("nav.skip")}
            </a>
            <Navigation route={route} />
            <main id="contenido">
                <Hero />
                <Offers />
                <Process />
                <Where />
                <LiveSitesSection label={s.sitesLabel} />
                <Faq />
                <ContactSection label={s.contactLabel} />
            </main>
            <FooterSection />
        </>
    )
}
