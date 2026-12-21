import { ArrowUpRight, Phone } from "lucide-react";

import { Logo } from "@/components/ui/Logo";
import { SITE, navLinks } from "@/lib/site";

export function Footer({ showProjects }: { showProjects: boolean }) {
  return (
    <footer className="bg-[#eef1f2] text-navy-900">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo tone="dark" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-navy-800">
            {SITE.address.line1}
            <br />
            {SITE.address.line2}
          </p>
        </div>

        <nav aria-label="Hızlı linkler" className="text-2xl font-light">
          <ul className="space-y-4">
            {navLinks(showProjects).map((link) => (
              <li key={link.href}>
                <a href={link.href} className="group inline-flex items-center gap-2 hover:text-gold-700">
                  {link.label}
                  <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-base">
          <ul className="space-y-4">
            <li>
              <a href="#yaklasim" className="inline-flex items-center gap-2 hover:text-gold-700">
                Çalışma Yaklaşımımız
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
            {showProjects && (
            <li>
              <a href="#projeler" className="inline-flex items-center gap-2 hover:text-gold-700">
                Projeler
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
            )}
            <li>
              <a href="#surec" className="inline-flex items-center gap-2 hover:text-gold-700">
                Kentsel Dönüşüm Süreci
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <a href={SITE.phoneHref} className="inline-flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy-900 shadow-sm">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm">{SITE.phoneLabel}</span>
              <span className="text-2xl font-bold tracking-tight">{SITE.phoneDisplay}</span>
            </span>
          </a>
          <a href="#top" className="mt-8 inline-flex text-sm hover:text-gold-700">
            Yukarı dön
          </a>
        </div>
      </div>

      <div className="bg-navy-900 text-white">
        <div className="container-page space-y-3 py-6 text-center text-xs leading-relaxed text-white/70 sm:text-sm">
          <p>
            Bu sitedeki görseller tanıtım amaçlıdır. Paylaşım oranı ve teslim tarihi her bina
            için ayrıca hazırlanan sözleşmede belirlenir.
          </p>
          <p>
            Hizmetler bölümündeki inşaat fotoğrafları örnek görsellerdir. Fotoğraflar: buzkozan,{" "}
            <a
              href="https://creativecommons.org/licenses/by/3.0/"
              className="underline decoration-white/40 underline-offset-2 hover:text-white"
            >
              CC BY 3.0
            </a>
            . Görseller kırpılarak kullanılmıştır.
          </p>
          <p>© {new Date().getFullYear()} {SITE.name}. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}
