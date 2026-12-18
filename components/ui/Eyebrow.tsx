"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Eyebrow({
  children,
  centered,
  className,
}: {
  children: ReactNode;
  centered: boolean;
  className: string;
}) {
  return (
    <p className={className}>
      <motion.span
        aria-hidden="true"
        className="h-px w-8 origin-left bg-gold-500"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
      {children}
      {centered && (
        <motion.span
          aria-hidden="true"
          className="h-px w-8 origin-right bg-gold-500"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </p>
  );
}
