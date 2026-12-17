import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, RefreshCw, SlidersHorizontal, Sparkles } from "lucide-react";
import { profile } from "../data/profile";
import { featuredRepos, hiddenRepos, manualProjects } from "../data/projects";
import { useGitHubRepos } from "../hooks/useGitHubRepos";
import type { ProjectArt as ArtKind, RepoWithLanguages } from "../types";
import { GitHubIcon } from "./BrandIcons";
import { ProjectArt } from "./ProjectArt";
import { ButtonLink, Chip, Reveal, Section, SectionHeading } from "./ui";

/** Item unificado: projeto manual (com ou sem repositório vinculado) ou repositório do GitHub. */
interface Item {
  key: string;
  title: string;
  description: string;
  context?: string;
  techs: string[];
  url: string;
  homepage?: string;
  stars?: number;
  art?: ArtKind;
  featured: boolean;
  source: "manual" | "github";
}

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

const langColor: Record<string, string> = {
  Python: "#3572A5",
  Java: "#B07219",
  C: "#555555",
  "C++": "#F34B7D",
  JavaScript: "#E2C72E",
  TypeScript: "#3178C6",
  HTML: "#E34C26",
  CSS: "#663399",
  Verilog: "#B2B7F8",
  SystemVerilog: "#DAE1C2",
  VHDL: "#ADB2CB",
  "Jupyter Notebook": "#DA5B0B",
  Shell: "#89E051",
};

/** Transforma "nome-do-repo_v2" em "Nome do repo v2". */
function prettyName(name: string) {
  const s = name.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function buildItems(repos: RepoWithLanguages[]): Item[] {
  const visible = repos.filter((r) => !hiddenRepos.some((h) => same(h, r.name)));
  const linked = new Set<number>();

  const manual: Item[] = manualProjects.map((p) => {
    const repo = p.repo ? visible.find((r) => same(r.name, p.repo!)) : undefined;
    if (repo) linked.add(repo.id);
    const techs = [...p.technologies];
    repo?.languages.slice(0, 3).forEach((l) => {
      if (!techs.some((t) => same(t, l))) techs.push(l);
    });
    return {
      key: `m-${p.id}`,
      title: p.title,
      description: p.summary,
      context: p.context,
      techs,
      url: repo?.html_url ?? p.url ?? "",
      homepage: repo?.homepage || undefined,
      stars: repo?.stargazers_count,
      art: p.art,
      featured: !!p.featured,
      source: "manual",
    };
  });

  const fromGitHub: Item[] = visible
    .filter((r) => !linked.has(r.id) && !r.archived)
    .map((r) => ({
      key: `g-${r.id}`,
      title: prettyName(r.name),
      description: r.description ?? "",
      techs: r.languages.slice(0, 4),
      url: r.html_url,
      homepage: r.homepage || undefined,
      stars: r.stargazers_count,
      featured: featuredRepos.some((f) => same(f, r.name)),
      source: "github",
    }));

  return [...manual, ...fromGitHub];
}

/* ---------------- cards ---------------- */

function Stars({ n }: { n?: number }) {
  if (n === undefined) return null;
  return (
    <span className="inline-flex items-center gap-1 text-sm text-ink-soft" aria-label={`${n} estrelas no GitHub`}>
      <Star size={15} className="text-dusty" aria-hidden="true" />
      {n}
    </span>
  );
}

function RepoButton({ item }: { item: Item }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <ButtonLink href={item.url} external variant="secondary" disabledLabel="Repositório em breve" className="!px-4 !py-2.5 text-sm">
        <GitHubIcon size={16} />
        Ver repositório
      </ButtonLink>
      {item.homepage && (
        <ButtonLink href={item.homepage} external variant="ghost" className="!px-3 !py-2.5 text-sm">
          Ver online
        </ButtonLink>
      )}
    </div>
  );
}

function FeatureCard({ item, large }: { item: Item; large?: boolean }) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-petal shadow-soft ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${
        large ? "lg:flex-row" : ""
      }`}
    >
      {item.art && (
        <div className={`overflow-hidden ${large ? "lg:w-[55%]" : ""}`}>
          <ProjectArt
            kind={item.art}
            className={`block aspect-[16/9] h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${large ? "lg:aspect-auto" : ""}`}
          />
        </div>
      )}
      <div className={`flex flex-1 flex-col p-6 sm:p-7 ${large ? "lg:p-10" : ""}`}>
        <div className="mb-3 flex items-start justify-between gap-4">
          <h3 className={`font-medium leading-tight text-ink ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{item.title}</h3>
          <Stars n={item.stars} />
        </div>
        <p className="text-ink-soft">{item.description}</p>
        {item.context && <p className="mt-2 text-sm text-berry">{item.context}</p>}
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias">
          {item.techs.map((t) => (
            <li key={t}>
              <Chip>{t}</Chip>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-7">
          <RepoButton item={item} />
        </div>
      </div>
    </article>
  );
}

function RepoCard({ item }: { item: Item }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl bg-petal p-6 ring-1 ring-line transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft hover:ring-rose">
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="font-sans text-[1.05rem] font-semibold leading-snug text-ink">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 focus-visible:outline-none group-focus-within:text-berry"
          >
            {item.title}
          </a>
        </h3>
        <Stars n={item.stars} />
      </div>
      <p className="text-[0.95rem] text-ink-soft">{item.description || "Repositório sem descrição no GitHub."}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5">
        {item.techs.map((t) => (
          <span key={t} className="inline-flex items-center gap-1.5 text-sm text-ink">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: langColor[t] ?? "#D77A9B" }} />
            {t}
          </span>
        ))}
        <GitHubIcon size={16} className="ml-auto text-ink-soft transition-colors group-hover:text-berry" />
      </div>
    </article>
  );
}

