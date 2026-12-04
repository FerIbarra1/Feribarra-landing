import { forwardRef, useEffect, useRef, useState } from "react"
import { X } from "lucide-react"
import { useI18n } from "@/i18n/use-i18n"

type Lightbox = { src: string; title: string }

/**
 * Panel de las 18 certificaciones. Vive plegado dentro de «Credenciales» y se
 * abre desde la tarjeta «Ver las 18». Plegado, queda `inert`: ni el teclado ni
 * un lector de pantalla entran en él.
 */
export const CertificationsPanel = forwardRef<
    HTMLHeadingElement,
    { open: boolean; onClose: () => void }
>(function CertificationsPanel({ open, onClose }, headingRef) {
    const { t, dict } = useI18n()
    const c = dict.certifications
    const [lightbox, setLightbox] = useState<Lightbox | null>(null)
    const openerRef = useRef<HTMLElement | null>(null)
    const closeRef = useRef<HTMLButtonElement>(null)

    // Lightbox: Escape cierra, el foco entra al botón de cierre y vuelve a la
    // miniatura que lo abrió, y la página de fondo no se desplaza.
    useEffect(() => {
        if (!lightbox) return
        closeRef.current?.focus()

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setLightbox(null)
            // Único elemento enfocable: el foco se queda en él.
            if (e.key === "Tab") {
                e.preventDefault()
                closeRef.current?.focus()
            }
        }
        document.addEventListener("keydown", onKeyDown)
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        return () => {
            document.removeEventListener("keydown", onKeyDown)
            document.body.style.overflow = previousOverflow
            openerRef.current?.focus()
        }
    }, [lightbox])

    return (
        <>
            <div
                id="certificaciones"
                data-open={open}
                inert={!open}
                className="fold mt-4 scroll-mt-24"
            >
                <div>
                    <div className="rounded-card border border-border bg-surface p-6 sm:p-9">
                        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
                            <div className="flex max-w-[40rem] flex-col gap-2">
                                <h3
                                    ref={headingRef}
                                    tabIndex={-1}
                                    className="text-h3 outline-none"
                                >
                                    {c.title}
                                </h3>
                                <p className="text-muted">{c.subtitle}</p>
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                className="fi-btn min-h-11 gap-2 rounded-xl border border-border px-4 text-small font-medium hover:border-accent"
                            >
                                <X aria-hidden="true" className="h-4 w-4" />
                                {c.close}
                            </button>
                        </div>

                        <div className="flex flex-col gap-10">
                            {c.providers.map((provider) => (
                                <div key={provider.provider}>
                                    <h4 className="mb-4 flex items-baseline justify-between border-b border-border pb-3 font-mono text-label uppercase tracking-wide text-muted">
                                        <span className="text-text">{provider.provider}</span>
                                        <span className="tabular">
                                            {provider.certifications.length}
                                        </span>
                                    </h4>
                                    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
                                        {provider.certifications.map((cert) => (
                                            <li key={cert.url}>
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        openerRef.current = e.currentTarget
                                                        setLightbox({ src: cert.image, title: cert.name })
                                                    }}
                                                    aria-label={`${cert.name} — ${c.button}`}
                                                    className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-surface-2 transition-colors hover:border-accent"
                                                >
                                                    <img
                                                        src={cert.image}
                                                        alt=""
                                                        width={1200}
                                                        height={900}
                                                        loading="lazy"
                                                        decoding="async"
                                                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-[var(--ease-fi)] motion-safe:group-hover:scale-[1.03]"
                                                    />
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {lightbox && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={lightbox.title}
                    onClick={() => setLightbox(null)}
                    className="motion-safe:animate-in motion-safe:fade-in-0 fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-bg/90 p-6 backdrop-blur-md duration-200"
                >
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={() => setLightbox(null)}
                        className="fi-btn absolute right-4 top-4 size-11 rounded-full border border-border bg-surface hover:border-accent"
                        aria-label={t("certifications.close")}
                    >
                        <X aria-hidden="true" className="h-5 w-5" />
                    </button>
                    <img
                        src={lightbox.src}
                        alt={lightbox.title}
                        width={1600}
                        height={1200}
                        className="max-h-[90vh] max-w-[90vw] rounded-xl object-contain"
                    />
                </div>
            )}
        </>
    )
})
