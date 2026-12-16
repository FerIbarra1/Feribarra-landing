import { useEffect, useRef, useState } from "react"
import { Download, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { Logo } from "@/components/logo"
import { useI18n } from "@/i18n/use-i18n"
import { CV } from "@/lib/site"
import { routeFor } from "@/lib/routes"
import type { Route } from "@/lib/routes"
import { cn } from "@/lib/utils"

// Qué enlace de la barra se ilumina según la sección que cruza el centro de la
// pantalla. En la portada los sitios en vivo cuelgan de «Trabajo»; credenciales
// no iluminan nada. En servicios solo «Contacto» sigue al scroll.
const SECTION_TO_LINK: Record<Route["page"], Record<string, string | null>> = {
    home: {
        inicio: null,
        trabajo: "trabajo",
        sitios: "trabajo",
        experiencia: "experiencia",
        stack: "stack",
        credenciales: null,
        contacto: "contacto",
    },
    services: {
        inicio: null,
        sitios: null,
        contacto: "contacto",
    },
}

// `current`: el enlace es la página donde estás (aria-current="page"); el resto
// son anclas dentro de la página o enlaces a la otra.
type NavLink = { id: string; label: string; href: string; current?: boolean }

export function Navigation({ route }: { route: Route }) {
    const [isOpen, setIsOpen] = useState(false)
    const [activeLink, setActiveLink] = useState<string | null>(null)
    const triggerRef = useRef<HTMLButtonElement>(null)
    const panelRef = useRef<HTMLDivElement>(null)
    const { t, lang } = useI18n()
    const cv = CV[lang]

    const sectionToLink = SECTION_TO_LINK[route.page]
    const homePath = routeFor("home", lang).path
    const servicesPath = routeFor("services", lang).path

    const links: NavLink[] =
        route.page === "home"
            ? [
                  { id: "trabajo", label: t("nav.work"), href: "#trabajo" },
                  { id: "experiencia", label: t("nav.experience"), href: "#experiencia" },
                  { id: "stack", label: t("nav.stack"), href: "#stack" },
                  { id: "servicios", label: t("nav.services"), href: servicesPath },
                  { id: "contacto", label: t("nav.contact"), href: "#contacto" },
              ]
            : [
                  { id: "inicio", label: t("nav.start"), href: homePath },
                  { id: "servicios", label: t("nav.services"), href: servicesPath, current: true },
                  { id: "contacto", label: t("nav.contact"), href: "#contacto" },
              ]

    // aria-current es lo que anuncia un lector de pantalla en vez del subrayado.
    useEffect(() => {
        const sections = Object.keys(sectionToLink)
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null)
        if (sections.length === 0) return

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
                if (visible?.target.id) {
                    setActiveLink(sectionToLink[visible.target.id] ?? null)
                }
            },
            { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
        )
        sections.forEach((s) => observer.observe(s))
        return () => observer.disconnect()
    }, [sectionToLink])

    useEffect(() => {
        if (!isOpen) return

        const panel = panelRef.current
        panel?.querySelector<HTMLAnchorElement>("a")?.focus()

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsOpen(false)
                triggerRef.current?.focus()
            }
        }
        const onPointerDown = (e: PointerEvent) => {
            const target = e.target as Node
            if (!panel?.contains(target) && !triggerRef.current?.contains(target)) {
                setIsOpen(false)
            }
        }

        document.addEventListener("keydown", onKeyDown)
        document.addEventListener("pointerdown", onPointerDown)
        return () => {
            document.removeEventListener("keydown", onKeyDown)
            document.removeEventListener("pointerdown", onPointerDown)
        }
    }, [isOpen])

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-[var(--nav-bg)] backdrop-blur-[14px]">
            <nav
                aria-label={t("nav.label")}
                className="container-page flex items-center justify-between gap-3 py-3"
            >
                <a
                    href={route.page === "home" ? "#inicio" : homePath}
                    aria-label={t("nav.home")}
                    className="flex shrink-0 items-center gap-3 rounded-lg"
                >
                    <Logo className="h-[31px] w-14" />
                    <span className="hidden font-semibold tracking-[-0.01em] min-[420px]:inline">
                        fernando<span className="text-accent">.</span>ibarra
                    </span>
                </a>

                <ul className="hidden items-center gap-1 text-small lg:flex">
                    {links.map((link) => {
                        const isActive = link.current || activeLink === link.id
                        return (
                            <li key={link.id}>
                                <a
                                    href={link.href}
                                    aria-current={link.current ? "page" : isActive ? "location" : undefined}
                                    className={cn(
                                        "fi-link relative flex min-h-11 items-center px-3",
                                        isActive ? "text-text" : "text-muted",
                                    )}
                                >
                                    {link.label}
                                    <span
                                        aria-hidden="true"
                                        className={cn(
                                            "absolute inset-x-3 bottom-2 h-px origin-left bg-accent transition-transform duration-300 ease-[var(--ease-out-quiet)]",
                                            isActive ? "scale-x-100" : "scale-x-0",
                                        )}
                                    />
                                </a>
                            </li>
                        )
                    })}
                </ul>

                <div className="flex items-center gap-2">
                    <LanguageToggle route={route} />
                    <ThemeToggle />
                    <Button
                        asChild
                        variant="ink"
                        className="hidden rounded-full px-[18px] min-[480px]:inline-flex"
                    >
                        <a
                            href={cv.href}
                            download={cv.file}
                            aria-label={t("nav.downloadCv")}
                        >
                            <Download aria-hidden="true" className="h-4 w-4" />
                            {t("nav.cv")}
                        </a>
                    </Button>
                    <Button
                        ref={triggerRef}
                        variant="outline"
                        size="icon"
                        className="lg:hidden"
                        aria-label={isOpen ? t("nav.menuClose") : t("nav.menuOpen")}
                        aria-expanded={isOpen}
                        aria-controls="mobile-menu"
                        onClick={() => setIsOpen((v) => !v)}
                    >
                        {isOpen ? (
                            <X aria-hidden="true" className="h-[18px] w-[18px]" />
                        ) : (
                            <Menu aria-hidden="true" className="h-[18px] w-[18px]" />
                        )}
                    </Button>
                </div>
            </nav>

            {/* Panel móvil: se despliega con grid-template-rows, sin animar height. */}
            <div
                id="mobile-menu"
                ref={panelRef}
                data-open={isOpen}
                inert={!isOpen}
                className="fold lg:hidden"
            >
                <div>
                    <ul className="container-page flex flex-col gap-1 border-t border-border pb-4 pt-3">
                        {links.map((link) => (
                            <li key={link.id}>
                                <a
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    aria-current={
                                        link.current ? "page" : activeLink === link.id ? "location" : undefined
                                    }
                                    className={cn(
                                        "flex min-h-12 items-center rounded-xl px-3 text-body transition-colors hover:bg-surface-2",
                                        link.current || activeLink === link.id ? "text-text" : "text-muted",
                                    )}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a
                                href={cv.href}
                                download={cv.file}
                                onClick={() => setIsOpen(false)}
                                className="flex min-h-12 items-center gap-2 rounded-xl px-3 text-body font-medium text-accent transition-colors hover:bg-surface-2"
                            >
                                <Download aria-hidden="true" className="h-4 w-4" />
                                {t("nav.downloadCv")}
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    )
}
