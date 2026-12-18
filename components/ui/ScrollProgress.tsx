"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Sayfanın üstünde, kaydırma oranına göre uzayan turkuaz çizgi. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gold-500"
      style={{ scaleX }}
    />
  );
}
