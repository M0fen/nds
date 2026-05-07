"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store-context";
import { STORE_INFO } from "@/lib/data";

const FREE = STORE_INFO.freeShippingThreshold;

export default function CartDrawer() {
  const { cartOpen, setCartOpen, cartItems, removeFromCart, updateQty, cartTotal, setCheckoutOpen } = useStore();

  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen]);

  const onClose = () => setCartOpen(false);
  const handleCheckout = () => { setCheckoutOpen(true); };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div key="cart-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/65 z-200 backdrop-blur-sm" onClick={onClose} />
          <motion.div key="cart-drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 320 }} className="fixed top-0 right-0 bottom-0 w-[92vw] max-w-[420px] bg-bg-card border-l-2 border-fucsia z-[400] flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-fucsia/20 shrink-0">
              <div>
                <span className="font-display text-[22px] tracking-[0.06em] uppercase leading-none">TU CARRITO</span>
                <p className="font-body text-xs text-text-muted mt-0.5">{cartItems.length} {cartItems.length === 1 ? "producto" : "productos"}</p>
              </div>
              <button onClick={onClose} className="bg-transparent border border-zinc-800 text-text-muted cursor-pointer w-9 h-9 rounded-sm flex items-center justify-center text-lg transition-colors hover:border-fucsia hover:text-fucsia">✕</button>
            </div>

            {/* Items */}
            <div className={`flex-1 overflow-y-auto ${cartItems.length ? "px-6 py-4" : "px-6 py-12"}`}>
              {cartItems.length === 0 ? (
                <div className="text-center">
                  <div className="text-5xl mb-4">🛹</div>
                  <p className="font-display text-xl text-zinc-600 tracking-[0.06em] uppercase">CARRITO VACÍO</p>
                  <p className="font-body text-sm text-zinc-700 mt-2">Añade algo antes de que se agote</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {cartItems.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="flex gap-3.5 p-3.5 bg-[#111113] border border-zinc-800 rounded">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.img} alt={item.name} className="w-[72px] h-[72px] object-cover rounded-sm shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-subhead text-[13px] font-semibold text-zinc-100 mb-0.5 truncate">{item.name}</p>
                        <p className="font-body text-xs text-zinc-500 mb-0.5">{item.brand}</p>
                        {item.size && <p className="font-subhead text-[10px] text-fucsia tracking-[0.1em] font-bold mb-1.5">TALLA: {item.size}</p>}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-zinc-800 rounded-sm">
                            <button onClick={() => updateQty(item.id, item.qty - 1)} className="bg-transparent border-none text-text-muted w-7 h-7 cursor-pointer text-base flex items-center justify-center hover:text-fucsia transition-colors">−</button>
                            <span className="font-subhead text-[13px] font-bold text-white min-w-[24px] text-center">{item.qty}</span>
                            <button onClick={() => updateQty(item.id, item.qty + 1)} className="bg-transparent border-none text-text-muted w-7 h-7 cursor-pointer text-base flex items-center justify-center hover:text-fucsia transition-colors">+</button>
                          </div>
                          <span className="font-display text-lg text-fucsia tracking-[0.02em]">${(item.price * item.qty).toLocaleString("es-CO")}</span>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="bg-transparent border-none text-zinc-700 cursor-pointer self-start text-base p-0.5 transition-colors hover:text-fucsia">✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="px-6 py-5 border-t border-zinc-800 shrink-0">
                <div className="mb-4">
                  <div className="flex justify-between font-body text-xs text-zinc-500 mb-1.5">
                    <span>Envío gratis desde ${FREE.toLocaleString("es-CO")}</span>
                    <span className={cartTotal >= FREE ? "text-green-500" : "text-zinc-500"}>
                      {cartTotal >= FREE ? "¡GRATIS! 🎉" : `$${(FREE - cartTotal).toLocaleString("es-CO")} restantes`}
                    </span>
                  </div>
                  <div className="bg-zinc-800 rounded-sm h-1 overflow-hidden">
                    <div className={`h-full transition-all duration-400 ${cartTotal >= FREE ? "bg-green-500" : "bg-fucsia"}`} style={{ width: `${Math.min(100, (cartTotal / FREE) * 100)}%` }} />
                  </div>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="font-subhead text-sm font-semibold text-text-muted">TOTAL</span>
                  <span className="font-display text-[28px] text-white tracking-[0.02em]">${cartTotal.toLocaleString("es-CO")}</span>
                </div>
                <motion.button whileTap={{ scale: 0.97 }} onClick={handleCheckout} className="w-full bg-fucsia text-white border-none py-4 font-display text-lg font-black tracking-[0.14em] uppercase cursor-pointer rounded-sm transition-all hover:bg-fucsia-hover hover:scale-[1.02] shadow-[0_4px_24px_rgba(230,0,126,0.33)]">FINALIZAR COMPRA →</motion.button>
                <button onClick={onClose} className="w-full bg-transparent text-zinc-500 border-none py-2.5 font-body text-[13px] cursor-pointer mt-2 hover:text-white transition-colors">Seguir comprando</button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
