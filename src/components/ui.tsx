import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

/* ---------- Seção ---------- */

type Tone = "petal" | "blush";

export function Section({
  id,
  tone = "petal",
  children,
  className = "",
}: {
  id: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${tone === "blush" ? "bg-blush" : "bg-petal"} py-24 md:py-32 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHeading({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <Reveal className="mb-14 grid gap-5 md:mb-20 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-end md:gap-12">
      <h2 id={`${id}-title`} className="text-[2.6rem] leading-[1.02] font-medium tracking-[-0.01em] text-ink sm:text-6xl">
        {title}
      </h2>
      {intro && <p className="max-w-xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
    </Reveal>
  );
}

/* ---------- Entrada suave na rolagem ---------- */

export function Reveal({
  children,
  delay = 0,
  className,
  ...rest
}: { children: ReactNode; delay?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Botões / links ---------- */

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-petal shadow-soft hover:bg-berry hover:shadow-lift active:translate-y-px",
  secondary:
    "bg-petal text-ink ring-1 ring-rose hover:ring-dusty hover:bg-white hover:shadow-soft active:translate-y-px",
  ghost: "text-berry hover:bg-pastel/50",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[0.95rem] font-semibold transition-all duration-200";

/**
 * Link com aparência de botão. Se `href` estiver vazio, vira um botão
 * desativado — nunca um link quebrado.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
  download,
  disabledLabel,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  download?: boolean | string;
  /** Texto exibido no lugar de `children` quando o link não existe. */
  disabledLabel?: ReactNode;
  className?: string;
}) {
  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title="Link ainda não configurado"
        className={`${base} cursor-not-allowed bg-blush/70 text-ink-soft/70 ring-1 ring-line ${className}`}
      >
        {disabledLabel ?? children}
      </span>
    );
  }
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: typeof download === "string" ? download : "" } : {})}
    >
      {children}
    </a>
  );
}

/* ---------- Chip ---------- */

export function Chip({ children, tone = "soft" }: { children: ReactNode; tone?: "soft" | "outline" }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-[0.8rem] font-medium leading-none ${
        tone === "soft" ? "bg-pastel/55 text-ink" : "text-ink-soft ring-1 ring-line"
      }`}
    >
      {children}
    </span>
  );
}
