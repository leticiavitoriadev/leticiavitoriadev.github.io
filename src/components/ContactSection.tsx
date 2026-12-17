import { useState } from "react";
import { Mail, Download, MessageCircleHeart, Copy, Check } from "lucide-react";
import { profile } from "../data/profile";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./BrandIcons";
import { ButtonLink, Reveal } from "./ui";

export function ContactSection() {
  const { links, resumeUrl } = profile;
  const mailto = links.email ? `mailto:${links.email}` : "";
  const [copied, setCopied] = useState(false);

  const channels = [
    { label: "GitHub", hint: "Código e repositórios", href: links.github, icon: <GitHubIcon size={22} />, external: true },
    { label: "LinkedIn", hint: "Trajetória profissional", href: links.linkedin, icon: <LinkedInIcon size={22} />, external: true },
    { label: "E-mail", hint: links.email || "Endereço a configurar", href: mailto, icon: <Mail size={22} />, external: false },
    { label: "Instagram", hint: "Perfil profissional", href: links.instagram, icon: <InstagramIcon size={22} />, external: true },
  ];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* área de transferência indisponível */
    }
  };

  return (
    <section id="contato" aria-labelledby="contato-title" className="relative overflow-hidden bg-petal py-24 md:py-32">
      <div aria-hidden="true" className="dot-grid absolute inset-x-0 top-0 h-96 opacity-60" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="rounded-[2rem] bg-gradient-to-br from-pastel/70 via-blush to-petal p-8 ring-1 ring-line sm:p-14">
          <h2 id="contato-title" className="max-w-3xl text-[2.75rem] font-medium leading-[1.02] tracking-[-0.015em] text-ink sm:text-7xl">
            Vamos conversar?
          </h2>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">
            Para conversar sobre desenvolvimento de software, visão computacional ou projetos de pesquisa, escreva
            para mim ou baixe meu currículo.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href={mailto} disabledLabel={<><MessageCircleHeart size={18} aria-hidden="true" />Vamos conversar?</>}>
              <MessageCircleHeart size={18} aria-hidden="true" />
              Vamos conversar?
            </ButtonLink>
            <ButtonLink
              href={resumeUrl}
              download="Curriculo-Leticia-Vitoria-Souza.pdf"
              variant="secondary"
              disabledLabel={<><Download size={18} aria-hidden="true" />Currículo em breve</>}
            >
              <Download size={18} aria-hidden="true" />
              Baixar currículo (PDF)
            </ButtonLink>
            {links.email && (
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-berry transition-colors hover:bg-pastel/50"
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span aria-live="polite">{copied ? "E-mail copiado" : "Copiar e-mail"}</span>
              </button>
            )}
          </div>
        </Reveal>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => {
            const body = (
              <>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blush text-berry ring-1 ring-line transition-colors duration-300 group-hover:bg-dusty group-hover:text-petal">
                  {c.icon}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-ink">{c.label}</span>
                  <span className="block truncate text-sm text-ink-soft">{c.href ? c.hint : "Link a configurar"}</span>
                </span>
              </>
            );
            return (
              <li key={c.label}>
                {c.href ? (
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 rounded-2xl bg-petal p-5 ring-1 ring-line transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft hover:ring-rose"
                  >
                    {body}
                  </a>
                ) : (
                  <span aria-disabled="true" title="Link ainda não configurado" className="flex cursor-not-allowed items-center gap-4 rounded-2xl border border-dashed border-rose bg-petal p-5 text-ink-soft">
                    {body}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
