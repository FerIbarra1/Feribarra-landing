import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { MetricsSection } from "@/components/metrics-section"
import { WorkSection } from "@/components/work-section"
import { LiveSitesSection } from "@/components/live-sites-section"
import { ExperienceSection } from "@/components/experience-section"
import { StackSection } from "@/components/stack-section"
import { CredentialsSection } from "@/components/credentials-section"
import { ContactSection } from "@/components/contact-section"
import { FooterSection } from "@/components/footer-section"
import { useI18n } from "@/i18n/use-i18n"
import type { Route } from "@/lib/routes"

export default function HomePage({ route }: { route: Route }) {
    const { t } = useI18n()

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
                <HeroSection />
                <MetricsSection />
                <WorkSection />
                <LiveSitesSection />
                <ExperienceSection />
                <StackSection />
                <CredentialsSection />
                <ContactSection />
            </main>
            <FooterSection />
        </>
    )
}
