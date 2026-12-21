import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SERVICES } from "@/lib/content";
import { IMAGES } from "@/lib/images";

export function Services() {
  return (
    <section id="hizmetler" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <Reveal>
          <h2 className="max-w-xl text-3xl leading-tight font-medium text-balance text-navy-900 sm:text-4xl">
            Size nasıl yardımcı olabiliriz?
          </h2>
        </Reveal>

        <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const image = IMAGES[service.image];
            return (
              <Reveal as="li" key={service.title} delay={index * 0.08}>
                <a href="#iletisim" className="group block">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-navy-900">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-navy-900 sm:text-lg">{service.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{service.text}</p>
                </a>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-16">
          <h2 className="max-w-xl text-3xl leading-tight font-medium text-balance text-navy-900 sm:text-4xl">
            Binanız mı var? Birlikte değerlendirelim.
          </h2>
          <a href="#iletisim" className="group relative mt-8 block overflow-hidden rounded-[1.75rem]">
            <span className="relative block aspect-[16/10] sm:aspect-[21/9]">
              <Image
                src={IMAGES.santiyeBanner.src}
                alt={IMAGES.santiyeBanner.alt}
                fill
                sizes="(min-width: 1024px) 1100px, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </span>
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-navy-950/80 to-transparent px-5 py-5 text-white sm:px-8">
              <span className="text-sm font-medium sm:text-base">Ücretsiz ön değerlendirme alın</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
