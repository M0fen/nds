"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store-context";

type PayMethod = "pse" | "nequi" | "whatsapp" | null;

export default function CheckoutModal() {
  const { checkoutOpen, setCheckoutOpen, cartItems, cartTotal, clearCart, setCartOpen } = useStore();
  const [method, setMethod] = useState<PayMethod>(null);
  const [confirmed, setConfirmed] = useState(false);

  const handleClose = () => {
    setCheckoutOpen(false);
    setMethod(null);
    setConfirmed(false);
  };

  const handleConfirm = () => {
    if (method === "whatsapp") {
      const lines = cartItems.map((i) => `• ${i.name} (${i.size}) x${i.qty} — $${(i.price * i.qty).toLocaleString("es-CO")}`);
      const text = encodeURIComponent(`Hola Never Die 🛹\n\nQuiero hacer un pedido:\n\n${lines.join("\n")}\n\n💰 Total: $${cartTotal.toLocaleString("es-CO")}\n\n¡Gracias!`);
      window.open(`https://api.whatsapp.com/send/?phone=573162502919&text=${text}`, "_blank");
    }
    setConfirmed(true);
    setTimeout(() => { clearCart(); setCartOpen(false); handleClose(); }, 3000);
  };

  const methods: { id: PayMethod; label: string; icon: string; desc: string }[] = [
    { id: "pse", label: "PSE", icon: "🏦", desc: "Débito bancario" },
    { id: "nequi", label: "Nequi", icon: "💜", desc: "Pago desde tu app" },
    { id: "whatsapp", label: "WhatsApp", icon: "💬", desc: "Enviar pedido al crew" },
  ];

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <>
          <motion.div key="ck-ov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[800] bg-black/70 backdrop-blur-md" onClick={handleClose} />
          <motion.div key="ck-m" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} transition={{ type: "spring", damping: 26, stiffness: 260 }} className="fixed inset-0 z-[801] flex items-center justify-center p-4 pointer-events-none">
            <div className="pointer-events-auto bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden max-w-[460px] w-full" onClick={(e) => e.stopPropagation()}>
              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-zinc-800">
                <div>
                  <p className="font-subhead text-fucsia text-[11px] font-bold tracking-[0.2em]">CHECKOUT</p>
                  <h2 className="font-display text-[28px] leading-none text-white">PAGAR</h2>
                </div>
                <motion.button whileTap={{ scale: 0.9 }} onClick={handleClose} className="bg-transparent border border-zinc-800 text-text-muted cursor-pointer w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors hover:border-fucsia hover:text-fucsia">✕</motion.button>
              </div>

              {confirmed ? (
                <div className="px-6 py-14 text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 12 }} className="text-6xl mb-4">✅</motion.div>
                  <p className="font-display text-2xl text-white tracking-[0.04em]">¡PEDIDO CONFIRMADO!</p>
                  <p className="font-body text-sm text-zinc-500 mt-2">
                    {method === "whatsapp" ? "Te redirigimos a WhatsApp con tu pedido." : `Tu pago por ${method?.toUpperCase()} está siendo procesado.`}
                  </p>
                </div>
              ) : (
                <div className="px-6 py-5">
                  {/* Order summary */}
                  <div className="bg-zinc-900 rounded-lg p-4 mb-5 border border-zinc-800">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-subhead text-xs font-bold tracking-[0.1em] text-text-muted">{cartItems.length} PRODUCTOS</span>
                      <span className="font-display text-xl text-fucsia">${cartTotal.toLocaleString("es-CO")}</span>
                    </div>
                    <div className="h-px bg-zinc-800 my-2" />
                    <div className="max-h-[120px] overflow-y-auto space-y-1.5">
                      {cartItems.map((i) => (
                        <div key={i.id} className="flex justify-between text-xs">
                          <span className="text-zinc-400 truncate flex-1">{i.name} ({i.size}) x{i.qty}</span>
                          <span className="text-zinc-300 ml-2">${(i.price * i.qty).toLocaleString("es-CO")}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Payment methods */}
                  <p className="font-subhead text-[11px] font-bold tracking-[0.15em] text-text-muted mb-3">MÉTODO DE PAGO</p>
                  <div className="flex flex-col gap-2 mb-5">
                    {methods.map((m) => (
                      <motion.button key={m.id} whileTap={{ scale: 0.97 }} onClick={() => setMethod(m.id)} className={`flex items-center gap-3 p-3.5 rounded-lg border cursor-pointer text-left transition-all ${method === m.id ? "border-fucsia bg-fucsia/10" : "border-zinc-800 bg-zinc-900 hover:border-zinc-600"}`}>
                        <span className="text-2xl">{m.icon}</span>
                        <div className="flex-1">
                          <p className="font-subhead font-bold text-sm text-white">{m.label}</p>
                          <p className="font-body text-xs text-zinc-500">{m.desc}</p>
                        </div>
                        {method === m.id && <div className="w-5 h-5 rounded-full bg-fucsia flex items-center justify-center text-white text-xs">✓</div>}
                      </motion.button>
                    ))}
                  </div>

                  {/* Confirm */}
                  <motion.button whileTap={{ scale: 0.97 }} onClick={handleConfirm} disabled={!method} className={`w-full py-3.5 font-display text-base font-black tracking-[0.12em] uppercase rounded border-none cursor-pointer transition-all ${method ? "bg-fucsia text-white hover:bg-fucsia-hover shadow-[0_4px_20px_rgba(230,0,126,0.3)]" : "bg-zinc-800 text-zinc-600 cursor-not-allowed"}`}>
                    {method === "whatsapp" ? "ENVIAR PEDIDO POR WHATSAPP →" : "CONFIRMAR PAGO →"}
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
