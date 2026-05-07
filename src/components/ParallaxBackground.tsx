"use client";

import { useScroll, useTransform, motion } from "framer-motion";

/* ─── 10 Inline SVG Icons (stroke-only, skate/punk culture) ────────────── */

const icons = [
  // 1. Calavera
  (
    <svg key="skull" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="24" cy="20" r="14" />
      <rect x="17" y="31" width="14" height="8" rx="3" />
      <circle cx="19" cy="18" r="3" />
      <circle cx="29" cy="18" r="3" />
      <path d="M21 26q3 3 6 0" strokeLinecap="round" />
      <line x1="22" y1="31" x2="22" y2="39" />
      <line x1="26" y1="31" x2="26" y2="39" />
    </svg>
  ),
  // 2. Patineta
  (
    <svg key="board" viewBox="0 0 64 28" width="64" height="28" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="32" cy="12" rx="28" ry="8" />
      <circle cx="18" cy="22" r="4" />
      <circle cx="46" cy="22" r="4" />
    </svg>
  ),
  // 3. Rayo
  (
    <svg key="bolt" viewBox="0 0 32 48" width="32" height="48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M20 2L8 22h10L12 46l16-24H18L24 2z" strokeLinejoin="round" />
    </svg>
  ),
  // 4. Llama
  (
    <svg key="flame" viewBox="0 0 32 48" width="32" height="48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 4C16 4 6 18 6 30a10 10 0 0020 0C26 18 16 4 16 4z" />
      <path d="M16 20c0 0-4 6-4 12a4 4 0 008 0c0-6-4-12-4-12z" />
    </svg>
  ),
  // 5. Spray (lata)
  (
    <svg key="spray" viewBox="0 0 32 56" width="32" height="56" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="6" y="18" width="20" height="34" rx="3" />
      <rect x="11" y="10" width="10" height="8" rx="1" />
      <line x1="14" y1="4" x2="14" y2="10" />
      <circle cx="22" cy="6" r="1.5" />
      <circle cx="26" cy="3" r="1" />
      <circle cx="24" cy="10" r="1" />
    </svg>
  ),
  // 6. Estrella
  (
    <svg key="star" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polygon points="24,4 28,18 42,18 31,27 35,42 24,33 13,42 17,27 6,18 20,18" />
    </svg>
  ),
  // 7. Tachón (X)
  (
    <svg key="cross" viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2.5">
      <line x1="6" y1="6" x2="34" y2="34" strokeLinecap="round" />
      <line x1="34" y1="6" x2="6" y2="34" strokeLinecap="round" />
    </svg>
  ),
  // 8. Rueda
  (
    <svg key="wheel" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="24" cy="24" r="20" />
      <circle cx="24" cy="24" r="8" />
      <line x1="24" y1="4" x2="24" y2="16" />
      <line x1="24" y1="32" x2="24" y2="44" />
      <line x1="4" y1="24" x2="16" y2="24" />
      <line x1="32" y1="24" x2="44" y2="24" />
    </svg>
  ),
  // 9. Espiral
  (
    <svg key="spiral" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M24 24a2 2 0 014 0 6 6 0 01-8 0 10 10 0 0112 0 14 14 0 01-16 0 18 18 0 0120 0" strokeLinecap="round" />
    </svg>
  ),
  // 10. Boombox
  (
    <svg key="boombox" viewBox="0 0 72 44" width="72" height="44" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="6" width="68" height="36" rx="4" />
      <circle cx="22" cy="24" r="10" />
      <circle cx="22" cy="24" r="4" />
      <circle cx="50" cy="24" r="10" />
      <circle cx="50" cy="24" r="4" />
      <rect x="32" y="12" width="8" height="6" rx="1" />
      <line x1="28" y1="2" x2="28" y2="6" />
      <line x1="44" y1="2" x2="44" y2="6" />
    </svg>
  ),
];

/* ─── Position & parallax speed presets ─────────────────────────────────── */
const placements = [
  { top: "5%",   left: "8%",   speed: 80  },
  { top: "12%",  left: "78%",  speed: 120 },
  { top: "25%",  left: "45%",  speed: 60  },
  { top: "35%",  left: "15%",  speed: 150 },
  { top: "42%",  left: "88%",  speed: 90  },
  { top: "55%",  left: "60%",  speed: 110 },
  { top: "62%",  left: "25%",  speed: 70  },
  { top: "72%",  left: "72%",  speed: 130 },
  { top: "80%",  left: "5%",   speed: 100 },
  { top: "88%",  left: "50%",  speed: 140 },
];

/* ─── Individual parallax icon ─────────────────────────────────────────── */
function ParallaxIcon({
  children,
  top,
  left,
  speed,
}: {
  children: React.ReactNode;
  top: string;
  left: string;
  speed: number;
}) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, speed]);

  return (
    <motion.div
      className="absolute text-white/[0.05]"
      style={{ top, left, y }}
      aria-hidden="true"
    >
      {children}
    </motion.div>
  );
}

/* ─── Main Component ───────────────────────────────────────────────────── */
export default function ParallaxBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden" aria-hidden="true">
      {icons.map((icon, i) => (
        <ParallaxIcon
          key={i}
          top={placements[i].top}
          left={placements[i].left}
          speed={placements[i].speed}
        >
          {icon}
        </ParallaxIcon>
      ))}
    </div>
  );
}
