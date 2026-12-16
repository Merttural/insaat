"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpenCheck } from "lucide-react";
import Image from "next/image";

import { STATS } from "@/lib/content";
import { IMAGES } from "@/lib/images";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-navy-900">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 14, ease: "easeOut" }}
      >
        <Image
          src={IMAGES.hero.src}
          alt={IMAGES.hero.alt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/80 via-navy-900/55 to-navy-900"
      />

      <div className="container-page flex flex-1 items-center pt-32 pb-16 sm:pt-36">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-gold-400 uppercase"
          >
            <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
            Kentsel Dönüşüm &amp; Kat Karşılığı İnşaat
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-6 text-4xl leading-[1.1] font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl"
          >
            Geleceğin Yaşam Alanlarını{" "}
            <span className="text-gold-400">Güvenle</span> İnşa Ediyoruz.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-pretty text-slate-200 sm:text-lg"
          >
            Deprem yönetmeliğine %100 uyumlu, şeffaf sözleşme süreçleri ve zamanında
            teslim garantisiyle mülkünüze değer katıyoruz.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a href="#projeler" className="btn btn-gold">
              Tamamlanan Projelerimiz
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#surec" className="btn btn-outline-light">
              <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
              Kentsel Dönüşüm Rehberi
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease }}
        className="border-t border-white/15 bg-navy-950/60 backdrop-blur-sm"
      >
        <dl className="container-page grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col px-2 py-6 text-center sm:py-8 ${
                index % 2 === 1 ? "border-l border-white/15" : ""
              } ${index >= 2 ? "border-t border-white/15 lg:border-t-0" : ""} ${
                index > 0 ? "lg:border-l lg:border-white/15" : ""
              }`}
            >
              <dt className="order-2 mt-1 text-xs font-medium tracking-wider text-slate-300 uppercase sm:text-sm">
                {stat.label}
              </dt>
              <dd className="font-display order-1 text-3xl font-bold text-gold-400 sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
