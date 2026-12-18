"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Building2, Calendar, Check, Home, Layers, MapPin, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { STATUS_LABELS, type Project } from "@/lib/projects";
import { whatsappUrl } from "@/lib/site";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && <ModalContent key={project.id} project={project} onClose={onClose} />}
    </AnimatePresence>
  );
}

function ModalContent({ project, onClose }: { project: Project; onClose: () => void }) {
  const [activeImage, setActiveImage] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      // Odağı pencere içinde tut.
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, [onClose]);

  const image = project.gallery[activeImage];
  const titleId = `proje-baslik-${project.id}`;

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-950/80 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Pencereyi kapat"
          className="absolute top-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-navy-900/85 text-white backdrop-blur transition hover:bg-gold-500 hover:text-navy-900"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-y-auto overscroll-contain">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900 sm:aspect-[16/8]">
            <AnimatePresence mode="wait">
              <motion.div
                key={image.src}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"
            />
            <span
              className={`absolute top-4 left-4 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide ${
                project.status === "completed"
                  ? "bg-gold-500 text-navy-900"
                  : "bg-white text-navy-900"
              }`}
            >
              {STATUS_LABELS[project.status]}
            </span>
          </div>

          <div
            className="flex gap-2 overflow-x-auto bg-navy-900 px-4 py-3"
            role="group"
            aria-label="Proje galerisi"
          >
            {project.gallery.map((item, index) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`Fotoğraf ${index + 1}: ${item.alt}`}
                aria-pressed={index === activeImage}
                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 transition sm:h-20 sm:w-32 ${
                  index === activeImage
                    ? "border-gold-500"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={item.src} alt="" fill sizes="128px" className="object-cover" />
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-9">
            <h3 id={titleId} className="text-2xl font-bold text-navy-900 sm:text-3xl">
              {project.name}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-600" aria-hidden="true" />
                {project.location} · {project.neighborhood}
              </li>
              <li className="flex items-center gap-2">
                <Home className="h-4 w-4 text-gold-600" aria-hidden="true" />
                {project.units} daire
              </li>
              <li className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-gold-600" aria-hidden="true" />
                {project.floors}
              </li>
              <li className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gold-600" aria-hidden="true" />
                {project.status === "completed" ? "Teslim" : "Planlanan teslim"}:{" "}
                {project.deliveryYear}
              </li>
            </ul>

            {project.progress !== undefined && (
              <div className="mt-6">
                <div className="flex items-center justify-between text-sm font-medium text-navy-900">
                  <span>İnşaat ilerlemesi</span>
                  <span>%{project.progress}</span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={project.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="İnşaat ilerlemesi"
                  className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200"
                >
                  <div
                    className="h-full rounded-full bg-gold-500"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            )}

            <p className="mt-6 leading-relaxed text-slate-600">{project.summary}</p>

            <div className="mt-9 grid gap-9 lg:grid-cols-2">
              <section aria-labelledby={`${titleId}-teknik`}>
                <h4
                  id={`${titleId}-teknik`}
                  className="flex items-center gap-2 text-lg font-semibold text-navy-900"
                >
                  <Building2 className="h-5 w-5 text-gold-600" aria-hidden="true" />
                  Teknik Özellikler
                </h4>
                <dl className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200">
                  {project.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-[8.5rem_1fr] gap-3 px-4 py-3 text-sm"
                    >
                      <dt className="font-medium text-slate-500">{spec.label}</dt>
                      <dd className="font-medium text-navy-900">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <div className="space-y-9">
                <section aria-labelledby={`${titleId}-plan`}>
                  <h4
                    id={`${titleId}-plan`}
                    className="flex items-center gap-2 text-lg font-semibold text-navy-900"
                  >
                    <Layers className="h-5 w-5 text-gold-600" aria-hidden="true" />
                    Kat Planı Özeti
                  </h4>
                  <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-navy-900 text-white">
                        <tr>
                          <th scope="col" className="px-4 py-2.5 font-medium">
                            Daire tipi
                          </th>
                          <th scope="col" className="px-4 py-2.5 font-medium">
                            Brüt alan
                          </th>
                          <th scope="col" className="px-4 py-2.5 text-right font-medium">
                            Adet
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {project.floorPlans.map((plan) => (
                          <tr key={plan.type}>
                            <th scope="row" className="px-4 py-3 font-semibold text-navy-900">
                              {plan.type}
                            </th>
                            <td className="px-4 py-3 text-slate-600">{plan.area}</td>
                            <td className="px-4 py-3 text-right text-slate-600">
                              {plan.count}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section aria-labelledby={`${titleId}-ozellik`}>
                  <h4 id={`${titleId}-ozellik`} className="text-lg font-semibold text-navy-900">
                    Öne Çıkanlar
                  </h4>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                          aria-hidden="true"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-7 sm:flex-row">
              <a
                href="#iletisim"
                onClick={onClose}
                className="btn btn-gold"
              >
                Bilgilendirme / Teklif Al
              </a>
              <a
                href={whatsappUrl(`Merhaba, ${project.name} projesi hakkında bilgi almak istiyorum.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-navy"
              >
                Bu Proje Hakkında WhatsApp&apos;tan Yazın
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
