"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store-context";

export default function AuthModal() {
  const { authOpen, setAuthOpen } = useStore();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setAuthOpen(false); }, 2000);
  };

  return (
    <AnimatePresence>
      {authOpen && (
        <>
          <motion.div key="auth-ov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[700] bg-black/70 backdrop-blur-md" onClick={() => setAuthOpen(false)} />
          <motion.div key="auth-m" initial={{ opacity: 0, y: 40, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 40, scale: 0.95 }} transition={{ type: "spring", damping: 26, stiffness: 260 }} className="fixed inset-0 z-[701] flex items-center justify-center p-4 pointer-events-none">
            <div className="pointer-events-auto bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden max-w-[420px] w-full" onClick={(e) => e.stopPropagation()}>
              <div className="relative px-6 pt-8 pb-4 text-center border-b border-zinc-800">
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => setAuthOpen(false)} className="absolute top-4 right-4 bg-transparent border border-zinc-800 text-text-muted cursor-pointer w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors hover:border-fucsia hover:text-fucsia">✕</motion.button>
                <div className="font-display text-[32px] tracking-[0.04em] mb-1">NEVER DIE<span className="text-fucsia">★</span></div>
                <p className="font-subhead text-text-muted text-xs tracking-[0.15em] font-bold">{mode === "login" ? "INICIA SESIÓN" : "CREA TU CUENTA"}</p>
              </div>
              {submitted ? (
                <div className="px-6 py-12 text-center">
                  <div className="text-5xl mb-4">🛹</div>
                  <p className="font-display text-xl text-fucsia tracking-[0.06em]">¡BIENVENIDO AL CREW!</p>
                  <p className="font-body text-sm text-zinc-500 mt-2">Redirigiendo...</p>
                </div>
              ) : (
                <div className="px-6 py-6 flex flex-col gap-4">
                  {/* Social Buttons */}
                  <div className="flex flex-col gap-2.5">
                    <button type="button" className="w-full bg-white text-zinc-900 border-none py-3 font-subhead text-[13px] font-bold tracking-[0.04em] cursor-pointer rounded flex items-center justify-center gap-3 transition-all hover:bg-zinc-200">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                      CONTINUAR CON GOOGLE
                    </button>
                    <button type="button" className="w-full bg-zinc-900 border border-zinc-800 text-white py-3 font-subhead text-[13px] font-bold tracking-[0.04em] cursor-pointer rounded flex items-center justify-center gap-3 transition-all hover:bg-zinc-800">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.78 1.18-.19 2.31-.88 3.5-1 1.5-.15 2.81.43 3.58 1.67-3.16 1.9-2.62 5.92.58 7.18-.81 1.99-1.92 3.84-2.74 4.34zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                      </svg>
                      CONTINUAR CON APPLE
                    </button>
                  </div>

                  {/* Divider */}
                  <div className="flex items-center gap-3 my-1">
                    <div className="flex-1 h-px bg-zinc-800" />
                    <span className="font-subhead text-[10px] text-zinc-600 tracking-[0.15em]">O USA TU EMAIL</span>
                    <div className="flex-1 h-px bg-zinc-800" />
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <AnimatePresence mode="wait">
                      {mode === "register" && (
                        <motion.div
                          key="name-field"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <label className="font-subhead text-[11px] font-bold tracking-[0.15em] text-text-muted block mb-1.5">NOMBRE</label>
                          <input type="text" placeholder="Tu nombre completo" required className="w-full bg-zinc-900 border border-zinc-800 text-white font-body text-sm px-4 py-3 rounded outline-none transition-colors focus:border-fucsia placeholder:text-zinc-600" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div>
                      <label className="font-subhead text-[11px] font-bold tracking-[0.15em] text-text-muted block mb-1.5">EMAIL</label>
                      <input type="email" placeholder="tu@email.com" required className="w-full bg-zinc-900 border border-zinc-800 text-white font-body text-sm px-4 py-3 rounded outline-none transition-colors focus:border-fucsia placeholder:text-zinc-600" />
                    </div>
                    <div>
                      <label className="font-subhead text-[11px] font-bold tracking-[0.15em] text-text-muted block mb-1.5">CONTRASEÑA</label>
                      <input type="password" placeholder="••••••••" required minLength={6} className="w-full bg-zinc-900 border border-zinc-800 text-white font-body text-sm px-4 py-3 rounded outline-none transition-colors focus:border-fucsia placeholder:text-zinc-600" />
                    </div>

                    <motion.button type="submit" whileTap={{ scale: 0.97 }} className="w-full bg-fucsia text-white border-none py-3.5 font-display text-base font-black tracking-[0.12em] uppercase cursor-pointer rounded transition-all hover:bg-fucsia-hover mt-1 shadow-[0_4px_20px_rgba(230,0,126,0.3)]">
                      {mode === "login" ? "ENTRAR" : "CREAR CUENTA"}
                    </motion.button>
                  </form>

                  <p className="text-center text-zinc-500 font-body text-[13px] mt-1">
                    {mode === "login" ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"}{" "}
                    <button type="button" onClick={() => setMode(mode === "login" ? "register" : "login")} className="bg-transparent border-none text-fucsia cursor-pointer font-bold hover:underline p-0 transition-colors">{mode === "login" ? "Regístrate" : "Inicia sesión"}</button>
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
