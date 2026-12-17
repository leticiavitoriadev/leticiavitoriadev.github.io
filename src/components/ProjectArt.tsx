import type { ReactElement } from "react";
import type { ProjectArt as ArtKind } from "../types";

/**
 * Ilustrações vetoriais próprias para cada tipo de projeto.
 * Leves (sem imagens externas) e na paleta do site.
 */
const C = {
  bg: "#FBEAF1",
  pastel: "#F8C8DC",
  rose: "#F2A7C6",
  dusty: "#D77A9B",
  magenta: "#C94F85",
  ink: "#2E2830",
  white: "#FFF9FC",
};

function Vision() {
  return (
    <>
      {/* "cena" em blocos suaves */}
      <rect x="0" y="120" width="320" height="60" fill={C.pastel} opacity=".55" />
      <circle cx="250" cy="48" r="20" fill={C.rose} opacity=".7" />
      <rect x="46" y="70" width="70" height="78" rx="10" fill={C.white} stroke={C.rose} />
      <circle cx="81" cy="98" r="14" fill={C.rose} />
      <rect x="170" y="88" width="96" height="58" rx="29" fill={C.white} stroke={C.rose} />
      {/* caixas de detecção */}
      <rect x="38" y="62" width="86" height="94" fill="none" stroke={C.magenta} strokeWidth="2.5" />
      <rect x="38" y="48" width="58" height="14" fill={C.magenta} />
      <text x="42" y="58.5" fontSize="9.5" fontFamily="sans-serif" fill={C.white} fontWeight="600">objeto</text>
      <rect x="162" y="80" width="112" height="74" fill="none" stroke={C.dusty} strokeWidth="2.5" strokeDasharray="6 4" />
      <rect x="162" y="66" width="62" height="14" fill={C.dusty} />
      <text x="166" y="76.5" fontSize="9.5" fontFamily="sans-serif" fill={C.white} fontWeight="600">classe</text>
    </>
  );
}

function FsmLock() {
  const nodes = [
    { x: 62, y: 92, l: "S0" },
    { x: 140, y: 52, l: "S1" },
    { x: 140, y: 132, l: "S2" },
    { x: 222, y: 92, l: "OK" },
  ];
  return (
    <>
      <g stroke={C.dusty} strokeWidth="2" fill="none" markerEnd="url(#arrow)">
        <path d="M84 82 Q104 60 118 56" />
        <path d="M84 102 Q104 124 118 128" />
        <path d="M162 58 Q186 66 202 82" />
        <path d="M162 126 Q186 118 202 102" />
      </g>
      {nodes.map((n) => (
        <g key={n.l}>
          <circle cx={n.x} cy={n.y} r="22" fill={n.l === "OK" ? C.magenta : C.white} stroke={C.rose} strokeWidth="2" />
          {n.l === "OK" && <circle cx={n.x} cy={n.y} r="27" fill="none" stroke={C.magenta} strokeWidth="1.5" />}
          <text x={n.x} y={n.y + 4.5} fontSize="13" textAnchor="middle" fontFamily="sans-serif" fontWeight="600" fill={n.l === "OK" ? C.white : C.ink}>
            {n.l}
          </text>
        </g>
      ))}
      {/* cadeado */}
      <g transform="translate(266 28)">
        <path d="M8 18v-6a10 10 0 0 1 20 0v6" fill="none" stroke={C.ink} strokeWidth="3" />
        <rect x="2" y="18" width="32" height="26" rx="6" fill={C.pastel} stroke={C.ink} strokeWidth="2" />
        <circle cx="18" cy="30" r="3.5" fill={C.ink} />
      </g>
    </>
  );
}

function Lighting() {
  return (
    <>
      {/* lâmpada */}
      <circle cx="92" cy="74" r="44" fill={C.pastel} opacity=".55" />
      <path d="M92 40a26 26 0 0 0-15 47v11h30V87a26 26 0 0 0-15-47Z" fill={C.white} stroke={C.dusty} strokeWidth="2.5" />
      <path d="M80 106h24M83 114h18" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
      <path d="M86 70l6 10 6-10" fill="none" stroke={C.magenta} strokeWidth="2" />
      {/* forma de onda: manual / automático */}
      <text x="160" y="56" fontSize="10" fontFamily="sans-serif" fill={C.ink}>manual</text>
      <path d="M160 82h22v-16h40v16h18v-16h28" fill="none" stroke={C.dusty} strokeWidth="2.5" />
      <text x="160" y="116" fontSize="10" fontFamily="sans-serif" fill={C.ink}>automático</text>
      <path d="M160 142h12v-16h12v16h12v-16h12v16h12v-16h12v16h12v-16h12v16" fill="none" stroke={C.magenta} strokeWidth="2.5" />
    </>
  );
}

