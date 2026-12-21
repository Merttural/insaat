/**
 * Firma bilgileri tek yerden yönetilir.
 * E-posta adresi henüz paylaşılmadı; iletişim GSM ve WhatsApp üzerinden yürür.
 */
export const SITE = {
  name: "BG Yapı İnşaat",
  shortName: "BG Yapı",
  logoMark: "BG",
  logoPrimary: "YAPI",
  logoSecondary: "İNŞAAT",
  url: "https://www.bgyapi.example",
  description:
    "Bahçelievler’de kentsel dönüşüm ve kat karşılığı inşaat yapan BG Yapı İnşaat; yazılı teklif, açık paylaşım ve iskanlı teslim hedefiyle çalışır.",
  phoneLabel: "GSM",
  phoneDisplay: "0530 172 04 15",
  phoneHref: "tel:+905301720415",
  /** Uluslararası biçimde, başında + olmadan (wa.me biçimi). */
  whatsappNumber: "905301720415",
  address: {
    line1: "Soğanlı Mahallesi, Mustafa Kemal Paşa Caddesi No: 152/A",
    line2: "Bahçelievler / İstanbul",
  },
  hours: [
    { days: "Pazartesi – Cuma", time: "09:00 – 18:30" },
    { days: "Cumartesi", time: "10:00 – 16:00" },
    { days: "Pazar", time: "Randevu ile" },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Kurumsal", href: "#kurumsal" },
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Projeler", href: "#projeler" },
  { label: "Kentsel Dönüşüm", href: "#surec" },
  { label: "Yaklaşım", href: "#yaklasim" },
  { label: "İletişim", href: "#iletisim" },
] as const;

export function navLinks(showProjects: boolean) {
  return showProjects ? NAV_LINKS : NAV_LINKS.filter((link) => link.href !== "#projeler");
}

export const CTA_LABEL = "Sizi Arayalım";

const DEFAULT_WHATSAPP_MESSAGE =
  "Merhaba, BG Yapı İnşaat ile binamızın kentsel dönüşümü hakkında bilgi almak istiyorum.";

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mapsUrl(): string {
  const query = `${SITE.name}, ${SITE.address.line1}, ${SITE.address.line2}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
