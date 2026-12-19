import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROACH_ITEMS } from "@/lib/content";

export function Testimonials() {
  return (
    <section id="yaklasim" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Yaklaşımımız"
          title="Sözümüzü Yazılı Veriyoruz"
          description="Bahçelievler’de kentsel dönüşüm ve kat karşılığı inşaatta süreci açık yürütür, kararları yazılı hale getiririz."
        />

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {APPROACH_ITEMS.map((item, index) => (
            <Reveal
              as="li"
              key={item.title}
              from="scale"
              delay={index * 0.1}
              className="flex h-full flex-col rounded-xl border border-slate-200 bg-mist p-8 transition duration-500 hover:-translate-y-2 hover:shadow-xl"
            >
              <p className="text-sm font-medium tracking-wide text-gold-700">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-xl font-medium text-navy-900">{item.title}</h3>
              <p className="mt-4 flex-1 text-base leading-relaxed text-slate-700">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
