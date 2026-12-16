import { ArrowUpRight } from "lucide-react"
import { useI18n } from "@/i18n/use-i18n"
import { Reveal } from "@/components/reveal"
import { SectionHeader } from "@/components/section-header"
import pstextil from "@/assets/projects/pstextil.jpg"
import votometrica from "@/assets/projects/votometrica.jpg"
import videoremixes from "@/assets/projects/videoremixes.jpg"
import wfacturas from "@/assets/projects/wfacturas.jpg"
import realdeal from "@/assets/projects/realdeal.jpg"
import entrify from "@/assets/projects/entrify.jpg"

// Capturas reales de los sitios en vivo, 1200×750 (16:10).
const captures: Record<string, string> = {
    pstextil,
    votometrica,
    videoremixes,
    wfacturas,
    realdeal,
    entrify,
}

export function LiveSitesSection({ label }: { label?: string }) {
    const { dict } = useI18n()
    const s = dict.sites

    return (
        <section
            id="sitios"
            aria-labelledby="sitios-title"
            className="container-page pb-10 pt-20"
        >
            <SectionHeader
                label={label ?? s.label}
                title={s.title}
                headingId="sitios-title"
                size="md"
                className="mb-8"
            />

            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
                {s.items.map((site, i) => (
                    <Reveal as="li" key={site.id} index={i}>
                        <a
                            href={site.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fi-card group flex h-full flex-col overflow-hidden rounded-[18px]"
                        >
                            <div className="aspect-[16/10] overflow-hidden bg-surface-2">
                                <img
                                    src={captures[site.id]}
                                    alt={`${s.captureAlt} ${site.name}`}
                                    width={1200}
                                    height={750}
                                    loading="lazy"
                                    decoding="async"
                                    className="block h-full w-full object-cover transition-transform duration-[600ms] ease-[var(--ease-fi)] motion-safe:group-hover:scale-[1.04]"
                                />
                            </div>
                            <div className="flex flex-col gap-1 px-[18px] pb-[18px] pt-4">
                                <span className="flex items-center justify-between gap-3 font-semibold">
                                    {site.name}
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-4 w-4 shrink-0 text-muted transition-[transform,color] duration-300 group-hover:text-accent motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                                    />
                                </span>
                                <span className="text-[13.5px] leading-normal text-muted">
                                    {site.desc}
                                </span>
                                <span className="sr-only-fi">{s.opens}</span>
                            </div>
                        </a>
                    </Reveal>
                ))}
            </ul>
        </section>
    )
}
