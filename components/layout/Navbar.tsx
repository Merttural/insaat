"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/ui/Logo";
import { SITE, navLinks } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

const panel = {
  open: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 0.55, ease, staggerChildren: 0.07, delayChildren: 0.12 },
  },
  closed: {
    clipPath: "inset(0% 0% 100% 0%)",
    transition: { duration: 0.4, ease, delay: 0.12, staggerChildren: 0.04, staggerDirection: -1 },
  },
};

const item = {
  open: { opacity: 1, x: 0, transition: { duration: 0.4, ease } },
  closed: { opacity: 0, x: -28, transition: { duration: 0.2 } },
};

export function Navbar({ showProjects }: { showProjects: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        scrolled || open ? "bg-navy-900 shadow-lg shadow-black/20" : "bg-gradient-to-b from-navy-950/80 to-transparent"
      }`}
    >
      <nav
        aria-label="Ana menü"
        className={`container-page relative z-50 flex items-center justify-between gap-4 transition-[padding] duration-500 ${
          scrolled && !open ? "py-3" : "py-6 sm:py-7"
        }`}
      >
        <motion.a
          href="#top"
          aria-label={`${SITE.name} ana sayfa`}
          onClick={() => setOpen(false)}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease }}
          whileHover={{ scale: 1.03 }}
        >
          <Logo />
        </motion.a>

        <motion.div
          className="flex items-center gap-4 sm:gap-6"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease }}
        >
          <a href={SITE.phoneHref} className="group text-right text-white">
            <span className="block text-xs font-light tracking-wide sm:text-sm">{SITE.phoneLabel}</span>
            <span className="mt-1 block text-lg leading-none font-bold tracking-tight transition-colors group-hover:text-gold-300 sm:text-2xl">
              {SITE.phoneDisplay}
            </span>
          </a>
          <span aria-hidden="true" className="h-10 w-px origin-center bg-white/30" />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobil-menu"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            className="relative flex h-11 w-11 items-center justify-center text-white"
          >
            <span className="relative block h-4 w-6">
              <motion.span
                aria-hidden="true"
                className="absolute left-0 h-0.5 w-6 bg-white"
                animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                style={{ top: 0 }}
                transition={{ duration: 0.3, ease }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute top-1.5 left-0 h-0.5 w-6 bg-white"
                animate={open ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute left-0 h-0.5 w-6 bg-white"
                animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                style={{ bottom: 0 }}
                transition={{ duration: 0.3, ease }}
              />
            </span>
          </button>
        </motion.div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobil-menu"
            variants={panel}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-40 bg-navy-900"
          >
            <div className="container-page flex h-full flex-col justify-center pt-28 pb-12">
              <ul className="space-y-1">
                {navLinks(showProjects).map((link, index) => (
                  <motion.li key={link.href} variants={item}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 py-2 text-3xl font-light text-white sm:text-5xl"
                    >
                      <span className="text-base font-medium text-gold-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="relative">
                        {link.label}
                        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold-400 transition-transform duration-300 group-hover:scale-x-100" />
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.a
                href={SITE.phoneHref}
                variants={item}
                className="mt-10 inline-flex w-fit items-center gap-4 text-white"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500 text-navy-900">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-light">{SITE.phoneLabel}</span>
                  <span className="text-2xl font-bold tracking-tight">{SITE.phoneDisplay}</span>
                </span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
