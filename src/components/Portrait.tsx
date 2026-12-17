import { motion, useReducedMotion } from "framer-motion";
import { ScanEye } from "lucide-react";
import { profile } from "../data/profile";

/**
 * Retrato em moldura de arco, com um contorno deslocado em rosa queimado
 * por trás. Usado no topo (telas grandes) e em "Sobre mim" (celular e tablet).
 */
export function Portrait({
  className = "",
  delay = 0.25,
  size = "max-w-[21rem]",
}: {
  className?: string;
  delay?: number;
  size?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.figure
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay }}
      className={`relative mx-auto w-full ${size} ${className}`}
    >
      {/* contorno deslocado */}
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-[2rem] border border-dusty/60"
      />
      <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-pastel shadow-lift ring-[6px] ring-petal">
        <img
          src={profile.photo}
          alt={profile.photoAlt}
          width={720}
          height={900}
          loading="eager"
          decoding="async"
          className="block aspect-[4/5] w-full object-cover object-[50%_30%]"
        />
      </div>
      <figcaption className="absolute -bottom-5 -left-3 flex items-center gap-2 rounded-full bg-petal px-4 py-2.5 text-sm font-semibold text-ink shadow-soft ring-1 ring-line sm:-left-6">
        <ScanEye size={17} className="text-magenta" aria-hidden="true" />
        Visão computacional e Full Stack
      </figcaption>
    </motion.figure>
  );
}
