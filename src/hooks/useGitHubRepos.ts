import { useEffect, useState } from "react";
import { fetchRepos, GitHubError } from "../lib/github";
import type { RepoWithLanguages } from "../types";

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; repos: RepoWithLanguages[] }
  | { status: "error"; message: string };

/** Busca os repositórios públicos de `username`. Com usuário vazio, fica em "idle". */
export function useGitHubRepos(username: string) {
  const [state, setState] = useState<State>(username ? { status: "loading" } : { status: "idle" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!username) {
      setState({ status: "idle" });
      return;
    }
    const ctrl = new AbortController();
    setState({ status: "loading" });
    fetchRepos(username, ctrl.signal)
      .then((repos) => setState({ status: "ready", repos }))
      .catch((e: unknown) => {
        if ((e as Error).name === "AbortError") return;
        setState({
          status: "error",
          message: e instanceof GitHubError ? e.message : "Não foi possível carregar os repositórios.",
        });
      });
    return () => ctrl.abort();
  }, [username, attempt]);

  return { state, retry: () => setAttempt((n) => n + 1) };
}
