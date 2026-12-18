import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { STATS } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { SITE } from "@/lib/site";

export function WhyUs() {
  return (
    <section id="kurumsal" className="bg-texture relative overflow-hidden py-24 text-white sm:py-32">
      <div className="container-page">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 className="text-4xl leading-tight font-light text-balance sm:text-5xl lg:text-6xl">
              Bahçelievler&apos;de yaşama değer katan yapılar inşa ediyoruz.
            </h2>
          </Reveal>
          <Reveal from="right" delay={0.1} className="lg:pt-3">
            <p className="text-base leading-loose text-white/70 sm:text-lg">
              {SITE.name}, Soğanlı&apos;daki ofisinden kat karşılığı inşaat ve kentsel dönüşüm
              yürütür. Paylaşım oranı, malzeme standardı ve teslim tarihi ilk görüşmede masaya
              konur; her daire yapı kullanma izin belgesiyle teslim edilir.
            </p>
            <a
              href="#iletisim"
              className="mt-8 inline-flex text-sm text-gold-400 underline underline-offset-4 hover:text-gold-300"
            >
              Ücretsiz ön değerlendirme alın
            </a>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-wrap gap-8 text-lg font-light sm:gap-14">
          <a href="#projeler" className="inline-flex items-center gap-3 hover:text-gold-300">
            Devam Eden Projeler
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="#projeler" className="inline-flex items-center gap-3 hover:text-gold-300">
            Tamamlanan Projeler
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="relative mt-8">
          <div className="relative h-[420px] overflow-hidden rounded-[1.75rem] sm:h-[520px]">
            <Image
              src={IMAGES.siteCranes.src}
              alt={IMAGES.siteCranes.alt}
              fill
              sizes="(min-width: 1024px) 1100px, 100vw"
              className="kenburns object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/55 to-transparent" />
            <p className="absolute top-1/3 left-8 max-w-xs text-3xl leading-tight font-light sm:left-14 sm:text-4xl">
              Mahalleye yeni bir siluet,
              <br />
              eve yeni bir yaşam.
            </p>
          </div>
          <a
            href="#projeler"
            className="relative mt-4 flex h-56 max-w-xs flex-col justify-between rounded-2xl bg-gold-500 p-7 text-white sm:absolute sm:bottom-0 sm:left-10 sm:mt-0 sm:translate-y-1/4"
          >
            <span className="text-2xl leading-tight font-light">
              Projelerimizi
              <br />
              inceleyin
            </span>
            <ArrowRight className="h-8 w-8" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="relative mt-28 overflow-hidden py-20 sm:py-28">
        <Image
          src={IMAGES.hero.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-navy-950/55" />
        <div className="container-page relative">
          <h2 className="mx-auto max-w-3xl text-center text-4xl leading-tight font-light text-balance sm:text-5xl">
            Her yeni binada daha sağlam, daha ferah bir yaşam.
          </h2>
          <ul className="mt-16 grid gap-12 md:grid-cols-3">
            {STATS.map((stat, index) => (
              <Reveal as="li" key={stat.label} delay={index * 0.12} className="text-center">
                <p className="text-5xl font-medium sm:text-6xl">{stat.value}</p>
                <p className="mt-3 text-xl font-light">{stat.label}</p>
                <span className="mx-auto my-6 block h-px w-full max-w-xs bg-white/30" />
                <p className="mx-auto max-w-xs text-sm leading-loose text-white/70">{stat.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
