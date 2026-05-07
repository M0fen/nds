"use client";

import { motion } from "framer-motion";
import { PRODUCTS } from "@/lib/data";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  return (
    <section id="tablas" className="scroll-mt-20 py-20 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="max-w-[1280px] mx-auto px-5 mb-8">
          <p className="font-subhead text-fucsia text-[13px] font-bold tracking-[0.2em] mb-2">
            NUEVOS DROPS
          </p>
          <div className="flex items-end justify-between flex-wrap gap-3">
            <h2 className="font-display text-[clamp(40px,7vw,72px)] leading-[0.95] tracking-[0.02em]">
              PRODUCTOS
              <br />
              DESTACADOS
            </h2>
            <motion.a
              href="#"
              whileTap={{ scale: 0.96 }}
              className="font-subhead font-bold text-[15px] text-fucsia no-underline tracking-[0.06em] pb-0.5 border-b-2 border-fucsia hover:text-fucsia-hover transition-colors"
            >
              VER TODOS →
            </motion.a>
          </div>
        </div>
        <div className="px-5 max-w-[1280px] mx-auto">
          <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4 lg:overflow-x-visible [&>*]:flex-[0_0_260px] [&>*]:snap-start lg:[&>*]:flex-none">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
