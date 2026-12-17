import { Fragment } from "react";
import { BookOpen, FlaskConical, ArrowUpRight } from "lucide-react";
import { academicActivities, authorName, proceedingsUrl, publications } from "../data/publications";
import { ButtonLink, Reveal, Section, SectionHeading } from "./ui";

/** Lista de autores com o nome da Letícia em destaque. */
function Authors({ list }: { list: string }) {
  const names = list.split(",").map((n) => n.trim());
  return (
    <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
      {names.map((n, i) => (
        <Fragment key={n}>
          {n === authorName ? <span className="font-semibold text-berry">{n}</span> : n}
          {i < names.length - 1 && ", "}
        </Fragment>
      ))}
    </p>
  );
}

export function PublicationsSection() {
  return (
    <Section id="publicacoes" tone="blush">
      <SectionHeading
        id="publicacoes"
        title="Publicações"
        intro="Artigos completos publicados nos Anais do XXIV Simpósio Brasileiro de Jogos e Entretenimento Digital (SBGames 2025), sobre jogos digitais aplicados à saúde."
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <Reveal>
          <div className="rounded-[1.75rem] bg-petal p-7 ring-1 ring-line lg:sticky lg:top-24">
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
            <a
              href={proceedingsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-berry underline-offset-4 hover:underline"
            >
              Ver os anais completos
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="grid gap-5">
          {publications.map((pub, i) => (
            <Reveal key={pub.url || i} delay={i * 0.05}>
              <article className="group rounded-2xl bg-petal p-6 shadow-soft ring-1 ring-line transition-shadow duration-300 hover:shadow-lift sm:p-8">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-pastel/55 px-3 py-1 text-sm font-medium text-ink">
                    <BookOpen size={15} className="text-berry" aria-hidden="true" />
                    {pub.event}
                  </span>
                  {pub.track && <span className="text-sm text-ink-soft">{pub.track}</span>}
                </div>
                <h3 className={`mt-5 text-2xl leading-snug sm:text-[1.65rem] ${pub.title ? "text-ink" : "text-ink-soft"}`}>
                  {pub.title || "Trabalho publicado nos anais do SBGames"}
                </h3>
                {pub.authors && <Authors list={pub.authors} />}
                <div className="mt-6">
                  <ButtonLink href={pub.url} external variant="secondary" disabledLabel="Link em breve" className="!px-4 !py-2.5 text-sm">
                    Ler o artigo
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
