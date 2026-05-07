"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useStore } from "@/lib/store-context";
import type { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, isFavorite, toggleFavorite, openQuickView } = useStore();
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  const tagColor =
    product.tag === "SALE"
      ? "bg-red-600"
      : product.tag === "NUEVO"
        ? "bg-emerald-600"
        : "bg-fucsia";

  const fav = isFavorite(product.id);

  return (
    <motion.div
      className="bg-bg-card rounded-[10px] overflow-hidden relative cursor-pointer border border-white/[0.06] transition-shadow duration-250 hover:shadow-[0_0_0_2px_var(--color-fucsia),0_0_30px_var(--color-fucsia-glow)]"
      whileHover={{ y: -6, rotate: -0.8 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.22 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => openQuickView(product)}
    >
      {/* Tag */}
      {product.tag && (
        <span className={`absolute top-3 left-3 z-2 ${tagColor} text-white font-subhead font-black text-[11px] tracking-[0.1em] px-2.5 py-1 rounded-sm`}>
          {product.tag}
        </span>
      )}

      {/* Favorite heart */}
      <motion.button
        whileTap={{ scale: 0.8 }}
        onClick={handleFav}
        className="absolute top-3 right-3 z-2 bg-black/40 backdrop-blur-sm border-none cursor-pointer w-8 h-8 rounded-full flex items-center justify-center transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill={fav ? "var(--color-fucsia)" : "none"} stroke={fav ? "var(--color-fucsia)" : "white"} strokeWidth="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </motion.button>

      {/* Image */}
      <div className="relative overflow-hidden h-[220px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.img} alt={product.name} className={`w-full h-full object-cover transition-transform duration-400 ${hovered ? "scale-[1.07]" : "scale-100"}`} />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.2 }} className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent flex justify-center">
          <motion.button whileTap={{ scale: 0.96 }} onClick={handleAdd} className={`${added ? "bg-emerald-500" : "bg-fucsia hover:bg-fucsia-hover"} text-white py-2.5 px-6 text-[13px] rounded font-subhead font-black tracking-[0.12em] uppercase border-none cursor-pointer w-full transition-colors`}>
            {added ? "✓ AÑADIDO" : "+ AÑADIR AL CARRITO"}
          </motion.button>
        </motion.div>
      </div>

      {/* Info */}
      <div className="px-4 pt-3.5 pb-4">
        <p className="text-text-muted font-subhead text-xs font-semibold tracking-[0.1em] mb-1">{product.brand}</p>
        <p className="font-subhead font-bold text-base mb-2.5 leading-tight text-white">{product.name}</p>
        <div className="flex items-center gap-2">
          <span className="font-display text-[22px] text-fucsia">${product.price.toLocaleString("es-CO")}</span>
          {product.oldPrice && <span className="text-text-muted text-sm line-through">${product.oldPrice.toLocaleString("es-CO")}</span>}
        </div>
      </div>
    </motion.div>
  );
}
