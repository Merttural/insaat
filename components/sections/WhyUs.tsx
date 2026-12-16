import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QUALITY_STANDARDS } from "@/lib/content";
import { IMAGES } from "@/lib/images";

export function WhyUs() {
  return (
    <section id="kurumsal" className="relative overflow-hidden bg-navy-900 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          tone="dark"
          eyebrow="Kurumsal"
          title="Neden Aras Yapı?"
          description="25 yılı aşkın süredir aynı ilkeyle çalışıyoruz: söz verdiğimiz teknik standardı, yazdığımız tarihte ve yazdığımız bedelle teslim etmek."
        />

        <div className="mt-14 grid items-stretch gap-10 lg:grid-cols-5">
          <Reveal className="relative min-h-72 overflow-hidden rounded-xl lg:col-span-2 lg:min-h-0">
            <Image
              src={IMAGES.siteTeam.src}
              alt={IMAGES.siteTeam.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent"
            />
            <p className="absolute right-6 bottom-6 left-6 border-l-2 border-gold-500 pl-4 text-sm leading-relaxed text-white">
              Her projede şantiye şefi, statik proje müellifi ve kalite sorumlusu kat
              maliklerinin sorularını doğrudan yanıtlar.
            </p>
          </Reveal>

          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-3">
            {QUALITY_STANDARDS.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={index * 0.08}
                className="h-full rounded-xl border border-white/10 bg-navy-800/70 p-7 transition duration-300 hover:border-gold-500/50 hover:bg-navy-800"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-gold-500/40 text-gold-400">
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
