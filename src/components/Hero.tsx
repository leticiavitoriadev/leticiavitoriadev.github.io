import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, MessageCircleHeart } from "lucide-react";
import { profile } from "../data/profile";
import { ButtonLink } from "./ui";
import { Portrait } from "./Portrait";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * O nome é "detectado" por uma caixa delimitadora, como em uma saída do YOLO:
 * os quatro cantos se encaixam ao redor do nome e o rótulo de classe aparece.
 * É o único momento de animação orquestrada da página.
 */
function DetectionCorners() {
  const reduce = useReducedMotion();
  const corners = [
    { pos: "left-0 top-0", path: "M2 30V2h28", from: { x: -18, y: -18 } },
    { pos: "right-0 top-0", path: "M2 2h28v28", from: { x: 18, y: -18 } },
    { pos: "left-0 bottom-0", path: "M2 2v28h28", from: { x: -18, y: 18 } },
    { pos: "right-0 bottom-0", path: "M30 2v28H2", from: { x: 18, y: 18 } },
  ];
  return (
    <>
      {corners.map((c, i) => (
        <motion.svg
          key={i}
          aria-hidden="true"
          viewBox="0 0 32 32"
          className={`absolute ${c.pos} h-6 w-6 text-magenta sm:h-8 sm:w-8`}
          initial={reduce ? false : { opacity: 0, ...c.from }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.35 + i * 0.06 }}
        >
          <path d={c.path} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </motion.svg>
      ))}
      {/* contorno fino da caixa */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-[3px] border border-dashed border-dusty/45 sm:inset-3"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.05 }}
      />
    </>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const [first, ...rest] = profile.name.split(" ");
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease, delay } };

  return (
    <section id="inicio" aria-labelledby="inicio-title" className="relative overflow-hidden bg-blush">
      <div aria-hidden="true" className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,var(--color-pastel)_0%,transparent_68%)] opacity-90"
      />

      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-5 pb-20 pt-28 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] xl:gap-20">
        <div className="flex flex-col justify-center">
        <motion.p {...fade(0.05)} className="mb-14 flex items-center gap-3 text-[0.95rem] text-ink-soft">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-dusty opacity-50 motion-reduce:hidden" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-magenta" />
          </span>
          Atualmente no Laboratório ASSERT, no IFPB
        </motion.p>

        {/* Nome dentro da caixa de detecção */}
        <div className="relative w-fit max-w-full">
          <motion.span
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 1.1 }}
            className="absolute -top-8 left-0 z-10 rounded-t-md rounded-br-md bg-magenta px-2.5 py-1 font-sans text-[0.78rem] font-semibold text-petal shadow-soft sm:-top-9 sm:text-[0.85rem]"
          >
            engenheira em formação
          </motion.span>
          <div className="relative px-4 py-3 sm:px-7 sm:py-5">
            <DetectionCorners />
            <motion.h1
              id="inicio-title"
              {...fade(0.15)}
              className="text-[clamp(3.1rem,13.5vw,8.25rem)] lg:text-[clamp(4rem,7vw,6.75rem)] font-medium leading-[0.92] tracking-[-0.025em] text-ink"
            >
              {first}
              <br />
              <span className="font-normal">{rest.join(" ")}</span>
            </motion.h1>
          </div>
        </div>

        <motion.p {...fade(0.5)} className="mt-10 max-w-2xl text-xl leading-relaxed text-ink-soft sm:text-[1.4rem]">
          {profile.roles.join(", ").replace(/, ([^,]*)$/, " e $1")}.{" "}
          <span className="text-ink">
            Construo software de ponta a ponta e ensino máquinas a enxergar.
          </span>
        </motion.p>

        <motion.div {...fade(0.65)} className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink href="#projetos">Ver projetos</ButtonLink>
          <ButtonLink href="#contato" variant="secondary">
            <MessageCircleHeart size={18} aria-hidden="true" />
            Vamos conversar?
          </ButtonLink>
        </motion.div>
        </div>

        <Portrait className="hidden lg:block" delay={0.3} />

        <a
          href="#sobre"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-sm text-ink-soft transition-colors hover:text-berry md:flex"
        >
          Rolar
          <ArrowDown size={16} className="animate-bounce motion-reduce:animate-none" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
