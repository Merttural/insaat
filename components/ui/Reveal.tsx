"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Saniye cinsinden gecikme; yan yana öğeleri sırayla göstermek için. */
  delay?: number;
  /** Liste öğelerinde geçerli HTML için "li" kullanın. */
  as?: "div" | "li";
}

/** İçeriği görünür alana girdiğinde bir kez, hafifçe yukarı kayarak gösterir. */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const Component = as === "li" ? motion.li : motion.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
