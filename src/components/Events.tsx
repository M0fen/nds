"use client";

import { motion } from "framer-motion";
import { EVENTS } from "@/lib/data";

export default function Events() {
  return (
    <section id="eventos" className="scroll-mt-20 mx-5 mb-20 rounded-2xl overflow-hidden max-w-[1280px] sm:mx-auto relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-fucsia relative overflow-hidden px-5 py-15 sm:px-10"
      >
        {/* Diagonal stripe pattern */}
        <div
          className="absolute inset-0 opacity-8"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg,#000 0px,#000 2px,transparent 2px,transparent 20px)",
          }}
        />

        <div className="relative z-2">
          {/* Header */}
          <div className="flex flex-wrap gap-4 items-start justify-between mb-10">
            <div>
              <p className="font-subhead font-bold text-[13px] tracking-[0.2em] text-black/60 mb-2">
                CULTURA VIVA
              </p>
              <h2 className="font-display text-[clamp(48px,9vw,96px)] leading-[0.9] text-black tracking-[0.01em]">
                EVENTOS &<br />
                CULTURA
              </h2>
            </div>
            <motion.button
              whileTap={{ scale: 0.96 }}
              className="bg-black text-fucsia font-subhead font-black text-[15px] tracking-[0.1em] px-7 py-3.5 rounded border-none cursor-pointer self-center transition-transform hover:scale-[1.04]"
            >
              VER TODOS LOS EVENTOS →
            </motion.button>
          </div>

          {/* Event cards */}
          <div className="flex flex-col gap-3">
            {EVENTS.map((ev, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-5 flex-wrap bg-black/15 rounded-[10px] px-5 py-4 cursor-pointer"
              >
                <div className="font-display text-4xl text-black leading-none min-w-[80px] text-center">
                  {ev.date}
                </div>
                <div className="w-0.5 h-11 bg-black/25 rounded-sm hidden sm:block" />
                <div className="flex-1">
                  <p className="font-display text-[28px] text-black leading-tight">
                    {ev.title}
                  </p>
                  <p className="font-body text-sm text-black/60 mt-0.5">
                    {ev.place}
                  </p>
                </div>
                <span className="bg-black text-fucsia font-subhead font-extrabold text-[11px] tracking-[0.12em] px-3 py-1.5 rounded-full">
                  {ev.type}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
