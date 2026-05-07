"use client";

import { useStore, StoreProvider } from "@/lib/store-context";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Categories from "@/components/Categories";
import FeaturedProducts from "@/components/FeaturedProducts";
import Events from "@/components/Events";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import CategorySheet from "@/components/CategorySheet";
import ParallaxBackground from "@/components/ParallaxBackground";
import ProductQuickView from "@/components/ProductQuickView";
import AuthModal from "@/components/AuthModal";
import CheckoutModal from "@/components/CheckoutModal";

function MainContent() {
  const { landingShake } = useStore();
  
  return (
    <motion.main 
      className="flex-1 flex flex-col w-full"
      animate={landingShake ? { x: [-3, 3, -3, 3, 0], y: [2, -2, 2, -2, 0] } : { x: 0, y: 0 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
    >
      <Hero />
      <Marquee />
      <Categories />
      <FeaturedProducts />
      <Events />
    </motion.main>
  );
}

export default function Home() {
  return (
    <StoreProvider>
      <ParallaxBackground />
      <Navbar />
      <MainContent />
      <Footer />
      <CartDrawer />
      <CategorySheet />
      <ProductQuickView />
      <AuthModal />
      <CheckoutModal />
    </StoreProvider>
  );
}
