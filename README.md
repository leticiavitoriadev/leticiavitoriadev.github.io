# Portfólio — Letícia Vitória Souza

Site de portfólio em React + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide, com Vite.
Direção visual: **Soft Pink Minimalist** (fundos blush e off-white, tipografia grafite, detalhes em rosa queimado).

## Rodar

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # gera dist/ para publicar (Vercel, Netlify, GitHub Pages…)
npm run build:single # gera dist-single/index.html, um arquivo único com tudo embutido
```

Requer Node 20 ou mais recente.

## Publicação (GitHub Pages)

O arquivo `.github/workflows/deploy.yml` compila e publica o site a cada `git push` na branch `main`.
Para atualizar o site depois de editar algo:

```powershell
git add .
git commit -m "Atualiza portfólio"
git push
```

Em 1 a 3 minutos a nova versão aparece em https://leticiavitoriadev.github.io.

## Onde editar o conteúdo

Todo o conteúdo fica em `src/data/`, separado dos componentes:

| Arquivo | O que contém |
|---|---|
| `profile.ts` | nome, títulos, texto "Sobre mim", **usuário do GitHub**, **links de contato**, **currículo** |
| `experience.ts` | linha do tempo profissional (preencha `period` quando quiser mostrar datas) |
| `education.ts` | formação acadêmica e técnica |
| `skills.ts` | habilidades por categoria (sem níveis de proficiência) |
| `projects.ts` | projetos manuais, destaques e repositórios ocultos |
| `publications.ts` | os quatro trabalhos do SBGames 2025 (título, autores, link) |

### Checklist do que falta preencher

- [ ] `profile.githubUsername` — ativa a busca automática dos repositórios
- [ ] `profile.links.github`, `linkedin`, `email`, `instagram`
- [ ] Currículo: coloque `curriculo.pdf` em `public/` e escreva `resumeUrl: "curriculo.pdf"`
- [ ] `projects.ts`: em cada projeto, o nome do repositório em `repo` (ou um link em `url`)
- [ ] `publications.ts`: título, autores e link de cada trabalho
- [ ] Datas (`period`) em `experience.ts` e `education.ts`, se quiser exibi-las

Enquanto um link estiver vazio, o botão correspondente aparece desativado: o site nunca mostra um link quebrado nem informação inventada.

## Foto

O retrato fica em `src/assets/leticia.jpg` (proporção 4:5). Para trocar, substitua o arquivo.

## Banner do LinkedIn

`extras/banner-linkedin/banner.html` é a fonte do banner (1584 × 396 px, o tamanho recomendado pelo LinkedIn). Abra no navegador para editar e exporte uma captura do tamanho exato.

## Integração com o GitHub

`src/lib/github.ts` usa a API pública, **sem token** (nada sensível vai para o navegador):

- busca os repositórios públicos do usuário (forks ficam de fora);
- mostra nome, descrição, estrelas e as linguagens ordenadas por volume de código;
- vincula automaticamente um projeto manual ao repositório cujo nome esteja em `repo`;
- `featuredRepos` destaca repositórios; `hiddenRepos` esconde;
- filtros por tecnologia combinam as tecnologias dos projetos manuais e as linguagens do GitHub;
- cache de 30 minutos no `sessionStorage` e estados de carregamento, erro e "tentar de novo".

A API sem autenticação permite 60 consultas por hora por visitante; o site faz no máximo 25 por visita (e nenhuma enquanto o cache vale).

Para testar sem editar o código, abra o site com `?github=algum-usuario` no endereço.

## Estrutura

```
src/
  components/   Navbar, Hero, About, ExperienceTimeline, EducationSection,
                SkillsSection, ProjectsSection, ProjectArt, PublicationsSection,
                ContactSection, Footer, ui (Section, Reveal, ButtonLink, Chip)
  data/         conteúdo editável
  hooks/        useGitHubRepos
  lib/          github.ts (cliente da API)
  types.ts
  index.css     tokens de cor e tipografia (@theme do Tailwind)
```

## Acessibilidade e desempenho

Link "Pular para o conteúdo", foco visível, `aria-current` no menu, `aria-pressed` nos filtros, menu mobile fecha com Esc, animações respeitam "reduzir movimento" do sistema, contraste AA nos textos. Fontes (Bodoni Moda e Hanken Grotesk) empacotadas localmente, sem requisições a serviços externos além da API do GitHub.
