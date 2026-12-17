import { GraduationCap, Gamepad2 } from "lucide-react";
import { education } from "../data/education";
import { Reveal, Section, SectionHeading } from "./ui";

export function EducationSection() {
  const [main, ...others] = education;
  return (
    <Section id="formacao" tone="petal">
      <SectionHeading id="formacao" title="Formação" />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <Reveal>
          <article className="relative h-full overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-blush via-petal to-pastel/50 p-7 ring-1 ring-line sm:p-10">
            <GraduationCap aria-hidden="true" className="absolute -right-6 -top-6 h-40 w-40 text-pastel/70" strokeWidth={1} />
            <p className="relative text-sm font-medium text-berry">{main.level}</p>
            <h3 className="relative mt-2 text-4xl font-medium leading-tight text-ink sm:text-5xl">{main.course}</h3>
            <p className="relative mt-3 text-lg text-ink-soft">
              {main.institution}
              {main.period && <span> · {main.period}</span>}
            </p>

            {main.focusAreas && (
              <div className="relative mt-10">
                <h4 className="mb-4 text-sm font-medium text-ink-soft">Áreas de destaque</h4>
                <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                  {main.focusAreas.map((area) => (
                    <li key={area} className="flex items-center gap-3 border-t border-rose/50 pt-3 font-medium text-ink">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-dusty" />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        </Reveal>

        {others.map((ed) => (
          <Reveal key={ed.course} delay={0.08}>
            <article className="flex h-full flex-col rounded-[1.75rem] bg-petal p-7 shadow-soft ring-1 ring-line sm:p-8">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-pastel/60 text-berry">
                <Gamepad2 size={22} aria-hidden="true" />
              </span>
              <p className="mt-6 text-sm font-medium text-berry">{ed.level}</p>
              <h3 className="mt-1 text-3xl font-medium text-ink">{ed.course}</h3>
              {(ed.institution || ed.period) && (
                <p className="mt-2 text-ink-soft">{[ed.institution, ed.period].filter(Boolean).join(" · ")}</p>
              )}
              {ed.note && <p className="mt-auto pt-6 text-ink-soft">{ed.note}</p>}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
