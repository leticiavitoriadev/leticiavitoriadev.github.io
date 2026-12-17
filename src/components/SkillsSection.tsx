import { skillGroups } from "../data/skills";
import { Reveal, Section, SectionHeading } from "./ui";

export function SkillsSection() {
  return (
    <Section id="habilidades" tone="blush">
      <SectionHeading
        id="habilidades"
        title="Habilidades"
        intro="Tecnologias e competências que uso no laboratório, na graduação e nos projetos pessoais."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map(({ title, icon: Icon, items }, i) => (
          <Reveal
            key={title}
            delay={(i % 3) * 0.06}
            className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}
          >
            <article className="group h-full rounded-2xl bg-petal p-6 ring-1 ring-line transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-pastel/60 text-berry transition-colors duration-300 group-hover:bg-dusty group-hover:text-petal">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="font-sans text-[1.05rem] font-semibold leading-snug text-ink">{title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg bg-blush px-3 py-1.5 text-[0.92rem] text-ink ring-1 ring-line/70"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
