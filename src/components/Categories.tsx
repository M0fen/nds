"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CATEGORIES, CATEGORIES_SECONDARY } from "@/lib/data";
import type { CategoryData } from "@/lib/data";
import { useStore } from "@/lib/store-context";

function CategoryCard({ label, img, big }: CategoryData) {
  const { setActiveCategory } = useStore();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      onClick={() => setActiveCategory(label)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.25 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`block relative overflow-hidden rounded-lg w-full text-left border-none cursor-pointer p-0 transition-shadow duration-250 ${big ? "h-[320px]" : "h-[200px]"}`}
      style={{ boxShadow: hovered ? "0 0 0 2px var(--color-fucsia), 0 0 24px var(--color-fucsia-glow)" : "none" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img} alt={label} className={`w-full h-full object-cover transition-transform duration-400 brightness-[0.45] ${hovered ? "scale-[1.06]" : "scale-100"}`} />
      <div className="absolute inset-0 transition-all duration-300" style={{ background: hovered ? "linear-gradient(135deg,rgba(230,0,126,0.35) 0%,transparent 60%)" : "transparent" }} />
      <div className="absolute inset-0 flex flex-col items-start justify-end p-5">
        <span className={`font-display text-white leading-none tracking-[0.02em] ${big ? "text-[52px]" : "text-4xl"}`} style={{ textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>{label}</span>
        <span className={`font-subhead text-[13px] font-semibold tracking-[0.12em] mt-1 transition-colors duration-200 ${hovered ? "text-fucsia" : "text-text-muted"}`}>VER TODO →</span>
      </div>
    </motion.button>
  );
}

export default function Categories() {
  return (
    <section id="ropa" className="scroll-mt-20 py-20 px-5 max-w-[1280px] mx-auto">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, ease: "easeOut" }}>
        <div className="mb-10">
          <p className="font-subhead text-fucsia text-[13px] font-bold tracking-[0.2em] mb-2">SHOP BY CATEGORY</p>
          <h2 className="font-display text-[clamp(40px,7vw,72px)] leading-[0.95] tracking-[0.02em]">ENCUENTRA<br />TU ESTILO</h2>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-1"><CategoryCard {...CATEGORIES[0]} /></div>
          <CategoryCard {...CATEGORIES[1]} />
          <CategoryCard {...CATEGORIES[2]} />
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-2.5 mt-2.5">
          {CATEGORIES_SECONDARY.map((cat) => <CategoryCard key={cat.label} {...cat} />)}
        </div>
      </motion.div>
    </section>
  );
}
