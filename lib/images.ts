export interface SiteImage {
  src: string;
  alt: string;
}

/** Unsplash fotoğraf kimliğinden kaynak adresi üretir; boyutlandırmayı next/image yapar. */
function unsplash(photoId: string, alt: string, width = 1600): SiteImage {
  return {
    src: `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=80`,
    alt,
  };
}

function local(src: string, alt: string): SiteImage {
  return { src, alt };
}

export const IMAGES = {
  hero: unsplash(
    "1515263487990-61b07816b324",
    "Koyu cepheli, geniş pencereli modern konut binası",
    2400,
  ),

  // Dış cepheler
  facadeBalconies: unsplash(
    "1460317442991-0ec209397118",
    "Geniş balkonlu modern apartman cephesi",
  ),
  facadeDark: unsplash(
    "1545324418-cc1a3fa10c00",
    "Antrasit cepheli çok katlı rezidans",
  ),
  lowRise: unsplash(
    "1574362848149-11496d93a7c7",
    "Ahşap cephe detaylı, bahçeli az katlı konut bloğu",
  ),
  gardenPool: unsplash(
    "1580041065738-e72023775cdc",
    "Peyzajlı bahçesi ve havuzu olan konut projesi",
  ),
  whiteTower: unsplash(
    "1551038247-3d9af20df552",
    "Beyaz cepheli yüksek katlı modern konut binası",
  ),
  whiteCubic: unsplash(
    "1479839672679-a46483c0e7c8",
    "Beyaz, kübik formlu çağdaş apartman",
  ),

  // İç mekanlar
  livingBright: unsplash(
    "1493809842364-78817add7ffb",
    "Aydınlık, ahşap zeminli salon",
  ),
  livingPlants: unsplash(
    "1502672260266-1c1ef2d93688",
    "Bitkilerle döşenmiş ferah oturma odası",
  ),
  livingOpen: unsplash(
    "1522708323590-d24dbb6b0267",
    "Açık planlı salon ve yemek alanı",
  ),
  livingLuxury: unsplash(
    "1560448204-e02f11c3d0e2",
    "Geniş pencereli, açık planlı lüks salon",
  ),
  livingModern: unsplash(
    "1600210492486-724fe5c67fb0",
    "Modern mobilyalı, gün ışığı alan salon",
  ),
  livingWood: unsplash(
    "1600607687939-ce8a6c25118c",
    "Ahşap duvar panelli modern salon ve mutfak",
  ),
  kitchen: unsplash(
    "1484154218962-a197022b5858",
    "Beyaz dolaplı, adalı modern mutfak",
  ),

  // Şantiye ve mühendislik
  siteAerial: unsplash(
    "1504307651254-35680f356dfd",
    "Şantiyede donatı ve kalıp işleri üzerinde çalışan ekip",
  ),
  siteRebar: unsplash(
    "1531834685032-c34bf0d84c77",
    "Kolon donatısı bağlayan şantiye ekibi",
  ),
  siteTeam: unsplash(
    "1541888946425-d81bb19240f5",
    "Temel sahasını inceleyen mühendis ekibi",
  ),
  siteCranes: unsplash(
    "1565008447742-97f6f38c985c",
    "Kule vinçlerle yükselen konut blokları",
  ),

  // Hizmetler: gerçek inşaat örnekleri. Firmanın kendi şantiyeleri değildir.
  kentselDonusumSite: local(
    "/images/hizmetler/gungoren-santiye.jpg",
    "Apartmanların arasında süren konut inşaatı şantiyesi",
  ),
  binaYenilemeSite: local(
    "/images/hizmetler/bina-yenileme.jpg",
    "Zemin katında iskele kurulu konut binası",
  ),
  santiyeBanner: local(
    "/images/hizmetler/santiye.jpg",
    "Vinçler ve betonarme yapılarla süren konut inşaatı şantiyesi",
  ),
} as const;

export type ImageKey = keyof typeof IMAGES;

export const IMAGE_CHOICES: { key: ImageKey; alt: string; src: string }[] = (
  Object.keys(IMAGES) as ImageKey[]
).map((key) => ({ key, alt: IMAGES[key].alt, src: IMAGES[key].src }));
