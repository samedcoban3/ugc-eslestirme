import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { BRAND_NAME, SITE_URL } from "@/lib/config";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const DESCRIPTION =
  "Markanıza uygun UGC üreticiyi bulun: niş, platform ve bütçenize göre puanlanmış yerli üreticiler. TikTok, Reels ve Meta reklamları için UGC video.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} — Markanıza uygun UGC üreticiyi bulun`,
    template: `%s | ${BRAND_NAME}`,
  },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} — Markanıza uygun UGC üreticiyi bulun`,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} — Markanıza uygun UGC üreticiyi bulun`,
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      data-type="service"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bone text-ink font-sans selection:bg-accent selection:text-bone">
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-ink focus:text-bone focus:text-sm focus:font-semibold focus:outline-none focus:ring-2 focus:ring-accent"
        >
          İçeriğe geç
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
