"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import type { Product, CartItem } from "./data";

/* ─── Types ────────────────────────────────────────────────────────────────── */
interface StoreContextValue {
  /* Cart */
  cartItems: CartItem[];
  cartOpen: boolean;
  cartCount: number;
  cartTotal: number;
  setCartOpen: (v: boolean) => void;
  addToCart: (product: Product, size?: string) => void;
  removeFromCart: (id: number) => void;
  updateQty: (id: number, qty: number) => void;
  clearCart: () => void;
  /* Favorites */
  favorites: number[];
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
  /* Quick View */
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  /* Auth Modal */
  authOpen: boolean;
  setAuthOpen: (v: boolean) => void;
  /* Checkout Modal */
  checkoutOpen: boolean;
  setCheckoutOpen: (v: boolean) => void;
  /* Category Sheet */
  activeCategory: string | null;
  setActiveCategory: (v: string | null) => void;
  /* Landing Shake */
  landingShake: boolean;
  triggerLandingShake: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

/* ─── localStorage helpers ─────────────────────────────────────────────────── */
const LS_CART = "nds_cart";
const LS_FAVS = "nds_favs";

function loadFromLS<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToLS<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* quota exceeded — silently fail */
  }
}

/* ─── Provider ─────────────────────────────────────────────────────────────── */
export function StoreProvider({ children }: { children: ReactNode }) {
  /* ── Cart ────────────────────────────────── */
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  /* ── Favorites ──────────────────────────── */
  const [favorites, setFavorites] = useState<number[]>([]);

  /* ── UI State ───────────────────────────── */
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [landingShake, setLandingShake] = useState(false);

  /* ── Hydrate from localStorage ──────────── */
  useEffect(() => {
    setCartItems(loadFromLS<CartItem[]>(LS_CART, []));
    setFavorites(loadFromLS<number[]>(LS_FAVS, []));
    setHydrated(true);
  }, []);

  /* ── Persist to localStorage ────────────── */
  useEffect(() => {
    if (hydrated) saveToLS(LS_CART, cartItems);
  }, [cartItems, hydrated]);

  useEffect(() => {
    if (hydrated) saveToLS(LS_FAVS, favorites);
  }, [favorites, hydrated]);

  /* ── Cart actions ───────────────────────── */
  const addToCart = useCallback((product: Product, size?: string) => {
    const selectedSize = size || product.sizes[0] || "";
    setCartItems((prev) => {
      const existing = prev.find(
        (i) => i.id === product.id && i.size === selectedSize
      );
      if (existing) {
        return prev.map((i) =>
          i.id === product.id && i.size === selectedSize
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }
      return [...prev, { ...product, qty: 1, size: selectedSize }];
    });
    setCartOpen(true);
  }, []);

  const removeFromCart = useCallback((id: number) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateQty = useCallback((id: number, qty: number) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.id !== id));
    } else {
      setCartItems((prev) =>
        prev.map((i) => (i.id === id ? { ...i, qty } : i))
      );
    }
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);

  /* ── Favorites actions ──────────────────── */
  const toggleFavorite = useCallback((id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  }, []);

  const isFavorite = useCallback(
    (id: number) => favorites.includes(id),
    [favorites]
  );

  /* ── Quick View ─────────────────────────── */
  const openQuickView = useCallback((product: Product) => {
    setQuickViewProduct(product);
  }, []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  /* ── Landing Shake ──────────────────────── */
  const triggerLandingShake = useCallback(() => {
    setLandingShake(true);
    setTimeout(() => setLandingShake(false), 200);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        cartOpen,
        cartCount,
        cartTotal,
        setCartOpen,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        favorites,
        toggleFavorite,
        isFavorite,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        authOpen,
        setAuthOpen,
        checkoutOpen,
        setCheckoutOpen,
        activeCategory,
        setActiveCategory,
        landingShake,
        triggerLandingShake,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

/* ─── Hook ─────────────────────────────────────────────────────────────────── */
export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