function Mcu() {
  const pins = Array.from({ length: 7 }, (_, i) => i);
  return (
    <>
      <rect x="102" y="44" width="116" height="96" rx="8" fill={C.ink} />
      <circle cx="116" cy="58" r="4" fill={C.rose} />
      <text x="160" y="98" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="sans-serif" fill={C.pastel}>STM32</text>
      {pins.map((i) => (
        <g key={i} fill={C.dusty}>
          <rect x={112 + i * 14} y="32" width="6" height="12" rx="1" />
          <rect x={112 + i * 14} y="140" width="6" height="12" rx="1" />
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} fill={C.dusty}>
          <rect x="90" y={56 + i * 16} width="12" height="6" rx="1" />
          <rect x="218" y={56 + i * 16} width="12" height="6" rx="1" />
        </g>
      ))}
      {/* sinal DAC */}
      <path d="M232 75 C246 50 256 50 270 75 S294 100 308 75" fill="none" stroke={C.magenta} strokeWidth="2.5" />
      <path d="M12 110h22v-18h20v18h22" fill="none" stroke={C.magenta} strokeWidth="2.5" />
    </>
  );
}

function Seam() {
  const cols = 14;
  const rows = 7;
  const seam = [6, 6, 7, 7, 6, 5, 5];
  return (
    <>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const shade = ((r * 7 + c * 3) % 5) / 5;
          return (
            <rect
              key={`${r}-${c}`}
              x={48 + c * 16}
              y={34 + r * 16}
              width="15"
              height="15"
              rx="2"
              fill={seam[r] === c ? C.magenta : shade > 0.5 ? C.rose : C.pastel}
              opacity={seam[r] === c ? 1 : 0.55 + shade * 0.45}
            />
          );
        }),
      )}
      <path d="M155 26v4M155 150v4" stroke={C.magenta} strokeWidth="2" />
      <path d="M30 92h-14m0 0 6-6m-6 6 6 6M290 92h14m0 0-6-6m6 6-6 6" stroke={C.ink} strokeWidth="2" fill="none" />
    </>
  );
}

function Web() {
  return (
    <>
      <rect x="44" y="30" width="232" height="128" rx="10" fill={C.white} stroke={C.rose} strokeWidth="2" />
      <path d="M44 52h232" stroke={C.rose} strokeWidth="2" />
      <circle cx="58" cy="41" r="3.5" fill={C.magenta} />
      <circle cx="70" cy="41" r="3.5" fill={C.dusty} />
      <circle cx="82" cy="41" r="3.5" fill={C.rose} />
      <rect x="60" y="66" width="90" height="10" rx="5" fill={C.ink} opacity=".85" />
      <rect x="60" y="84" width="120" height="6" rx="3" fill={C.pastel} />
      <rect x="60" y="96" width="104" height="6" rx="3" fill={C.pastel} />
      <rect x="60" y="116" width="54" height="20" rx="10" fill={C.magenta} />
      <rect x="196" y="66" width="64" height="70" rx="8" fill={C.pastel} opacity=".7" />
      <text x="228" y="108" textAnchor="middle" fontSize="20" fontFamily="monospace" fill="#9E3466">{"</>"}</text>
    </>
  );
}

const map: Record<ArtKind, () => ReactElement> = {
  vision: Vision,
  "fsm-lock": FsmLock,
  lighting: Lighting,
  mcu: Mcu,
  seam: Seam,
  web: Web,
};

export function ProjectArt({ kind, className = "" }: { kind: ArtKind; className?: string }) {
  const Art = map[kind];
  return (
    <svg viewBox="0 0 320 180" role="img" aria-hidden="true" className={className} preserveAspectRatio="xMidYMid slice">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" fill={C.dusty} />
        </marker>
      </defs>
      <rect width="320" height="180" fill={C.bg} />
      <Art />
    </svg>
  );
}
