import { BookOpen, FlaskConical, ArrowUpRight } from "lucide-react";
import { academicActivities, publications } from "../data/publications";
import { ButtonLink, Reveal, Section, SectionHeading } from "./ui";

export function PublicationsSection() {
  return (
    <Section id="publicacoes" tone="blush">
      <SectionHeading
        id="publicacoes"
        title="Publicações"
        intro="Produção acadêmica e participação em pesquisa e desenvolvimento tecnológico."
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <Reveal>
          <div className="rounded-[1.75rem] bg-petal p-7 ring-1 ring-line">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-pastel/60 text-berry">
              <FlaskConical size={22} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl font-medium text-ink">Atividades acadêmicas</h3>
            <ul className="mt-5 space-y-4 text-ink-soft">
              {academicActivities.map((a) => (
                <li key={a} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7em] h-1 w-3 shrink-0 rounded-full bg-rose" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {publications.map((pub, i) => (
            <Reveal key={i} delay={(i % 2) * 0.06}>
              <article className="flex h-full flex-col rounded-2xl bg-petal p-6 shadow-soft ring-1 ring-line transition-shadow duration-300 hover:shadow-lift">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-pastel/55 px-3 py-1 text-sm font-medium text-ink">
                    <BookOpen size={15} className="text-berry" aria-hidden="true" />
                    {pub.event}
                  </span>
                  <span className="text-sm text-ink-soft">{pub.year}</span>
                </div>
                <h3 className={`mt-5 text-xl leading-snug ${pub.title ? "text-ink" : "text-ink-soft"}`}>
                  {pub.title || "Trabalho publicado nos anais do SBGames"}
                </h3>
                {pub.authors && <p className="mt-2 text-sm text-ink-soft">{pub.authors}</p>}
                <div className="mt-auto pt-6">
                  <ButtonLink href={pub.url} external variant="secondary" disabledLabel="Link em breve" className="!px-4 !py-2.5 text-sm">
                    Ler publicação
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </ButtonLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
