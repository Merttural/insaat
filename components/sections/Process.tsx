import { Check } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/lib/content";

export function Process() {
  return (
    <section id="surec" className="bg-mist py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Kentsel Dönüşüm Süreci"
          title="Kat Malikleri İçin Şeffaf ve Güvenli Süreç"
          description="Dört adımda, her aşamada ne yapıldığını, ne zaman yapılacağını ve kimin sorumlu olduğunu yazılı olarak bilirsiniz."
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              delay={index * 0.08}
              className="group relative flex h-full flex-col rounded-xl border border-slate-200 bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-2 hover:border-gold-500/60 hover:shadow-xl"
            >
                <span
                  aria-hidden="true"
                  className="font-display absolute top-5 right-6 text-5xl font-bold text-slate-100 transition-colors group-hover:text-gold-200"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-navy-900 text-gold-400 transition duration-500 group-hover:scale-110 group-hover:-rotate-6">
                  <step.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl leading-snug font-semibold text-navy-900">
                  <span className="sr-only">{index + 1}. adım: </span>
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12 text-center">
          <a href="#iletisim" className="btn btn-navy">
            Ücretsiz Risk Analizi Talep Edin
          </a>
        </Reveal>
      </div>
    </section>
  );
}
