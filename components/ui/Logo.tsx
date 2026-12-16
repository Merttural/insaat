import { SITE } from "@/lib/site";

/** Çatı ve kat çizgilerinden oluşan mimari amblem + firma adı. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="h-10 w-10 shrink-0 text-gold-500"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
      >
        <path d="M4 35.5h32" />
        <path d="M7 35.5 20 5l13 30.5" />
        <path d="M20 5v30.5" />
        <path d="M14.2 18.5h11.6M11.2 25.5h17.6" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-bold tracking-[0.2em] text-white">
          {SITE.logoPrimary}
        </span>
        <span className="mt-1.5 text-[0.625rem] font-medium tracking-[0.34em] text-gold-400">
          {SITE.logoSecondary}
        </span>
      </span>
    </span>
  );
}
