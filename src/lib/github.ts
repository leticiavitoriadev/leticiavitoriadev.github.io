import type { GitHubRepo, RepoWithLanguages } from "../types";

/**
 * Integração com a API pública do GitHub (sem token).
 * Limite da API sem autenticação: 60 requisições/hora por IP do visitante.
 * Por isso: 1 chamada para a lista + no máximo MAX_LANGUAGE_CALLS para linguagens,
 * e o resultado fica em cache no sessionStorage por 30 minutos.
 */
const API = "https://api.github.com";
const CACHE_TTL_MS = 30 * 60 * 1000;
const MAX_LANGUAGE_CALLS = 24;

export class GitHubError extends Error {
  constructor(
    message: string,
    public kind: "not-found" | "rate-limit" | "network" | "unknown",
  ) {
    super(message);
  }
}

function readCache(key: string): RepoWithLanguages[] | null {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const { at, data } = JSON.parse(raw) as { at: number; data: RepoWithLanguages[] };
    return Date.now() - at < CACHE_TTL_MS ? data : null;
  } catch {
    return null;
  }
}

function writeCache(key: string, data: RepoWithLanguages[]) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* armazenamento indisponível: segue sem cache */
  }
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { headers: { Accept: "application/vnd.github+json" }, signal });
  } catch (e) {
    if ((e as Error).name === "AbortError") throw e;
    throw new GitHubError("Não foi possível conectar ao GitHub.", "network");
  }
  if (res.status === 404) throw new GitHubError("Usuário do GitHub não encontrado.", "not-found");
  if (res.status === 403 || res.status === 429)
    throw new GitHubError("Limite de consultas do GitHub atingido. Tente de novo em alguns minutos.", "rate-limit");
  if (!res.ok) throw new GitHubError(`GitHub respondeu com erro ${res.status}.`, "unknown");
  return (await res.json()) as T;
}

/** Ordena linguagens por bytes de código, da principal para a secundária. */
export function rankLanguages(bytes: Record<string, number>): string[] {
  return Object.entries(bytes)
    .sort((a, b) => b[1] - a[1])
    .map(([lang]) => lang);
}

export async function fetchRepos(username: string, signal?: AbortSignal): Promise<RepoWithLanguages[]> {
  const cacheKey = `gh-repos:${username.toLowerCase()}`;
  const cached = readCache(cacheKey);
  if (cached) return cached;

  const repos = await getJson<GitHubRepo[]>(
    `${API}/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed&type=owner`,
    signal,
  );

  const own = repos.filter((r) => !r.fork);
  const withLanguages = await Promise.all(
    own.map(async (repo, i): Promise<RepoWithLanguages> => {
      const fallback = repo.language ? [repo.language] : [];
      if (i >= MAX_LANGUAGE_CALLS) return { ...repo, languages: fallback };
      try {
        const bytes = await getJson<Record<string, number>>(repo.languages_url, signal);
        const ranked = rankLanguages(bytes);
        return { ...repo, languages: ranked.length ? ranked : fallback };
      } catch (e) {
        if ((e as Error).name === "AbortError") throw e;
        return { ...repo, languages: fallback };
      }
    }),
  );

  writeCache(cacheKey, withLanguages);
  return withLanguages;
}
