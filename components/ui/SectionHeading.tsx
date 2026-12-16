import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "center",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const isCentered = align === "center";

  return (
    <Reveal className={isCentered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p
        className={`flex items-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase ${
          isCentered ? "justify-center" : ""
        } ${isDark ? "text-gold-400" : "text-gold-700"}`}
      >
        <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
        {eyebrow}
        {isCentered && <span aria-hidden="true" className="h-px w-8 bg-gold-500" />}
      </p>
      <h2
        className={`mt-4 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${
          isDark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-relaxed text-pretty sm:text-lg ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
