/**
 * Firma bilgileri tek yerden yönetilir.
 *
 * DİKKAT: Telefon, WhatsApp numarası, e-posta ve adres ÖRNEK değerlerdir.
 * Yayına almadan önce gerçek bilgilerle değiştirin.
 */
export const SITE = {
  name: "Aras Yapı & Mimarlık",
  shortName: "Aras Yapı",
  logoPrimary: "ARAS YAPI",
  logoSecondary: "& MİMARLIK",
  url: "https://www.arasyapi.example",
  description:
    "Kentsel dönüşümde şeffaf sözleşme, kesintisiz kira yardımı ve iskanlı teslim. Deprem yönetmeliğine tam uyumlu, öz sermayeyle inşa edilen yaşam alanları.",
  phoneDisplay: "+90 (216) 000 00 00",
  phoneHref: "tel:+902160000000",
  /** Uluslararası biçimde, başında + olmadan (wa.me biçimi). */
  whatsappNumber: "905000000000",
  email: "info@arasyapi.example",
  address: {
    line1: "Bağdat Caddesi No: 100, Kat: 3",
    line2: "Suadiye, 34740 Kadıköy / İstanbul",
  },
  hours: [
    { days: "Pazartesi – Cuma", time: "09:00 – 18:30" },
    { days: "Cumartesi", time: "10:00 – 16:00" },
    { days: "Pazar", time: "Randevu ile" },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Kurumsal", href: "#kurumsal" },
  { label: "Projelerimiz", href: "#projeler" },
  { label: "Kentsel Dönüşüm Süreci", href: "#surec" },
  { label: "Referanslar", href: "#referanslar" },
  { label: "İletişim", href: "#iletisim" },
] as const;

export const CTA_LABEL = "Kat Maliki Bilgilendirme / Teklif Al";

const DEFAULT_WHATSAPP_MESSAGE =
  "Merhaba, binamızın kentsel dönüşümü hakkında bilgi almak istiyorum.";

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mapsUrl(): string {
  const query = `${SITE.name}, ${SITE.address.line1}, ${SITE.address.line2}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
