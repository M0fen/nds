"use client";

import { useEffect } from "react";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import { PRODUCTS } from "@/lib/data";
import { useStore } from "@/lib/store-context";
import ProductCard from "./ProductCard";

export default function CategorySheet() {
  const { activeCategory, setActiveCategory } = useStore();
  const isOpen = activeCategory !== null;
  const filtered = PRODUCTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const onClose = () => setActiveCategory(null);
  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 100 || info.velocity.y > 500) onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div key="sheet-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[500]" onClick={onClose} />
          <motion.div key="sheet-panel" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} drag="y" dragConstraints={{ top: 0 }} dragElastic={0.2} onDragEnd={handleDragEnd} className="fixed bottom-0 left-0 right-0 h-[85vh] bg-zinc-950 rounded-t-3xl z-[501] flex flex-col overflow-hidden touch-none">
            <div className="flex justify-center pt-3 pb-2 shrink-0 cursor-grab active:cursor-grabbing"><div className="w-10 h-1 bg-zinc-700 rounded-full" /></div>
            <div className="flex items-center justify-between px-6 pb-4 border-b border-zinc-800 shrink-0">
              <div>
                <p className="font-subhead text-fucsia text-[11px] font-bold tracking-[0.2em] mb-0.5">CATEGORÍA</p>
                <h2 className="font-display text-[36px] leading-none tracking-[0.02em] text-white">{activeCategory}</h2>
              </div>
              <motion.button whileTap={{ scale: 0.9 }} onClick={onClose} className="bg-transparent border border-zinc-800 text-text-muted cursor-pointer w-9 h-9 rounded-full flex items-center justify-center text-sm transition-colors hover:border-fucsia hover:text-fucsia">✕</motion.button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-5 overscroll-contain">
              {filtered.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-20">
                  <div className="text-5xl mb-4">🛹</div>
                  <p className="font-display text-xl text-zinc-600 tracking-[0.06em] uppercase">PRÓXIMAMENTE</p>
                  <p className="font-body text-sm text-zinc-700 mt-2 max-w-[260px]">Estamos preparando los mejores productos para esta categoría.</p>
                </div>
              )}
            </div>
            <div className="px-6 py-3 border-t border-zinc-800 shrink-0">
              <p className="font-subhead text-[11px] text-text-muted tracking-[0.1em] text-center">{filtered.length} {filtered.length === 1 ? "PRODUCTO" : "PRODUCTOS"} EN {activeCategory}</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
