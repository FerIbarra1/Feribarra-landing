import { useI18n } from "@/i18n/use-i18n";
import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";

export function ExperienceSection() {
  const { dict } = useI18n();
  const e = dict.experience;

  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-title"
      className="container-page pb-10 pt-[100px]"
    >
      <SectionHeader
        label={e.label}
        title={e.title}
        headingId="experiencia-title"
        className="mb-10"
      />

      <ol className="border-t border-border">
        {e.items.map((job, i) => (
          <Reveal
            as="li"
            key={`${job.company}-${job.period}`}
            index={i}
            className="flex flex-wrap gap-x-10 gap-y-4 border-b border-border py-7"
          >
            <div className="tabular flex-[0_0_200px] font-mono text-label leading-[1.8] tracking-normal text-muted">
              {job.period}
            </div>
            <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-0.5">
              <h3 className="text-[1.375rem] font-semibold leading-snug tracking-[-0.02em]">
                {job.company}
              </h3>
              <p className="text-[0.9375rem] text-accent">{job.role}</p>
            </div>
            <div className="flex min-w-0 flex-[2_1_380px] flex-col gap-3">
              <p className="text-muted">{job.summary}</p>
              <p className="font-mono text-[12.5px] leading-relaxed text-muted">
                {job.tech}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
