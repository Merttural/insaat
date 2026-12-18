import type { Metadata, Viewport } from "next";
import { Rubik } from "next/font/google";

import { MotionProvider } from "@/components/ui/MotionProvider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SITE } from "@/lib/site";

import "./globals.css";

// Türkçe karakterler (ş, ğ, İ, ı...) için latin-ext alt kümesi gereklidir.
const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Kentsel Dönüşüm ve Kat Karşılığı İnşaat`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: SITE.name,
    title: `${SITE.name} | Kentsel Dönüşüm ve Kat Karşılığı İnşaat`,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#394042",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={rubik.variable}>
      <body>
        <MotionProvider>
          <ScrollProgress />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
