"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Calendar, Home, MapPin } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";

import { ProjectModal } from "@/components/sections/ProjectModal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { STATUS_LABELS, type Project, type ProjectStatus } from "@/lib/projects";

type Filter = "all" | ProjectStatus;

const TABS: { id: Filter; label: string }[] = [
  { id: "all", label: "Tümü" },
  { id: "ongoing", label: "Devam Eden Projeler" },
  { id: "completed", label: "Tamamlanan Projeler" },
];

export function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const visible = filter === "all" ? projects : projects.filter((p) => p.status === filter);
  const countFor = (id: Filter) =>
    id === "all" ? projects.length : projects.filter((p) => p.status === id).length;

  return (
    <section id="projeler" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Projeler"
          title="Bahçelievler'deki Projeler"
          description={
            projects.length > 0
              ? "Yayındaki projelerin konumunu ve durumunu buradan inceleyebilirsiniz."
              : "Projeler bu alanda yayınlanır. Binanız için ön değerlendirme isteyebilirsiniz."
          }
        />

        {projects.length > 0 && (
        <div
          role="tablist"
          aria-label="Proje durumuna göre filtrele"
          className="mx-auto mt-10 flex max-w-full gap-2 overflow-x-auto rounded-full bg-mist p-1.5 sm:w-fit"
        >
          {TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                id={`sekme-${tab.id}`}
                aria-selected={active}
                aria-controls="proje-listesi"
                onClick={() => setFilter(tab.id)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap ${
                  active ? "text-white" : "text-slate-600 hover:text-navy-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="proje-filtre"
                    className="absolute inset-0 rounded-full bg-navy-900 shadow"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">
                  {tab.label}
                  <span className={`ml-2 text-xs ${active ? "text-gold-400" : "text-slate-400"}`}>
                    {countFor(tab.id)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        )}

        {projects.length === 0 ? (
          <div className="mx-auto mt-12 max-w-2xl rounded-[1.75rem] bg-mist px-8 py-12 text-center">
            <p className="text-lg font-light text-navy-900">
              Proje bilgileri yayınlandıkça burada yer alır.
            </p>
            <a href="#iletisim" className="btn btn-navy mt-8">
              Ücretsiz ön değerlendirme alın
            </a>
          </div>
        ) : (
        <ul
          id="proje-listesi"
          role="tabpanel"
          aria-labelledby={`sekme-${filter}`}
          className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, index) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-mist shadow-sm transition-shadow duration-300 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent"
                  />
                  <span aria-hidden="true" className="card-shine pointer-events-none absolute inset-0" />
                  <span className="absolute bottom-0 left-0 px-5 py-4 text-sm font-light text-white">
                    <MapPin className="mb-1 h-4 w-4" aria-hidden="true" />
                    {project.location}
                  </span>
                </div>

                <div className="relative flex flex-1 flex-col p-6">
                  <span className="absolute -top-7 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-navy-900 shadow-md transition duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="pr-16 text-xl font-medium text-navy-900">{project.name}</h3>
                  <p className="mt-2 text-sm font-light text-navy-700">
                    {STATUS_LABELS[project.status]}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-600">
                    <li className="flex items-center gap-2.5">
                      <Home className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                      {project.units} daire
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Calendar className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                      {project.status === "completed" ? "Teslim yılı" : "Planlanan teslim"}:{" "}
                      {project.deliveryYear}
                    </li>
                  </ul>
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    aria-haspopup="dialog"
                    className="mt-6 inline-flex items-center justify-between gap-2 border-t border-slate-100 pt-5 text-sm font-semibold text-navy-900 transition-colors hover:text-gold-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500"
                  >
                    <span>
                      Projeyi İncele
                      <span className="sr-only">: {project.name}</span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        )}
      </div>

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  );
}
