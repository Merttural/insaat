import { IMAGES, type ImageKey, type SiteImage } from "@/lib/images";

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
  /** Kartta gösterilen konum, ör. "Bahçelievler / İstanbul". */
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

/** Panelin kaydettiği, görsel anahtarı taşıyan kayıt. */
export interface ProjectRecord {
  id: string;
  name: string;
  location: string;
  neighborhood: string;
  status: ProjectStatus;
  units: number;
  floors: string;
  deliveryYear: number;
  progress: number | null;
  summary: string;
  coverKey: string;
  galleryKeys: string[];
  specs: ProjectSpec[];
  floorPlans: FloorPlan[];
  features: string[];
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  ongoing: "Devam Ediyor",
  completed: "Tamamlandı",
};

const IMAGE_KEYS = new Set<string>(Object.keys(IMAGES));

export function isImageKey(value: string): value is ImageKey {
  return IMAGE_KEYS.has(value);
}

export function imageByKey(key: string): SiteImage {
  if (isImageKey(key)) return IMAGES[key];
  return IMAGES.facadeBalconies;
}

export function toProject(record: ProjectRecord): Project {
  const galleryKeys = record.galleryKeys.filter(isImageKey);
  const gallery = (galleryKeys.length > 0 ? galleryKeys : [record.coverKey]).map(imageByKey);
  return {
    id: record.id,
    name: record.name,
    location: record.location,
    neighborhood: record.neighborhood,
    status: record.status,
    units: record.units,
    floors: record.floors,
    deliveryYear: record.deliveryYear,
    progress: record.status === "ongoing" && record.progress != null ? record.progress : undefined,
    summary: record.summary,
    cover: imageByKey(record.coverKey),
    gallery,
    specs: record.specs,
    floorPlans: record.floorPlans,
    features: record.features,
  };
}

function clip(value: unknown, max: number): string {
  return String(value ?? "").trim().slice(0, max);
}

function slug(value: string): string {
  return value
    .toLocaleLowerCase("tr")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

export function blankProject(name = "Yeni Proje"): ProjectRecord {
  const id = slug(name) || "yeni-proje";
  return {
    id,
    name,
    location: "Bahçelievler / İstanbul",
    neighborhood: "Soğanlı",
    status: "ongoing",
    units: 12,
    floors: "Zemin + 5 kat",
    deliveryYear: new Date().getFullYear() + 2,
    progress: 10,
    summary: "",
    coverKey: "facadeBalconies",
    galleryKeys: ["facadeBalconies"],
    specs: [{ label: "Beton sınıfı", value: "C35 hazır beton" }],
    floorPlans: [{ type: "2+1", area: "90 – 100 m²", count: 4 }],
    features: [],
  };
}

export function parseProjectRecords(
  input: unknown,
): { ok: true; projects: ProjectRecord[] } | { ok: false; error: string } {
  if (!Array.isArray(input)) return { ok: false, error: "Proje listesi geçersiz." };
  if (input.length > 24) return { ok: false, error: "En fazla 24 proje kaydedilebilir." };

  const ids = new Set<string>();
  const projects: ProjectRecord[] = [];

  for (const item of input) {
    if (!item || typeof item !== "object") return { ok: false, error: "Proje kaydı geçersiz." };
    const row = item as Record<string, unknown>;
    const id = slug(clip(row.id, 60));
    if (!id) return { ok: false, error: "Proje kimliği boş olamaz." };
    if (ids.has(id)) return { ok: false, error: "Aynı kimliğe sahip iki proje var." };
    ids.add(id);

    const name = clip(row.name, 80);
    if (name.length < 2) return { ok: false, error: "Proje adı en az 2 karakter olmalı." };

    const status = row.status === "completed" ? "completed" : row.status === "ongoing" ? "ongoing" : null;
    if (!status) return { ok: false, error: `${name}: durum seçilmeli.` };

    const units = Number(row.units);
    if (!Number.isInteger(units) || units < 1 || units > 500) {
      return { ok: false, error: `${name}: daire sayısı 1 ile 500 arasında olmalı.` };
    }

    const deliveryYear = Number(row.deliveryYear);
    if (!Number.isInteger(deliveryYear) || deliveryYear < 1990 || deliveryYear > 2100) {
      return { ok: false, error: `${name}: teslim yılı geçersiz.` };
    }

    let progress: number | null = null;
    if (status === "ongoing" && row.progress != null && row.progress !== "") {
      const value = Number(row.progress);
      if (!Number.isInteger(value) || value < 0 || value > 100) {
        return { ok: false, error: `${name}: ilerleme 0 ile 100 arasında olmalı.` };
      }
      progress = value;
    }

    const coverKey = clip(row.coverKey, 40);
    if (!isImageKey(coverKey)) return { ok: false, error: `${name}: kapak görseli seçilmeli.` };

    const gallerySource = Array.isArray(row.galleryKeys) ? row.galleryKeys : [];
    const galleryKeys = gallerySource.map((key) => clip(key, 40)).filter(isImageKey).slice(0, 6);
    if (!galleryKeys.includes(coverKey)) galleryKeys.unshift(coverKey);

    const specs = (Array.isArray(row.specs) ? row.specs : [])
      .slice(0, 12)
      .map((spec) => {
        const entry = spec as Record<string, unknown>;
        return { label: clip(entry?.label, 40), value: clip(entry?.value, 80) };
      })
      .filter((spec) => spec.label && spec.value);

    const floorPlans = (Array.isArray(row.floorPlans) ? row.floorPlans : [])
      .slice(0, 8)
      .map((plan) => {
        const entry = plan as Record<string, unknown>;
        return {
          type: clip(entry?.type, 30),
          area: clip(entry?.area, 30),
          count: Number(entry?.count),
        };
      })
      .filter(
        (plan) =>
          plan.type && plan.area && Number.isInteger(plan.count) && plan.count > 0 && plan.count <= 200,
      );

    const features = (Array.isArray(row.features) ? row.features : [])
      .map((feature) => clip(feature, 80))
      .filter(Boolean)
      .slice(0, 12);

    const summary = clip(row.summary, 600);
    if (summary.length < 10) return { ok: false, error: `${name}: kısa bir açıklama yazın.` };

    projects.push({
      id,
      name,
      location: clip(row.location, 80) || "Bahçelievler / İstanbul",
      neighborhood: clip(row.neighborhood, 40) || "Soğanlı",
      status,
      units,
      floors: clip(row.floors, 60) || "—",
      deliveryYear,
      progress,
      summary,
      coverKey,
      galleryKeys,
      specs,
      floorPlans,
      features,
    });
  }

  return { ok: true, projects };
}
