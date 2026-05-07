"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@/lib/data";
import { useStore } from "@/lib/store-context";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const { cartCount, setCartOpen, setAuthOpen, favorites, triggerLandingShake } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-100 bg-bg-deep/92 backdrop-blur-xl border-b border-fucsia/20">
        <div className="flex items-center justify-between px-5 h-[60px] md:h-[80px] max-w-[1280px] mx-auto relative">
          
          {/* Mobile Hamburger (left) */}
          <div className="flex items-center flex-1 md:hidden">
            <motion.button whileTap={{ scale: 0.96 }} className="bg-transparent border-none cursor-pointer p-1 text-white" onClick={() => setMenuOpen((v) => !v)} aria-label="Menú">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                {menuOpen ? (<><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>) : (<><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>)}
              </svg>
            </motion.button>
          </div>

          {/* Logo container (centered on mobile, left on desktop) */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 md:flex-none flex items-center justify-center">
            {/* Mobile Logo (Animated Kickflip 3D) */}
            <motion.div
              className="md:hidden h-10 w-auto origin-center"
              initial={{ scale: 0.2, y: 20, opacity: 0, rotateY: 0 }}
              animate={{ 
                scale: [0.2, 1, 1.3, 1], 
                y: [20, 0, -25, 0], 
                opacity: [0, 1, 1, 1],
                rotateY: [0, 0, 360] 
              }}
              transition={{
                scale: { duration: 0.7, times: [0, 0.4, 0.7, 1], ease: ["easeIn", "circOut", "circIn"] },
                y: { duration: 0.7, times: [0, 0.4, 0.7, 1], ease: ["linear", "circOut", "circIn"] },
                opacity: { duration: 0.3 },
                rotateY: { duration: 0.7, times: [0, 0.4, 1], ease: ["linear", "easeInOut"] }
              }}
              onAnimationComplete={() => {
                triggerLandingShake();
              }}
            >
              <Image 
                src="/logo.png" 
                alt="Never Die Logo" 
                width={538} 
                height={664} 
                className="h-full w-auto object-contain drop-shadow-[0_2px_12px_rgba(230,0,126,0.4)]"
                priority
              />
            </motion.div>
            {/* Desktop Logo (Animated Kickflip) */}
            <motion.div
              className="hidden md:block h-16 w-auto origin-center"
              initial={{ x: -200, opacity: 0 }}
              animate={{ x: 0, opacity: 1, y: [0, -45, 0], rotateY: [0, 360] }}
              transition={{
                x: { type: "tween", duration: 0.6, ease: "easeOut" },
                opacity: { duration: 0.4 },
                y: { duration: 0.5, times: [0, 0.5, 1], ease: ["circOut", "circIn"], delay: 0.4 },
                rotateY: { type: "tween", duration: 0.5, ease: "linear", delay: 0.35 }
              }}
              onAnimationComplete={() => {
                triggerLandingShake();
              }}
            >
              <Image 
                src="/logo.png" 
                alt="Never Die Logo" 
                width={538} 
                height={664} 
                className="h-full w-auto object-contain drop-shadow-[0_2px_12px_rgba(230,0,126,0.4)]"
                priority
              />
            </motion.div>
          </Link>

          {/* Desktop Nav (right of the logo on desktop) */}
          <nav className="hidden md:flex items-center gap-7 ml-10 flex-1">
            {NAV_LINKS.map((link) => (
              <motion.a key={link} href={`#${link.toLowerCase()}`} whileTap={{ scale: 0.96 }} className="text-text-muted font-subhead font-semibold text-[15px] tracking-[0.06em] no-underline transition-colors duration-200 hover:text-fucsia">{link}</motion.a>
            ))}
          </nav>

          {/* Right: search + favorites + user + cart */}
          <div className="flex items-center gap-3 flex-1 justify-end">
            {/* Search */}
            <motion.button whileTap={{ scale: 0.96 }} className="bg-transparent border-none cursor-pointer text-text-muted hover:text-fucsia transition-colors" aria-label="Buscar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            </motion.button>

            {/* Favorites */}
            <motion.button whileTap={{ scale: 0.96 }} className="bg-transparent border-none cursor-pointer relative text-text-muted hover:text-fucsia transition-colors hidden sm:flex" aria-label="Favoritos">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
              {favorites.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-fucsia text-white text-[10px] font-bold font-subhead w-[18px] h-[18px] rounded-full flex items-center justify-center">{favorites.length}</span>
              )}
            </motion.button>

            {/* User */}
            <motion.button whileTap={{ scale: 0.96 }} onClick={() => setAuthOpen(true)} className="bg-transparent border-none cursor-pointer text-text-muted hover:text-fucsia transition-colors" aria-label="Mi cuenta">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            </motion.button>

            {/* Cart */}
            <motion.button whileTap={{ scale: 0.96 }} onClick={() => setCartOpen(true)} aria-label="Carrito" className="bg-transparent border-none cursor-pointer relative text-white hover:text-fucsia transition-colors">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" /></svg>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-fucsia text-white text-[10px] font-bold font-subhead w-[18px] h-[18px] rounded-full flex items-center justify-center">{cartCount}</span>
              )}
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div key="mobile-menu" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 28, stiffness: 300 }} className="fixed top-0 left-0 bottom-0 w-[80vw] max-w-[320px] bg-[#0f0f0f] border-r-2 border-fucsia z-300 pt-20 px-8 pb-10 flex flex-col gap-2">
              <div className="mb-4"><span className="font-display text-[22px] text-fucsia">MENÚ</span></div>
              {NAV_LINKS.map((link, i) => (
                <motion.a key={link} href={`#${link.toLowerCase()}`} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} whileTap={{ scale: 0.96 }} onClick={() => setMenuOpen(false)} className="block text-white no-underline font-display text-4xl tracking-[0.04em] py-2 border-b border-white/[0.06] transition-colors hover:text-fucsia">{link}</motion.a>
              ))}
              {/* Mobile-only actions */}
              <div className="mt-6 flex flex-col gap-3">
                <motion.button whileTap={{ scale: 0.96 }} onClick={() => { setAuthOpen(true); setMenuOpen(false); }} className="flex items-center gap-3 bg-transparent border border-zinc-800 text-white cursor-pointer font-subhead font-bold text-sm tracking-[0.08em] px-4 py-3 rounded transition-colors hover:border-fucsia">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                  MI CUENTA
                </motion.button>
              </div>
              <div className="mt-auto"><p className="text-text-muted text-xs font-subhead tracking-[0.1em]">NEVER DIE SKATEBOARDING © 2026</p></div>
            </motion.div>
            <motion.div key="mobile-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-[299]" onClick={() => setMenuOpen(false)} />
          </>
        )}
      </AnimatePresence>
    </>
  );
}
