import { Quote } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/content";

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export function Testimonials() {
  return (
    <section id="referanslar" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Referanslar"
          title="Binasını Bize Emanet Edenler Anlatıyor"
          description="Apartman yöneticilerimiz ve kat maliklerimiz, süreci başından sonuna yaşayanlar olarak görüşlerini paylaşıyor."
        />

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <Reveal
              as="li"
              key={item.name}
              from="scale"
              delay={index * 0.1}
              className="group relative flex h-full flex-col rounded-xl border border-slate-200 bg-mist p-8 transition duration-500 hover:-translate-y-2 hover:shadow-xl"
            >
              <Quote
                className="absolute top-6 right-6 h-10 w-10 text-gold-200 transition duration-500 group-hover:scale-125 group-hover:text-gold-400"
                aria-hidden="true"
              />
              <blockquote className="flex-1 text-base leading-relaxed text-slate-700">
                “{item.quote}”
              </blockquote>
              <footer className="mt-7 flex items-center gap-4 border-t border-slate-200 pt-6">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-semibold text-gold-400"
                >
                  {initials(item.name)}
                </span>
                <span>
                  <span className="block font-semibold text-navy-900">{item.name}</span>
                  <span className="block text-sm text-gold-700">{item.role}</span>
                  <span className="block text-sm text-slate-500">{item.building}</span>
                </span>
              </footer>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
