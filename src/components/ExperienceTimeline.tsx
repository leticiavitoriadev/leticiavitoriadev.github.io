import { Briefcase } from "lucide-react";
import { experiences } from "../data/experience";
import { Chip, Reveal, Section, SectionHeading } from "./ui";

export function ExperienceTimeline() {
  return (
    <Section id="experiencia" tone="blush">
      <SectionHeading
        id="experiencia"
        title="Experiência"
        intro="Uma trajetória que começou no suporte técnico e no ensino de programação e hoje está no desenvolvimento de software e na pesquisa em visão computacional."
      />

      <ol className="relative ml-3 border-l border-rose/70 lg:ml-[calc(33%-1px)]">
        {experiences.map((exp, i) => (
          <li key={`${exp.organization}-${exp.role}`} className="relative pb-12 pl-8 last:pb-0 md:pl-12">
            {/* nó da linha do tempo */}
            <span
              aria-hidden="true"
              className={`absolute -left-[9px] top-6 h-[17px] w-[17px] rounded-full border-[3px] border-blush ${
                exp.current ? "bg-magenta ring-4 ring-pastel" : "bg-dusty/70"
              }`}
            />

            {/* organização e período ao lado esquerdo da linha, em telas largas */}
            <div className="mb-3 lg:absolute lg:right-[calc(100%+2.5rem)] lg:top-5 lg:mb-0 lg:w-[16rem] lg:text-right">
              <p className="font-display text-xl text-ink">{exp.organization}</p>
              <p className="text-sm text-ink-soft">
                {exp.period || (exp.current ? "Atual" : "")}
              </p>
            </div>

            <Reveal delay={i * 0.05}>
              <article className="rounded-2xl bg-petal p-6 shadow-soft ring-1 ring-line transition-shadow duration-300 hover:shadow-lift sm:p-8">
                <header className="mb-4 flex flex-wrap items-center gap-3">
                  <Briefcase size={18} className="text-dusty" aria-hidden="true" />
                  <h3 className="font-sans text-lg font-semibold text-ink">{exp.role}</h3>
                  {exp.current && (
                    <span className="rounded-full bg-magenta/10 px-2.5 py-0.5 text-xs font-semibold text-berry ring-1 ring-magenta/25">
                      Atual
                    </span>
                  )}
                </header>
                <ul className="space-y-2 text-ink-soft">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-1 w-3 shrink-0 rounded-full bg-rose" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                {exp.tags && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tags.map((t) => (
                      <Chip key={t} tone="outline">
                        {t}
                      </Chip>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
