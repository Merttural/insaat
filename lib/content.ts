import {
  BadgeCheck,
  Gem,
  HandCoins,
  KeyRound,
  Landmark,
  Layers,
  Scale,
  SearchCheck,
  type LucideIcon,
} from "lucide-react";

export const STATS = [
  {
    value: "Şeffaf",
    label: "Sözleşme",
    text: "Paylaşım oranı, malzeme markası ve teslim tarihi noter onaylı sözleşmede yazılıdır.",
  },
  {
    value: "Kesintisiz",
    label: "Kira Yardımı",
    text: "Tahliyeden anahtar teslimine kadar kira yardımınız her ay hesabınıza yatar.",
  },
  {
    value: "İskanlı",
    label: "Teslim",
    text: "Dairenizi yapı kullanma izin belgesi alınmış olarak, yazılı takvimle teslim ederiz.",
  },
] as const;

export interface ProcessStep {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    icon: SearchCheck,
    title: "Ücretsiz Risk Analizi & Değerleme",
    description:
      "Binanızın taşıyıcı sistemini, zemin koşullarını ve imar haklarını lisanslı kuruluşlarla birlikte inceliyor; sonuçları tüm kat maliklerine yazılı rapor olarak sunuyoruz.",
    points: [
      "Riskli yapı tespiti ve karot analizi",
      "Güncel imar durumu ve emsal hesabı",
      "Bağımsız gayrimenkul değerleme raporu",
    ],
  },
  {
    icon: Scale,
    title: "Adil Paylaşım & Hukuki Güvence",
    description:
      "Paylaşım oranı, daire büyüklükleri ve teslim tarihi ilk toplantıda açıkça masaya konur. Her kat malikinin hakkı noter onaylı sözleşmeyle güvence altına alınır.",
    points: [
      "Noter onaylı kat karşılığı inşaat sözleşmesi",
      "Marka ve model yazılı teknik şartname",
      "Gecikmeye karşı cezai şart maddesi",
    ],
  },
  {
    icon: HandCoins,
    title: "Kira Yardımı & Taşınma Desteği",
    description:
      "Tahliyeden anahtar teslimine kadar kira yardımınız her ay düzenli olarak hesabınıza yatar. Taşınma ve resmi başvuru süreçlerinde ekibimiz yanınızdadır.",
    points: [
      "İnşaat süresince kesintisiz kira yardımı",
      "Taşınma organizasyonu desteği",
      "Devlet kira yardımı başvurularında rehberlik",
    ],
  },
  {
    icon: KeyRound,
    title: "Anahtar Teslim & İskan Garantisi",
    description:
      "Birinci sınıf malzemeyle yükselen binanızı şantiye kamerasından ve aylık raporlardan takip eder, dairenizi iskanı alınmış olarak teslim alırsınız.",
    points: [
      "7/24 şantiye kamerası ve aylık ilerleme raporu",
      "Yapı kullanma izin belgesiyle (iskan) teslim",
      "Teslim sonrası garanti ve teknik servis",
    ],
  },
];

export interface QualityStandard {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const QUALITY_STANDARDS: QualityStandard[] = [
  {
    icon: Layers,
    title: "Zemin Etüdü ve Radye Temel",
    description:
      "Her projeye parsel bazlı zemin etüdüyle başlıyor; binalarımızı radye temel ve perde duvarlı taşıyıcı sistemle, güncel Türkiye Bina Deprem Yönetmeliği'ne uygun inşa ediyoruz.",
  },
  {
    icon: Gem,
    title: "1. Sınıf Malzeme ve İşçilik",
    description:
      "C35/C40 hazır beton, TSE belgeli nervürlü çelik ve markalı ince yapı malzemeleri kullanıyoruz. Her malzeme teknik şartnamede marka ve model olarak yazılıdır.",
  },
  {
    icon: Landmark,
    title: "Öz Sermaye Gücü",
    description:
      "Projelerimizi ön satışa bağlı kalmadan öz kaynaklarımızla finanse ediyoruz. Piyasa koşulları ne olursa olsun şantiyede iş durmaz, teslim tarihi değişmez.",
  },
  {
    icon: BadgeCheck,
    title: "İskan ve Garanti Taahhüdü",
    description:
      "Dairenizi yapı kullanma izin belgesi alınmış olarak teslim ediyor; taşıyıcı sistemde ve ortak alanlarda teslim sonrası garanti ve teknik servis sunuyoruz.",
  },
];

export interface Testimonial {
  name: string;
  role: string;
  building: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Mehmet Yıldırım",
    role: "Apartman Yöneticisi",
    building: "Çınar Apartmanı · Soğanlı, Bahçelievler",
    quote:
      "Elli yıllık binamızı yıkmaya karar vermek kolay olmadı. BG Yapı ilk toplantıdan itibaren her soruya yazılı cevap verdi; sözleşmede ne yazıyorsa şantiyede onu gördük. Dairelerimizi söz verilen tarihte teslim aldık.",
  },
  {
    name: "Ayşe Karaca",
    role: "Kat Maliki",
    building: "Güneş Apartmanı · Şirinevler, Bahçelievler",
    quote:
      "En çok kira yardımı konusunda endişeliydim. İnşaat boyunca ödemem bir gün bile gecikmedi. Binamızın yükselişini şantiye kamerasından telefonumla izlemek ayrıca güven verdi.",
  },
  {
    name: "Hasan Demirtaş",
    role: "Site Yönetim Kurulu Başkanı",
    building: "Yeşilyurt Sitesi · Yenibosna, Bahçelievler",
    quote:
      "Üç ayrı firmadan teklif aldık; paylaşım oranlarını ve teknik şartnameyi bu kadar açık sunan tek firma BG Yapı oldu. Kat maliklerinin tamamı sözleşmeyi gönül rahatlığıyla imzaladı.",
  },
];
