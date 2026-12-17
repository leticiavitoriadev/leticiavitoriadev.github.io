import { ArrowUp } from "lucide-react";
import { profile } from "../data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line bg-blush">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-10 text-sm text-ink-soft sm:flex-row sm:items-center sm:px-8">
        <p>
          <span className="font-display text-lg text-ink">{profile.name}</span>
          <span className="mx-2 text-rose">/</span>
          Engenharia de Computação, IFPB
        </p>
        <a href="#inicio" className="inline-flex items-center gap-2 font-semibold text-berry transition-colors hover:text-magenta">
          <ArrowUp size={16} aria-hidden="true" />
          Voltar ao topo
        </a>
      </div>
    </footer>
  );
}
