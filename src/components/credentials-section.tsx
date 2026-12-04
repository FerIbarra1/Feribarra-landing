import { useEffect, useRef, useState } from "react"
import { Check, Download } from "lucide-react"
import { useI18n } from "@/i18n/use-i18n"
import { Reveal } from "@/components/reveal"
import { CertificationsPanel } from "@/components/certifications-section"
import { CV } from "@/lib/site"

const panel = "flex h-full flex-col gap-2 rounded-[20px] border border-border p-7"
const label = "font-mono text-chip uppercase tracking-wide text-accent"

export function CredentialsSection() {
    const { dict } = useI18n()
    const c = dict.credentials
    const [certsOpen, setCertsOpen] = useState(false)
    const openerRef = useRef<HTMLButtonElement>(null)
    const headingRef = useRef<HTMLHeadingElement>(null)

    // Al abrir: el foco pasa al título del panel y la vista baja hasta él.
    // `inert` se levanta en el mismo commit, así que el foco ya es válido.
    useEffect(() => {
        if (!certsOpen) return
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        headingRef.current?.focus({ preventScroll: true })
        document
            .getElementById("certificaciones")
            ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    }, [certsOpen])

    const closeCerts = () => {
        setCertsOpen(false)
        openerRef.current?.focus()
    }

    return (
        <section
            id="credenciales"
            aria-label={`${c.education.label} · ${c.certs.label} · CV`}
            className="container-page pb-10 pt-20"
        >
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
                <Reveal as="li" index={0}>
                    <div className={panel}>
                        <span className={label}>{c.education.label}</span>
                        <h3 className="text-h4">{c.education.degree}</h3>
                        <p className="text-muted">
                            {c.education.school} · {c.education.period}
                        </p>
                        <p className="mt-auto inline-flex items-center gap-1.5 self-start pt-2 text-small font-medium">
                            <Check aria-hidden="true" className="h-4 w-4 text-ok" />
                            {c.education.status}
                        </p>
                    </div>
                </Reveal>

                <Reveal as="li" index={1}>
                    <div className={panel}>
                        <span className={label}>{c.certs.label}</span>
                        <h3 className="text-h4">{c.certs.title}</h3>
                        <p className="text-muted">{c.certs.desc}</p>
                        <button
                            ref={openerRef}
                            type="button"
                            aria-expanded={certsOpen}
                            aria-controls="certificaciones"
                            onClick={() => (certsOpen ? closeCerts() : setCertsOpen(true))}
                            className="fi-link mt-auto inline-flex min-h-11 items-center self-start pt-2 font-medium underline underline-offset-4"
                        >
                            {certsOpen ? c.certs.close : c.certs.open}
                        </button>
                    </div>
                </Reveal>

                <Reveal as="li" index={2}>
                    <div id="cv" className={`${panel} gap-3 bg-surface`}>
                        <span className={label}>{c.cv.label}</span>
                        <h3 className="text-h4">{c.cv.title}</h3>
                        <div className="mt-auto flex flex-wrap gap-2 pt-1">
                            {(["es", "en"] as const).map((l) => (
                                <a
                                    key={l}
                                    href={CV[l].href}
                                    download={CV[l].file}
                                    className="fi-btn min-h-11 gap-2 rounded-xl border border-border px-3.5 text-small font-medium hover:border-accent"
                                >
                                    <Download aria-hidden="true" className="h-4 w-4" />
                                    {c.cv[l]}
                                </a>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </ul>

            <CertificationsPanel ref={headingRef} open={certsOpen} onClose={closeCerts} />
        </section>
    )
}
