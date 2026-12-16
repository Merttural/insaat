import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/ui/Logo";
import { NAV_LINKS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo />
          <p className="mt-6 text-sm leading-relaxed">
            25 yılı aşkın tecrübemizle kat karşılığı inşaat ve kentsel dönüşümde şeffaf
            sözleşme, öz sermaye gücü ve iskanlı teslim ilkesiyle çalışıyoruz.
          </p>
        </div>

        <nav aria-label="Hızlı linkler">
          <h2 className="text-sm font-semibold tracking-[0.18em] text-gold-400 uppercase">
            Hızlı Linkler
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-gold-300">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.18em] text-gold-400 uppercase">
            Çalışma Saatleri
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {SITE.hours.map((item) => (
              <li key={item.days} className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                <span>
                  <span className="block text-white">{item.days}</span>
                  {item.time}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.18em] text-gold-400 uppercase">
            İletişim
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
              <span>
                {SITE.address.line1}, {SITE.address.line2}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
              <a href={SITE.phoneHref} className="hover:text-gold-300">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-gold-300">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page space-y-3 py-8 text-xs leading-relaxed text-slate-400">
          <p>
            <strong className="font-semibold text-slate-300">Yasal uyarı:</strong> Bu sitedeki
            görseller, proje bilgileri ve ölçüler tanıtım amaçlıdır; bağlayıcı bir teklif veya
            sözleşme niteliği taşımaz. Paylaşım oranı, teslim tarihi ve teknik şartname her bina
            için ayrıca hazırlanan noter onaylı sözleşmede belirlenir. Kentsel dönüşüm
            uygulamaları 6306 sayılı Kanun ve ilgili mevzuat hükümlerine tabidir.
          </p>
          <p>
            © {new Date().getFullYear()} {SITE.name}. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
