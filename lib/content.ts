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

import type { ImageKey } from "@/lib/images";

export const STATS = [
  {
    value: "Şeffaf",
    label: "Sözleşme",
    text: "Paylaşım oranı, malzeme standardı ve teslim takvimi ilk görüşmeden sonra yazılı teklifte yer alır.",
  },
  {
    value: "Yazılı",
    label: "Süreç",
    text: "Her adımda ne yapılacağını, ne zaman yapılacağını ve kimin sorumlu olduğunu yazılı olarak paylaşıyoruz.",
  },
  {
    value: "İskanlı",
    label: "Teslim",
    text: "Hedefimiz, daireyi yapı kullanma izin belgesi alınmış olarak ve sözleşmedeki takvimle teslim etmektir.",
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
    title: "Ücretsiz Ön Değerlendirme",
    description:
      "Binanızın durumunu, parsel bilgilerini ve dönüşüm için ilk bakışta görünen kısıtları birlikte konuşuruz. Uygunsa sonraki teknik incelemeyi planlarız.",
    points: [
      "Bina ve parsel için ilk görüşme",
      "Riskli yapı süreci hakkında bilgilendirme",
      "Kat maliklerine yazılı ön not",
    ],
  },
  {
    icon: Scale,
    title: "Paylaşım ve Sözleşme",
    description:
      "Paylaşım oranı, daire büyüklükleri ve teslim takvimi kat malikleriyle açıkça konuşulur. Anlaşma sağlanırsa haklar sözleşmede yazılı hale gelir.",
    points: [
      "Kat karşılığı paylaşım modeli",
      "Marka ve standartları yazan teknik şartname",
      "Sözleşme öncesi soruların yazılı yanıtı",
    ],
  },
  {
    icon: HandCoins,
    title: "Tahliye ve Yapım",
    description:
      "Ruhsat ve tahliye adımları netleşince yapım başlar. Kira yardımı ve taşınma desteği, imzalanan sözleşmede nasıl yazıldıysa o şekilde yürütülür.",
    points: [
      "Sözleşmede yazan kira yardımı",
      "Taşınma sürecinde bilgilendirme",
      "Resmi başvurularda yönlendirme",
    ],
  },
  {
    icon: KeyRound,
    title: "Teslim ve İskan",
    description:
      "İnşaat ilerledikçe kat maliklerini bilgilendiririz. Teslim, yapı kullanma izin belgesi ve sözleşmedeki koşullar tamamlandığında yapılır.",
    points: [
      "İnşaat ilerlemesinin düzenli paylaşımı",
      "Yapı kullanma izin belgesiyle teslim hedefi",
      "Teslim sonrası iletişim için muhatap",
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
    title: "Zemin ve Taşıyıcı Sistem",
    description:
      "Her işe parselin zemin koşullarını görerek başlarız. Taşıyıcı sistemi güncel deprem yönetmeliğine uygun kurmayı esas alırız.",
  },
  {
    icon: Gem,
    title: "Şartnamede Yazılı Malzeme",
    description:
      "Kullanılacak beton, çelik ve ince yapı malzemeleri teklifte marka veya standart olarak yazılır. Sözlü vaat yerine yazılı liste esas alınır.",
  },
  {
    icon: Landmark,
    title: "Bahçelievler Odağı",
    description:
      "Çalışma alanımız Bahçelievler ve çevresindeki konut dönüşümüdür. İlk görüşmeyi Soğanlı’daki ofisten yürütürüz.",
  },
  {
    icon: BadgeCheck,
    title: "Açık Muhataplık",
    description:
      "Kat malikleri sorularını tek bir muhataba iletebilir. Paylaşım, takvim ve malzeme kararları toplantıda konuşulmadan kesinleşmez.",
  },
];

export interface ServiceItem {
  title: string;
  text: string;
  image: ImageKey;
}

export const SERVICES: ServiceItem[] = [
  {
    title: "Kat karşılığı inşaat",
    text: "Binanız için paylaşım oranı ve ön değerlendirme.",
    image: "siteRebar",
  },
  {
    title: "Kentsel dönüşüm",
    text: "Eski veya riskli bina için dönüşüm süreci.",
    image: "kentselDonusumSite",
  },
  {
    title: "Bina yenileme",
    text: "Mevcut yapı için yenileme seçenekleri.",
    image: "binaYenilemeSite",
  },
  {
    title: "Ön değerlendirme",
    text: "İmar durumu ve süreç için ilk görüşme.",
    image: "siteTeam",
  },
];

export interface ApproachItem {
  title: string;
  text: string;
}

export const APPROACH_ITEMS: ApproachItem[] = [
  {
    title: "Açık bir muhataplık",
    text: "BG Yapı İnşaat, Bahçelievler’de kentsel dönüşüm ve kat karşılığı inşaat yürütür. İlk görüşmeden itibaren süreci açık tutarız.",
  },
  {
    title: "Önce binayı ve malikleri dinlemek",
    text: "İlk adım satış değil, binanın durumunu ve kat maliklerinin beklentisini anlamaktır. Uygun olmayan bir iş için süreç başlatmayız.",
  },
  {
    title: "Kararlar yazılı olsun",
    text: "Paylaşım oranı, malzeme ve takvim konuşulmadan imza istenmez. Anlaşılan her madde sözleşmede ve teknik şartnamede yer alır.",
  },
];
