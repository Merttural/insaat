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
  /** Görünür alana giriş yönü. */
  from?: "up" | "left" | "right" | "scale";
}

const hidden = {
  up: { opacity: 0, y: 32 },
  left: { opacity: 0, x: -40 },
  right: { opacity: 0, x: 40 },
  scale: { opacity: 0, scale: 0.92 },
} as const;

const shown = {
  up: { opacity: 1, y: 0 },
  left: { opacity: 1, x: 0 },
  right: { opacity: 1, x: 0 },
  scale: { opacity: 1, scale: 1 },
} as const;

/** İçeriği görünür alana girdiğinde bir kez gösterir. */
export function Reveal({ children, className, delay = 0, as = "div", from = "up" }: RevealProps) {
  const Component = as === "li" ? motion.li : motion.div;
  return (
    <Component
      className={className}
      initial={hidden[from]}
      whileInView={shown[from]}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
