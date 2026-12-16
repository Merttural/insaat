import { IMAGES, type SiteImage } from "@/lib/images";

export type ProjectStatus = "ongoing" | "completed";

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface FloorPlan {
  type: string;
  /** Brüt alan aralığı. */
  area: string;
  count: number;
}

export interface Project {
  id: string;
  name: string;
  /** Kartta gösterilen konum, ör. "Kadıköy / İstanbul". */
  location: string;
  neighborhood: string;
  status: ProjectStatus;
  units: number;
  floors: string;
  deliveryYear: number;
  /** Yalnızca devam eden projelerde: inşaat ilerleme yüzdesi. */
  progress?: number;
  summary: string;
  cover: SiteImage;
  gallery: SiteImage[];
  specs: ProjectSpec[];
  floorPlans: FloorPlan[];
  features: string[];
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  ongoing: "Devam Ediyor",
  completed: "Tamamlandı",
};

/** Tamamlanan projeler önce listelenir. */
export const PROJECTS: Project[] = [
  {
    id: "moda-konaklari",
    name: "Aras Moda Konakları",
    location: "Kadıköy / İstanbul",
    neighborhood: "Moda",
    status: "completed",
    units: 24,
    floors: "2 bodrum + zemin + 7 kat",
    deliveryYear: 2024,
    summary:
      "1974 yapımı iki bitişik apartmanın kat maliklerinin tamamıyla anlaşılarak dönüştürüldüğü, denize yürüme mesafesindeki butik proje. Tüm daireler iskanı alınmış olarak, sözleşme tarihinden iki ay önce teslim edildi.",
    cover: IMAGES.facadeBalconies,
    gallery: [IMAGES.facadeBalconies, IMAGES.livingLuxury, IMAGES.kitchen],
    specs: [
      { label: "Beton sınıfı", value: "C40 hazır beton" },
      { label: "Temel sistemi", value: "Radye temel, bohçalama su yalıtımı" },
      { label: "Taşıyıcı sistem", value: "Betonarme perde – çerçeve" },
      { label: "Deprem yönetmeliği", value: "TBDY 2018'e tam uyum" },
      { label: "Akıllı ev", value: "KNX altyapılı aydınlatma, iklimlendirme ve güvenlik" },
      { label: "Yalıtım", value: "Taşyünü mantolama, Low-E ısıcam" },
      { label: "Otopark", value: "2 bodrum katta 30 araçlık kapalı otopark" },
    ],
    floorPlans: [
      { type: "2+1", area: "95 – 105 m²", count: 8 },
      { type: "3+1", area: "135 – 150 m²", count: 12 },
      { type: "4+1 Dubleks", area: "210 – 225 m²", count: 4 },
    ],
    features: [
      "Deprem jeneratörü",
      "Elektrikli araç şarj altyapısı",
      "Yerden ısıtma",
      "7/24 kamera güvenliği",
    ],
  },
  {
    id: "suadiye-rezidans",
    name: "Aras Suadiye Rezidans",
    location: "Kadıköy / İstanbul",
    neighborhood: "Suadiye",
    status: "completed",
    units: 32,
    floors: "3 bodrum + zemin + 12 kat",
    deliveryYear: 2023,
    summary:
      "Bağdat Caddesi'ne paralel konumda, 28 kat malikiyle yürütülen dönüşüm projesi. Lobi, fitness salonu ve teras bahçesiyle rezidans konforunu aile yaşamına taşıyor.",
    cover: IMAGES.facadeDark,
    gallery: [IMAGES.facadeDark, IMAGES.livingWood, IMAGES.livingModern],
    specs: [
      { label: "Beton sınıfı", value: "C40 hazır beton" },
      { label: "Temel sistemi", value: "Radye temel, fore kazıklı iksa" },
      { label: "Taşıyıcı sistem", value: "Betonarme perde duvarlı sistem" },
      { label: "Deprem yönetmeliği", value: "TBDY 2018'e tam uyum" },
      { label: "Akıllı ev", value: "Merkezi akıllı ev otomasyonu, görüntülü diafon" },
      { label: "Yalıtım", value: "Dış cephe mantolama, katlar arası ses yalıtımı" },
      { label: "Otopark", value: "3 bodrum katta 44 araçlık kapalı otopark" },
    ],
    floorPlans: [
      { type: "1+1", area: "62 – 70 m²", count: 6 },
      { type: "2+1", area: "98 – 110 m²", count: 12 },
      { type: "3+1", area: "140 – 158 m²", count: 12 },
      { type: "4+1", area: "195 – 205 m²", count: 2 },
    ],
    features: [
      "Resepsiyonlu lobi",
      "Fitness salonu",
      "Teras bahçesi",
      "VRF iklimlendirme",
    ],
  },
  {
    id: "kosuyolu-evleri",
    name: "Aras Koşuyolu Evleri",
    location: "Kadıköy / İstanbul",
    neighborhood: "Koşuyolu",
    status: "completed",
    units: 18,
    floors: "1 bodrum + zemin + 4 kat",
    deliveryYear: 2021,
    summary:
      "Koşuyolu'nun az katlı dokusuna uygun, geniş bahçeli ve doğal cephe malzemeli butik konut. 14 kat malikinin tamamı aynı binada yeni dairesine kavuştu.",
    cover: IMAGES.lowRise,
    gallery: [IMAGES.lowRise, IMAGES.livingPlants, IMAGES.livingBright],
    specs: [
      { label: "Beton sınıfı", value: "C35 hazır beton" },
      { label: "Temel sistemi", value: "Radye temel" },
      { label: "Taşıyıcı sistem", value: "Betonarme perde – çerçeve" },
      { label: "Deprem yönetmeliği", value: "TBDY 2018'e tam uyum" },
      { label: "Akıllı ev", value: "Akıllı termostat ve uzaktan erişimli güvenlik" },
      { label: "Yalıtım", value: "Taşyünü mantolama, üçlü cam doğrama" },
      { label: "Otopark", value: "Bodrum katta 20 araçlık kapalı otopark" },
    ],
    floorPlans: [
      { type: "2+1", area: "90 – 100 m²", count: 6 },
      { type: "3+1", area: "128 – 142 m²", count: 10 },
      { type: "4+1 Dubleks", area: "190 – 200 m²", count: 2 },
    ],
    features: [
      "Peyzajlı ortak bahçe",
      "Doğal ahşap cephe detayları",
      "Yağmur suyu geri kazanımı",
      "Bisiklet parkı",
    ],
  },
  {
    id: "goztepe-park",
    name: "Aras Göztepe Park",
    location: "Kadıköy / İstanbul",
    neighborhood: "Göztepe",
    status: "ongoing",
    units: 40,
    floors: "2 bodrum + zemin + 10 kat",
    deliveryYear: 2027,
    progress: 70,
    summary:
      "Göztepe Parkı'na komşu parselde iki bloklu, peyzaj ağırlıklı dönüşüm projesi. Kaba inşaat tamamlandı, cephe ve ince işler sürüyor. Kat malikleri ilerlemeyi şantiye kamerasından izliyor.",
    cover: IMAGES.gardenPool,
    gallery: [IMAGES.gardenPool, IMAGES.siteCranes, IMAGES.livingOpen],
    specs: [
      { label: "Beton sınıfı", value: "C40 hazır beton" },
      { label: "Temel sistemi", value: "Radye temel, bohçalama su yalıtımı" },
      { label: "Taşıyıcı sistem", value: "Betonarme perde duvarlı sistem" },
      { label: "Deprem yönetmeliği", value: "TBDY 2018'e tam uyum" },
      { label: "Akıllı ev", value: "KNX altyapılı akıllı ev sistemi" },
      { label: "Yalıtım", value: "Taşyünü mantolama, Low-E ısıcam" },
      { label: "Otopark", value: "2 bodrum katta 52 araçlık kapalı otopark" },
    ],
    floorPlans: [
      { type: "2+1", area: "100 – 112 m²", count: 14 },
      { type: "3+1", area: "142 – 160 m²", count: 20 },
      { type: "4+1", area: "198 – 215 m²", count: 6 },
    ],
    features: [
      "Süs havuzlu iç bahçe",
      "Çocuk oyun alanı",
      "Elektrikli araç şarj istasyonları",
      "7/24 şantiye kamerası erişimi",
    ],
  },
  {
    id: "atasehir-teras",
    name: "Aras Ataşehir Teras",
    location: "Ataşehir / İstanbul",
    neighborhood: "İçerenköy",
    status: "ongoing",
    units: 56,
    floors: "3 bodrum + zemin + 14 kat",
    deliveryYear: 2028,
    progress: 35,
    summary:
      "36 kat malikli Yeşilyurt Sitesi'nin yerinde yükselen, geniş teraslı konut projesi. Temel ve bodrum katlar tamamlandı; kaba inşaat programın önünde ilerliyor.",
    cover: IMAGES.whiteTower,
    gallery: [IMAGES.whiteTower, IMAGES.siteRebar, IMAGES.livingModern],
    specs: [
      { label: "Beton sınıfı", value: "C40 hazır beton" },
      { label: "Temel sistemi", value: "Radye temel, fore kazıklı iksa" },
      { label: "Taşıyıcı sistem", value: "Betonarme perde duvarlı sistem" },
      { label: "Deprem yönetmeliği", value: "TBDY 2018'e tam uyum" },
      { label: "Akıllı ev", value: "Merkezi akıllı ev otomasyonu" },
      { label: "Yalıtım", value: "Dış cephe mantolama, katlar arası ses yalıtımı" },
      { label: "Otopark", value: "3 bodrum katta 76 araçlık kapalı otopark" },
    ],
    floorPlans: [
      { type: "1+1", area: "60 – 68 m²", count: 12 },
      { type: "2+1", area: "96 – 108 m²", count: 20 },
      { type: "3+1", area: "138 – 155 m²", count: 20 },
      { type: "4+1", area: "190 – 204 m²", count: 4 },
    ],
    features: [
      "Her dairede teras",
      "Kapalı yüzme havuzu",
      "Fitness ve sauna",
      "7/24 şantiye kamerası erişimi",
    ],
  },
  {
    id: "erenkoy-life",
    name: "Aras Erenköy Life",
    location: "Kadıköy / İstanbul",
    neighborhood: "Erenköy",
    status: "ongoing",
    units: 28,
    floors: "2 bodrum + zemin + 8 kat",
    deliveryYear: 2028,
    progress: 15,
    summary:
      "Erenköy'de 22 kat malikiyle imzalanan sözleşmenin ardından ruhsatı alınan proje. Hafriyat ve iksa işleri tamamlandı, radye temel imalatı sürüyor.",
    cover: IMAGES.whiteCubic,
    gallery: [IMAGES.whiteCubic, IMAGES.siteTeam, IMAGES.livingBright],
    specs: [
      { label: "Beton sınıfı", value: "C35 hazır beton" },
      { label: "Temel sistemi", value: "Radye temel, bohçalama su yalıtımı" },
      { label: "Taşıyıcı sistem", value: "Betonarme perde – çerçeve" },
      { label: "Deprem yönetmeliği", value: "TBDY 2018'e tam uyum" },
      { label: "Akıllı ev", value: "KNX altyapılı akıllı ev sistemi" },
      { label: "Yalıtım", value: "Taşyünü mantolama, Low-E ısıcam" },
      { label: "Otopark", value: "2 bodrum katta 34 araçlık kapalı otopark" },
    ],
    floorPlans: [
      { type: "2+1", area: "94 – 104 m²", count: 10 },
      { type: "3+1", area: "132 – 148 m²", count: 14 },
      { type: "3+1 Bahçe Dubleksi", area: "175 – 185 m²", count: 4 },
    ],
    features: [
      "Bahçe kullanımlı zemin daireler",
      "Deprem jeneratörü",
      "Yerden ısıtma",
      "7/24 şantiye kamerası erişimi",
    ],
  },
];
