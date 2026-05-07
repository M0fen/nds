"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-svh flex items-center justify-center overflow-hidden pt-[60px]">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-[center_30%] brightness-[0.25]"
        style={{
          backgroundImage:
            "url('/images/hero-skater.png')",
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-deep/30 via-bg-deep/70 to-bg-deep" />

      {/* Content */}
      <div className="relative z-2 text-center px-6 max-w-[900px] w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-subhead text-[13px] font-bold tracking-[0.25em] text-fucsia block mb-4">
            — NEVER DIE SKATEBOARDING —
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60, skewY: 3 }}
          animate={{ opacity: 1, y: 0, skewY: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(72px,18vw,200px)] leading-[0.88] tracking-[0.02em] text-white mb-6"
          style={{ textShadow: "4px 4px 0px rgba(230,0,126,0.4)" }}
        >
          RIDE
          <br />
          <span
            className="text-transparent"
            style={{
              WebkitTextStroke: "2px var(--color-fucsia)",
              textShadow: "none",
            }}
          >
            OR
          </span>
          <br />
          DIE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="font-body text-text-muted text-[clamp(15px,2.5vw,18px)] max-w-[500px] mx-auto mb-9 leading-relaxed"
        >
          Tablas, ropa y calzado para los que nunca paran. La tienda del crew
          que se niega a morir.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="flex gap-3.5 justify-center flex-wrap"
        >
          <motion.a
            href="#tablas"
            whileTap={{ scale: 0.96 }}
            className="bg-fucsia text-white font-subhead font-bold tracking-[0.08em] border-none cursor-pointer transition-all px-10 py-4 text-lg rounded hover:bg-fucsia-hover hover:-translate-y-0.5 no-underline"
          >
            COMPRAR AHORA →
          </motion.a>
          <motion.a
            href="#eventos"
            whileTap={{ scale: 0.96 }}
            className="bg-transparent text-fucsia border-2 border-fucsia font-subhead font-bold tracking-[0.08em] cursor-pointer transition-all px-8 py-4 text-lg rounded hover:bg-fucsia hover:text-white no-underline"
          >
            VER EVENTOS
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted flex flex-col items-center gap-1.5"
      >
        <span className="font-subhead text-[11px] tracking-[0.2em]">
          SCROLL
        </span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <polyline points="19 12 12 19 5 12" />
        </svg>
      </motion.div>
    </section>
  );
}
