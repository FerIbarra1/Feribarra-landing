import { Button } from "@/components/ui/button"
import { useI18n } from "@/i18n/use-i18n"
import { cn } from "@/lib/utils"

/** «ES / EN» — la lengua activa en tinta, la otra apagada. */
export function LanguageToggle() {
    const { lang, toggle, t } = useI18n()

    return (
        <Button
            variant="outline"
            onClick={toggle}
            aria-label={t("nav.langSwitch")}
            className="rounded-full px-3.5 font-mono text-label tracking-normal"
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
        </Button>
    )
}
