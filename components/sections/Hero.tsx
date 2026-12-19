"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import { IMAGES } from "@/lib/images";
import { STATUS_LABELS, type Project } from "@/lib/projects";

const COPY = [
  { lead: "Bahçelievler'de", accent: "kentsel dönüşüm." },
  { lead: "Kat karşılığı inşaatta", accent: "yazılı teklif." },
  { lead: "Riskli binalar için", accent: "ön değerlendirme." },
  { lead: "Soğanlı'dan", accent: "açık bir süreç." },
  { lead: "Bahçelievler'de", accent: "net bir muhatap." },
];

const SERVICE_SLIDES = [
  {
    id: "donusum",
    image: IMAGES.hero,
    name: "Kentsel Dönüşüm",
    statusLabel: "Bahçelievler",
    ...COPY[0],
  },
  {
    id: "kat-karsiligi",
    image: IMAGES.facadeBalconies,
    name: "Kat Karşılığı",
    statusLabel: "Yazılı paylaşım",
    ...COPY[1],
  },
  {
    id: "on-degerlendirme",
    image: IMAGES.siteTeam,
    name: "Ön Değerlendirme",
    statusLabel: "İlk görüşme",
    ...COPY[2],
  },
  {
    id: "surec",
    image: IMAGES.siteCranes,
    name: "Dönüşüm Süreci",
    statusLabel: "Adım adım",
    ...COPY[3],
  },
  {
    id: "iletisim",
    image: IMAGES.lowRise,
    name: "BG Yapı İnşaat",
    statusLabel: "Soğanlı ofis",
    ...COPY[4],
  },
];

export function Hero({ projects }: { projects: Project[] }) {
  const slides = useMemo(() => {
    const source = projects.length > 0 ? projects.slice(0, 5) : [];
    if (source.length === 0) return SERVICE_SLIDES;
    return source.map((project, index) => ({
      id: project.id,
      image: project.cover,
      name: project.name.replace(/^BG\s/, ""),
      statusLabel: STATUS_LABELS[project.status],
      ...COPY[index % COPY.length],
    }));
  }, [projects]);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const safeIndex = index % slides.length;
  const slide = slides[safeIndex];

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <section
      id="top"
      data-paused={paused ? "" : undefined}
      className="relative isolate h-svh min-h-[680px] overflow-hidden bg-navy-900"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="bg-texture absolute inset-0" />
      {slides.map((item, itemIndex) => (
        <motion.div
          key={item.id}
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: itemIndex === safeIndex ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          aria-hidden={itemIndex !== safeIndex}
        >
          <Image
            src={item.image.src}
            alt=""
            fill
            preload={itemIndex === 0}
            fetchPriority={itemIndex === 0 ? "high" : "auto"}
            sizes="100vw"
            className={`object-cover object-center opacity-80 ${itemIndex === safeIndex ? "kenburns" : ""}`}
          />
        </motion.div>
      ))}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-950/80 via-navy-900/45 to-navy-900/20"
      />

      <div className="container-page relative z-10 flex h-full flex-col justify-center pb-44 pt-28 sm:pb-40">
        <AnimatePresence mode="wait">
          <motion.h1
            key={slide.id}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl text-4xl leading-[1.08] font-light text-balance text-white sm:text-6xl lg:text-7xl"
          >
            {slide.lead}
            <br />
            <strong className="font-semibold">{slide.accent}</strong>
          </motion.h1>
        </AnimatePresence>
        <motion.a
          href={projects.length > 0 ? "#projeler" : "#iletisim"}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="btn btn-gold mt-10 w-fit"
        >
          {projects.length > 0 ? "Projeyi İncele" : "Ön Değerlendirme Alın"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </motion.a>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="container-page pb-6">
          <div
            className="flex gap-2 overflow-x-auto pr-40 pb-2"
            role="tablist"
            aria-label={projects.length > 0 ? "Öne çıkan projeler" : "Hizmetler"}
          >
            {slides.map((item, itemIndex) => {
              const active = itemIndex === safeIndex;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setIndex(itemIndex)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + itemIndex * 0.06 }}
                  className={`relative flex min-w-[220px] shrink-0 items-start gap-3 overflow-hidden rounded-2xl px-4 py-4 text-left text-white transition ${
                    active ? "bg-white/15" : "hover:bg-white/10"
                  }`}
                >
                  {active && slides.length > 1 && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white/20">
                      <span key={`${item.id}-${safeIndex}`} className="slide-progress block h-full bg-gold-400" />
                    </span>
                  )}
                  <span className="text-sm font-medium text-gold-300">
                    {String(itemIndex + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-base leading-tight font-medium sm:text-lg">
                      {item.name}
                    </span>
                    <span className="mt-1 block text-sm text-white/75">{item.statusLabel}</span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      <a
        href="#iletisim"
        className="animate-float absolute top-1/2 right-6 z-10 hidden rounded-2xl bg-gold-500 px-5 py-6 text-center text-sm leading-tight font-medium text-navy-900 shadow-lg lg:block"
      >
        <Phone className="mx-auto mb-3 h-5 w-5" aria-hidden="true" />
        Sizi
        <br />
        Arayalım
      </a>
    </section>
  );
}
