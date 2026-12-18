"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, MapPin, Navigation, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE, mapsUrl, whatsappUrl } from "@/lib/site";

interface FormValues {
  name: string;
  phone: string;
  district: string;
  units: string;
  message: string;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL: FormValues = {
  name: "",
  phone: "",
  district: "",
  units: "",
  message: "",
  consent: false,
};

/** Türkiye telefon numarası: 05xx xxx xx xx, +90 5xx ..., 0216 xxx xx xx vb. */
function isValidTurkishPhone(value: string): boolean {
  const digits = value.replace(/[\s()+-]/g, "");
  return /^(90|0)?[1-9]\d{9}$/.test(digits);
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 3) errors.name = "Lütfen adınızı ve soyadınızı yazın.";
  if (!isValidTurkishPhone(values.phone)) {
    errors.phone = "Geçerli bir telefon numarası girin (ör. 0532 000 00 00).";
  }
  if (values.district.trim().length < 3) {
    errors.district = "Binanızın bulunduğu ilçe ve mahalleyi yazın.";
  }
  const units = Number(values.units);
  if (!Number.isInteger(units) || units < 1 || units > 500) {
    errors.units = "Daire sayısını 1 ile 500 arasında girin.";
  }
  if (!values.consent) errors.consent = "Devam etmek için onay vermeniz gerekir.";
  return errors;
}

