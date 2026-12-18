"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { IMAGE_CHOICES } from "@/lib/images";
import { blankProject, type ProjectRecord } from "@/lib/projects";

const field =
  "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-900 outline-none focus:border-gold-500";

export function ProjectEditor({ initial }: { initial: ProjectRecord[] }) {
  const router = useRouter();
  const [projects, setProjects] = useState(initial);
  const [selected, setSelected] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const current = projects[selected];

  const update = (patch: Partial<ProjectRecord>) => {
    setProjects((list) => list.map((item, index) => (index === selected ? { ...item, ...patch } : item)));
    setMessage("");
  };

  const save = async () => {
    setPending(true);
    setError("");
    setMessage("");
    const response = await fetch("/api/admin/projects", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(projects),
    });
    const data = (await response.json().catch(() => null)) as { error?: string } | null;
    setPending(false);
    if (!response.ok) {
      setError(data?.error ?? "Kaydedilemedi.");
      return;
    }
    setMessage("Projeler siteye kaydedildi.");
    router.refresh();
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  const addProject = () => {
    const next = blankProject(`Yeni Proje ${projects.length + 1}`);
    let id = next.id;
    const taken = new Set(projects.map((item) => item.id));
    while (taken.has(id)) id = `${next.id}-${taken.size}`;
    setProjects((list) => [...list, { ...next, id }]);
    setSelected(projects.length);
  };

  const removeProject = () => {
    if (!current) return;
    if (!window.confirm(`${current.name} silinsin mi?`)) return;
    setProjects((list) => list.filter((_, index) => index !== selected));
    setSelected(0);
  };

  const move = (direction: -1 | 1) => {
    const target = selected + direction;
    if (target < 0 || target >= projects.length) return;
    setProjects((list) => {
      const copy = [...list];
      const [item] = copy.splice(selected, 1);
      copy.splice(target, 0, item);
      return copy;
    });
    setSelected(target);
  };

  return (
    <div className="min-h-svh bg-mist">
      <header className="bg-navy-900 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
          <div>
            <p className="text-xs tracking-[0.2em] text-gold-300 uppercase">BG Yapı</p>
            <h1 className="text-2xl font-light">Proje yönetimi</h1>
          </div>
          <div className="flex items-center gap-3">
            <a href="/#projeler" className="text-sm text-white/80 hover:text-white">
              Siteyi gör
            </a>
            <button type="button" onClick={logout} className="text-sm text-white/80 hover:text-white">
              Çıkış
            </button>
            <button type="button" onClick={save} disabled={pending} className="btn btn-gold !px-5 !py-2.5 text-sm">
              {pending ? "Kaydediliyor…" : "Kaydet"}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-3">
          <button type="button" onClick={addProject} className="btn btn-navy w-full">
            Yeni proje
          </button>
          <ul className="space-y-2">
            {projects.map((project, index) => (
              <li key={project.id}>
                <button
                  type="button"
                  onClick={() => setSelected(index)}
                  className={`w-full rounded-2xl px-4 py-3 text-left text-sm ${
                    index === selected ? "bg-navy-900 text-white" : "bg-white text-navy-900"
                  }`}
                >
                  <span className="block font-medium">{project.name}</span>
                  <span className="mt-1 block text-xs opacity-70">
                    {project.status === "completed" ? "Tamamlandı" : "Devam ediyor"}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {current ? (
          <form
            className="space-y-6 rounded-3xl bg-white p-6 shadow-sm"
            onSubmit={(event) => {
              event.preventDefault();
              void save();
            }}
          >
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => move(-1)} className="rounded-full border px-4 py-2 text-sm">
                Yukarı
              </button>
              <button type="button" onClick={() => move(1)} className="rounded-full border px-4 py-2 text-sm">
                Aşağı
              </button>
              <button type="button" onClick={removeProject} className="rounded-full border border-red-200 px-4 py-2 text-sm text-red-700">
                Sil
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium">
                Proje adı
                <input className={field} value={current.name} onChange={(e) => update({ name: e.target.value })} />
              </label>
              <label className="text-sm font-medium">
                Mahalle
                <input
                  className={field}
                  value={current.neighborhood}
                  onChange={(e) => update({ neighborhood: e.target.value })}
                />
              </label>
              <label className="text-sm font-medium">
                Konum
                <input className={field} value={current.location} onChange={(e) => update({ location: e.target.value })} />
              </label>
              <label className="text-sm font-medium">
                Durum
                <select
                  className={field}
                  value={current.status}
                  onChange={(e) =>
                    update({
                      status: e.target.value as ProjectRecord["status"],
                      progress: e.target.value === "completed" ? null : (current.progress ?? 10),
                    })
                  }
                >
                  <option value="ongoing">Devam ediyor</option>
                  <option value="completed">Tamamlandı</option>
                </select>
              </label>
              <label className="text-sm font-medium">
                Daire sayısı
                <input
                  className={field}
                  type="number"
                  min={1}
                  max={500}
                  value={current.units}
                  onChange={(e) => update({ units: Number(e.target.value) })}
                />
              </label>
              <label className="text-sm font-medium">
                Kat düzeni
                <input className={field} value={current.floors} onChange={(e) => update({ floors: e.target.value })} />
              </label>
              <label className="text-sm font-medium">
                Teslim yılı
                <input
                  className={field}
                  type="number"
                  value={current.deliveryYear}
                  onChange={(e) => update({ deliveryYear: Number(e.target.value) })}
                />
              </label>
              {current.status === "ongoing" && (
                <label className="text-sm font-medium">
                  İlerleme (%)
                  <input
                    className={field}
                    type="number"
                    min={0}
                    max={100}
                    value={current.progress ?? 0}
                    onChange={(e) => update({ progress: Number(e.target.value) })}
                  />
                </label>
              )}
            </div>

            <label className="block text-sm font-medium">
              Açıklama
              <textarea
                className={field}
                rows={4}
                value={current.summary}
                onChange={(e) => update({ summary: e.target.value })}
              />
            </label>

            <label className="block text-sm font-medium">
              Kapak görseli
              <select className={field} value={current.coverKey} onChange={(e) => update({ coverKey: e.target.value })}>
                {IMAGE_CHOICES.map((image) => (
                  <option key={image.key} value={image.key}>
                    {image.alt}
                  </option>
                ))}
              </select>
            </label>

            <fieldset>
              <legend className="text-sm font-medium">Galeri</legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {IMAGE_CHOICES.map((image) => {
                  const checked = current.galleryKeys.includes(image.key);
                  return (
                    <label key={image.key} className="flex items-center gap-2 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          const galleryKeys = checked
                            ? current.galleryKeys.filter((key) => key !== image.key)
                            : [...current.galleryKeys, image.key].slice(0, 6);
                          update({ galleryKeys });
                        }}
                      />
                      {image.alt}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <ListEditor
              title="Teknik özellikler"
              rows={current.specs}
              onChange={(specs) => update({ specs })}
              empty={{ label: "", value: "" }}
              fields={[
                { key: "label", placeholder: "Başlık" },
                { key: "value", placeholder: "Değer" },
              ]}
            />
            <ListEditor
              title="Daire tipleri"
              rows={current.floorPlans}
              onChange={(floorPlans) => update({ floorPlans })}
              empty={{ type: "", area: "", count: 1 }}
              fields={[
                { key: "type", placeholder: "2+1" },
                { key: "area", placeholder: "90 – 100 m²" },
                { key: "count", placeholder: "Adet", type: "number" },
              ]}
            />

            <label className="block text-sm font-medium">
              Özellikler (her satıra bir madde)
              <textarea
                className={field}
                rows={4}
                value={current.features.join("\n")}
                onChange={(e) =>
                  update({
                    features: e.target.value
                      .split("\n")
                      .map((line) => line.trim())
                      .filter(Boolean),
                  })
                }
              />
            </label>

            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}
            {message && <p className="text-sm text-gold-700">{message}</p>}
          </form>
        ) : (
          <p className="rounded-3xl bg-white p-8 text-slate-600">Henüz proje yok. Yeni proje ekleyin.</p>
        )}
      </div>
    </div>
  );
}

function ListEditor<T extends Record<string, string | number>>({
  title,
  rows,
  onChange,
  empty,
  fields,
}: {
  title: string;
  rows: T[];
  onChange: (rows: T[]) => void;
  empty: T;
  fields: { key: keyof T & string; placeholder: string; type?: string }[];
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">{title}</legend>
      <div className="mt-2 space-y-2">
        {rows.map((row, index) => (
          <div key={index} className="flex flex-wrap items-center gap-2">
            {fields.map((fieldDef) => (
              <input
                key={fieldDef.key}
                className="min-w-28 flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                type={fieldDef.type ?? "text"}
                placeholder={fieldDef.placeholder}
                value={row[fieldDef.key]}
                onChange={(event) => {
                  const value = fieldDef.type === "number" ? Number(event.target.value) : event.target.value;
                  onChange(rows.map((item, itemIndex) => (itemIndex === index ? { ...item, [fieldDef.key]: value } : item)));
                }}
              />
            ))}
            <button
              type="button"
              className="text-sm text-red-700"
              onClick={() => onChange(rows.filter((_, itemIndex) => itemIndex !== index))}
            >
              Kaldır
            </button>
          </div>
        ))}
      </div>
      <button type="button" className="mt-2 text-sm font-medium text-gold-700" onClick={() => onChange([...rows, empty])}>
        Satır ekle
      </button>
    </fieldset>
  );
}
