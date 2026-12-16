import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/i18n/use-i18n"
import { alternateRoute } from "@/lib/routes"
import type { Route } from "@/lib/routes"
import { cn } from "@/lib/utils"

/**
 * «ES / EN» — la lengua activa en tinta, la otra apagada. Es un enlace real a la
 * misma página en el otro idioma (cada idioma tiene su URL), así los buscadores
 * y los bots descubren las dos versiones.
 */
export function LanguageToggle({ route }: { route: Route }) {
    const { lang, t } = useI18n()
    const target = alternateRoute(route)

    // Conserva la sección en la que estás: /#stack → /en/#stack. Se lee ya montado
    // para que el HTML pre-renderizado y la primera hidratación coincidan.
    const [hash, setHash] = useState("")
    useEffect(() => {
        const sync = () => setHash(window.location.hash)
        sync()
        window.addEventListener("hashchange", sync)
        return () => window.removeEventListener("hashchange", sync)
    }, [])

    return (
        <Button
            asChild
            variant="outline"
            className="rounded-full px-3.5 font-mono text-label tracking-normal"
        >
            <a
                href={`${target.path}${hash}`}
                hrefLang={target.lang}
                lang={target.lang}
                aria-label={t("nav.langSwitch")}
            >
                <span lang="es" className={cn(lang === "es" ? "text-text" : "text-muted")}>
                    ES
                </span>
                <span aria-hidden="true" className="text-muted/60">
                    /
                </span>
                <span lang="en" className={cn(lang === "en" ? "text-text" : "text-muted")}>
                    EN
                </span>
            </a>
        </Button>
    )
}
