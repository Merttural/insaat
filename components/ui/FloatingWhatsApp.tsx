"use client";

import { motion } from "framer-motion";

import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappUrl } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile hızlı iletişim"
      initial={{ opacity: 0, y: 28, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ scale: 1.06 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 18 }}
      className="fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-full bg-whatsapp py-3.5 pr-3.5 pl-3.5 text-white shadow-xl shadow-black/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:bottom-6 sm:pr-6"
    >
      <span className="relative flex h-7 w-7 items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40 motion-reduce:hidden"
        />
        <WhatsAppIcon className="relative h-7 w-7" />
      </span>
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp ile Yazın</span>
    </motion.a>
  );
}
