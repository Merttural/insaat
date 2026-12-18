import { SITE } from "@/lib/site";

/** Koyu zeminde açık, açık zeminde koyu wordmark. */
export function Logo({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const primary = tone === "light" ? "text-white" : "text-navy-900";
  const secondary = tone === "light" ? "text-white/70" : "text-navy-700";

  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className={`font-display text-[1.65rem] font-medium tracking-tight ${primary}`}>
        <span className="font-semibold">{SITE.logoMark}</span>
        <span className="font-light"> {SITE.logoPrimary}</span>
      </span>
      <span className={`mt-1.5 text-[0.62rem] font-medium tracking-[0.42em] ${secondary}`}>
        {SITE.logoSecondary}
      </span>
    </span>
  );
}
