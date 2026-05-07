"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store-context";
import type { Product } from "@/lib/data";

export default function ProductQuickView() {
  const { quickViewProduct, closeQuickView, addToCart, isFavorite, toggleFavorite } = useStore();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const product = quickViewProduct;

  if (!product) return null;

  const handleAdd = () => {
    const size = selectedSize || product.sizes[0] || "";
    addToCart(product, size);
    closeQuickView();
  };

  const handleWhatsApp = (p: Product) => {
    const text = encodeURIComponent(
      `Hola Never Die 🛹\n\nQuiero hacer una *Compra Rápida*:\n\n🛍️ ${p.name}\n💰 $${p.price.toLocaleString("es-CO")}\n📏 Talla: ${selectedSize || p.sizes[0] || "N/A"}\n\n¡Gracias!`
    );
    window.open(
      `https://api.whatsapp.com/send/?phone=573162502919&text=${text}`,
      "_blank"
    );
  };

  return (
    <AnimatePresence>
      {product && (
        <>
          {/* Overlay */}
          <motion.div
            key="qv-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[600] bg-black/80 backdrop-blur-md"
            onClick={closeQuickView}
          />

          {/* Modal */}
          <motion.div
            key="qv-modal"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed inset-0 z-[601] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="pointer-events-auto bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden max-w-[820px] w-full max-h-[90vh] flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="relative md:w-1/2 h-[280px] md:h-auto shrink-0 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.tag && (
                  <span
                    className={`absolute top-4 left-4 ${
                      product.tag === "SALE"
                        ? "bg-red-600"
                        : product.tag === "NUEVO"
                          ? "bg-emerald-600"
                          : "bg-fucsia"
                    } text-white font-subhead font-black text-[11px] tracking-[0.1em] px-3 py-1 rounded`}
                  >
                    {product.tag}
                  </span>
                )}
                {/* Favorite button */}
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm border-none cursor-pointer w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill={isFavorite(product.id) ? "var(--color-fucsia)" : "none"}
                    stroke={isFavorite(product.id) ? "var(--color-fucsia)" : "white"}
                    strokeWidth="2"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </motion.button>
              </div>

              {/* Details */}
              <div className="md:w-1/2 flex flex-col p-6 overflow-y-auto">
                {/* Close */}
                <div className="flex justify-between items-start mb-1">
                  <p className="font-subhead text-fucsia text-xs font-bold tracking-[0.2em]">
                    {product.brand.toUpperCase()}
                  </p>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={closeQuickView}
                    className="bg-transparent border border-zinc-800 text-text-muted cursor-pointer w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors hover:border-fucsia hover:text-fucsia shrink-0"
                  >
                    ✕
                  </motion.button>
                </div>

                <h2 className="font-display text-[28px] md:text-[32px] leading-[1] tracking-[0.02em] text-white mb-3">
                  {product.name}
                </h2>

                {/* Price */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display text-[28px] text-fucsia">
                    ${product.price.toLocaleString("es-CO")}
                  </span>
                  {product.oldPrice && (
                    <span className="text-text-muted text-sm line-through">
                      ${product.oldPrice.toLocaleString("es-CO")}
                    </span>
                  )}
                  {product.oldPrice && (
                    <span className="bg-red-600/20 text-red-400 font-subhead text-[11px] font-bold px-2 py-0.5 rounded">
                      -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="font-body text-sm text-zinc-400 leading-relaxed mb-5">
                  {product.description}
                </p>

                {/* Size Selector */}
                <div className="mb-5">
                  <p className="font-subhead text-xs font-bold tracking-[0.15em] text-text-muted mb-2.5">
                    TALLA / MEDIDA
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((sz) => (
                      <motion.button
                        key={sz}
                        whileTap={{ scale: 0.93 }}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-4 py-2 rounded font-subhead font-bold text-[13px] tracking-[0.06em] border cursor-pointer transition-all ${
                          (selectedSize || product.sizes[0]) === sz
                            ? "bg-fucsia border-fucsia text-white"
                            : "bg-transparent border-zinc-700 text-zinc-400 hover:border-fucsia hover:text-fucsia"
                        }`}
                      >
                        {sz}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2.5 mt-auto">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAdd}
                    className="w-full bg-fucsia text-white border-none py-3.5 font-display text-base font-black tracking-[0.12em] uppercase cursor-pointer rounded transition-all hover:bg-fucsia-hover shadow-[0_4px_20px_rgba(230,0,126,0.3)]"
                  >
                    + AÑADIR AL CARRITO
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleWhatsApp(product)}
                    className="w-full bg-[#25D366] text-white border-none py-3.5 font-subhead text-sm font-bold tracking-[0.08em] uppercase cursor-pointer rounded flex items-center justify-center gap-2 transition-all hover:brightness-110"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492l4.628-1.476A11.932 11.932 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-2.09 0-4.027-.655-5.622-1.77l-.403-.264-2.746.877.87-2.697-.279-.415A9.708 9.708 0 012.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75z" />
                    </svg>
                    COMPRA RÁPIDA POR WHATSAPP
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