function SkeletonCard() {
  return (
    <div className="h-44 animate-pulse rounded-2xl bg-blush ring-1 ring-line" aria-hidden="true">
      <div className="m-6 h-4 w-1/2 rounded bg-pastel/70" />
      <div className="mx-6 h-3 w-4/5 rounded bg-pastel/50" />
      <div className="mx-6 mt-2 h-3 w-3/5 rounded bg-pastel/50" />
    </div>
  );
}

/* ---------------- seção ---------------- */

const gridMotion = {
  layout: true,
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.98 },
  transition: { duration: 0.25 },
} as const;

export function ProjectsSection() {
  const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
  // `?github=usuario` permite testar a integração sem editar o código.
  const username = params?.get("github") || profile.githubUsername;
  const { state, retry } = useGitHubRepos(username);
  const [filter, setFilter] = useState<string>("Todos");

  const items = useMemo(() => buildItems(state.status === "ready" ? state.repos : []), [state]);

  const techs = useMemo(() => {
    const count = new Map<string, number>();
    items.forEach((i) => i.techs.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return [...count.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 14).map(([t]) => t);
  }, [items]);

  const matches = (i: Item) => filter === "Todos" || i.techs.some((t) => same(t, filter));
  const featured = items.filter((i) => i.featured && matches(i));
  const others = items.filter((i) => !i.featured && i.source === "manual" && matches(i));
  const repos = items.filter((i) => !i.featured && i.source === "github" && matches(i));
  const nothing = featured.length + others.length + repos.length === 0;
  const githubProfile = profile.links.github || (username ? `https://github.com/${username}` : "");

  return (
    <Section id="projetos" tone="petal">
      <SectionHeading
        id="projetos"
        title="Projetos"
        intro="Visão computacional, lógica digital em FPGA, firmware para STM32 e aplicações web. Filtre por tecnologia e abra o código."
      />

      {/* filtros */}
      <Reveal className="mb-12">
        <div className="flex items-center gap-2 text-sm text-ink-soft">
          <SlidersHorizontal size={16} aria-hidden="true" />
          <span id="filtro-label">Filtrar por tecnologia</span>
        </div>
        <div role="group" aria-labelledby="filtro-label" className="mt-3 flex flex-wrap gap-2">
          {["Todos", ...techs].map((t) => {
            const on = filter === t;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(t)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  on ? "text-petal" : "bg-blush text-ink ring-1 ring-line hover:ring-dusty"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{t}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {nothing && (
        <div className="rounded-2xl border border-dashed border-rose bg-blush/50 p-10 text-center">
          <p className="text-ink">Nenhum projeto com {filter} por enquanto.</p>
          <button type="button" onClick={() => setFilter("Todos")} className="mt-4 font-semibold text-berry underline-offset-4 hover:underline">
            Mostrar todos os projetos
          </button>
        </div>
      )}

      {/* destaques */}
      {featured.length > 0 && (
        <div className="mb-16">
          <h3 className="mb-6 flex items-center gap-2 font-sans text-base font-semibold text-ink">
            <Sparkles size={17} className="text-dusty" aria-hidden="true" />
            Em destaque
          </h3>
          <motion.div layout className="grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {featured.map((item, i) => (
                <motion.div key={item.key} {...gridMotion} className={i === 0 ? "md:col-span-2" : ""}>
                  {item.art ? <FeatureCard item={item} large={i === 0} /> : <RepoCard item={item} />}
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      )}

      {others.length > 0 && (
        <div className="mb-16">
          <h3 className="mb-6 font-sans text-base font-semibold text-ink">Outros projetos</h3>
          <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {others.map((item) => (
                <motion.div key={item.key} {...gridMotion}>
                  <FeatureCard item={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      )}

      {/* repositórios do GitHub */}
      {state.status !== "idle" && (
        <div>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h3 className="flex items-center gap-2 font-sans text-base font-semibold text-ink">
              <GitHubIcon size={17} className="text-dusty" />
              Repositórios no GitHub
            </h3>
            {githubProfile && (
              <a href={githubProfile} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-berry underline-offset-4 hover:underline">
                Ver perfil completo
              </a>
            )}
          </div>

          {state.status === "loading" && (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Carregando repositórios">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          )}

          {state.status === "error" && (
            <div role="alert" className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-blush p-6 ring-1 ring-line">
              <p className="text-ink">{state.message}</p>
              <div className="flex flex-wrap gap-2">
              {githubProfile && (
                <ButtonLink href={githubProfile} external variant="secondary" className="!px-4 !py-2.5 text-sm">
                  <GitHubIcon size={15} />
                  Abrir perfil no GitHub
                </ButtonLink>
              )}
              <button
                type="button"
                onClick={retry}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-petal transition-colors hover:bg-berry"
              >
                <RefreshCw size={15} aria-hidden="true" />
                Tentar de novo
              </button>
              </div>
            </div>
          )}

          {state.status === "ready" && repos.length > 0 && (
            <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {repos.map((item) => (
                  <motion.div key={item.key} {...gridMotion} className="relative">
                    <RepoCard item={item} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {state.status === "ready" && repos.length === 0 && filter === "Todos" && (
            <p className="text-ink-soft">Todos os repositórios públicos já aparecem nos projetos acima.</p>
          )}
        </div>
      )}

      {state.status === "idle" && import.meta.env.DEV && (
        <p className="mt-4 rounded-xl border border-dashed border-rose p-4 text-sm text-ink-soft">
          Modo de desenvolvimento: preencha <code>githubUsername</code> em <code>src/data/profile.ts</code> para carregar os
          repositórios automaticamente.
        </p>
      )}
    </Section>
  );
}