const fieldClass =
  "mt-2 block w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-base text-navy-900 placeholder:text-slate-400 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 focus:outline-none aria-[invalid=true]:border-red-500";

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstInvalid = (Object.keys(found) as (keyof FormValues)[])[0];
      document.getElementById(`alan-${firstInvalid}`)?.focus();
      return;
    }

    // Formun sunucu tarafı henüz yok: bilgiler hazır bir WhatsApp mesajına dönüştürülür.
    const lines = [
      "Merhaba, ücretsiz ön değerlendirme talep ediyorum.",
      `Ad Soyad: ${values.name.trim()}`,
      `Telefon: ${values.phone.trim()}`,
      `Bina konumu: ${values.district.trim()}`,
      `Mevcut daire sayısı: ${values.units}`,
      values.message.trim() ? `Mesaj: ${values.message.trim()}` : "",
    ].filter(Boolean);
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section id="iletisim" className="bg-mist py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="İletişim"
          title="Ücretsiz Ön Değerlendirme Talep Edin"
          description="Binanızın bilgilerini paylaşın; uzman ekibimiz 1 iş günü içinde sizi arayarak imar haklarınız ve olası paylaşım modelleri hakkında bilgi versin."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <Reveal from="left" className="space-y-6 lg:col-span-2">
            <address className="space-y-5 rounded-xl bg-navy-900 p-8 text-slate-200 not-italic">
              <h3 className="text-xl font-semibold text-white">{SITE.name}</h3>
              <p className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                <span>
                  {SITE.address.line1}
                  <br />
                  {SITE.address.line2}
                </span>
              </p>
              <p className="flex items-center gap-4">
                <Phone className="h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                <a href={SITE.phoneHref} className="hover:text-gold-300">
                  {SITE.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-4">
                <Clock className="h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                <span>Hafta içi 09:00 – 18:30</span>
              </p>
            </address>

            {/* Adres araması: gömülü harita yerine Google Haritalar bağlantısı. */}
            <a
              href={mapsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-56 items-center justify-center overflow-hidden rounded-xl border border-slate-300 bg-slate-200 text-navy-900"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-60 [background-image:linear-gradient(#cbd5e1_1px,transparent_1px),linear-gradient(90deg,#cbd5e1_1px,transparent_1px)] [background-size:32px_32px]"
              />
              <span className="relative flex flex-col items-center gap-3 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-gold-400 shadow-lg transition group-hover:scale-110">
                  <Navigation className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="font-semibold">Google Haritalar&apos;da Aç</span>
                <span className="text-sm text-slate-600">{SITE.address.line2}</span>
              </span>
            </a>
          </Reveal>

          <Reveal from="right" delay={0.12} className="lg:col-span-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
              {submitted ? (
                <motion.div
                  role="status"
                  className="py-10 text-center"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <motion.span
                    className="inline-flex"
                    initial={{ scale: 0.4, rotate: -12 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  >
                    <CheckCircle2
                      className="mx-auto h-14 w-14 text-gold-600"
                      aria-hidden="true"
                    />
                  </motion.span>
                  <h3 className="mt-5 text-2xl font-semibold text-navy-900">
                    Talebiniz hazırlandı
                  </h3>
                  <p className="mx-auto mt-3 max-w-md leading-relaxed text-slate-600">
                    Bilgileriniz WhatsApp mesajı olarak yeni sekmede açıldı. Mesajı
                    göndermeniz yeterli; ekibimiz en geç 1 iş günü içinde dönüş yapacaktır.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setValues(INITIAL);
                      setSubmitted(false);
                    }}
                    className="btn btn-navy mt-7"
                  >
                    Yeni Talep Oluştur
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                  <h3 className="text-xl font-semibold text-navy-900 sm:col-span-2">
                    Kat Maliki Ön Değerlendirme Formu
                  </h3>

                  <div>
                    <label htmlFor="alan-name" className="text-sm font-medium text-navy-900">
                      Ad Soyad
                    </label>
                    <input
                      id="alan-name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => update("name", e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "hata-name" : undefined}
                      className={fieldClass}
                      placeholder="Adınız Soyadınız"
                    />
                    {errors.name && <FieldError id="hata-name" message={errors.name} />}
                  </div>

                  <div>
                    <label htmlFor="alan-phone" className="text-sm font-medium text-navy-900">
                      Telefon
                    </label>
                    <input
                      id="alan-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "hata-phone" : undefined}
                      className={fieldClass}
                      placeholder="05xx xxx xx xx"
                    />
                    {errors.phone && <FieldError id="hata-phone" message={errors.phone} />}
                  </div>

                  <div>
                    <label
                      htmlFor="alan-district"
                      className="text-sm font-medium text-navy-900"
                    >
                      Bina İlçe / Mahalle
                    </label>
                    <input
                      id="alan-district"
                      type="text"
                      value={values.district}
                      onChange={(e) => update("district", e.target.value)}
                      aria-invalid={Boolean(errors.district)}
                      aria-describedby={errors.district ? "hata-district" : undefined}
                      className={fieldClass}
                      placeholder="Örn. Bahçelievler / Soğanlı"
                    />
                    {errors.district && (
                      <FieldError id="hata-district" message={errors.district} />
                    )}
                  </div>

                  <div>
                    <label htmlFor="alan-units" className="text-sm font-medium text-navy-900">
                      Mevcut Daire Sayısı
                    </label>
                    <input
                      id="alan-units"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={500}
                      value={values.units}
                      onChange={(e) => update("units", e.target.value)}
                      aria-invalid={Boolean(errors.units)}
                      aria-describedby={errors.units ? "hata-units" : undefined}
                      className={fieldClass}
                      placeholder="Örn. 12"
                    />
                    {errors.units && <FieldError id="hata-units" message={errors.units} />}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="alan-message" className="text-sm font-medium text-navy-900">
                      Mesajınız <span className="font-normal text-slate-500">(isteğe bağlı)</span>
                    </label>
                    <textarea
                      id="alan-message"
                      rows={4}
                      maxLength={1000}
                      value={values.message}
                      onChange={(e) => update("message", e.target.value)}
                      className={fieldClass}
                      placeholder="Binanızın yaşı, riskli yapı durumu veya sormak istedikleriniz..."
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate-600">
                      <input
                        id="alan-consent"
                        type="checkbox"
                        checked={values.consent}
                        onChange={(e) => update("consent", e.target.checked)}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? "hata-consent" : undefined}
                        className="mt-1 h-4 w-4 shrink-0 accent-gold-600"
                      />
                      Paylaştığım bilgilerin, ön değerlendirme amacıyla benimle iletişime
                      geçilmesi için kullanılmasına onay veriyorum.
                    </label>
                    {errors.consent && <FieldError id="hata-consent" message={errors.consent} />}
                  </div>

                  <div className="sm:col-span-2">
                    <button type="submit" className="btn btn-gold w-full sm:w-auto">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Ücretsiz Değerlendirme İste
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm text-red-600">
      {message}
    </p>
  );
}
