import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Ajans Adı — UGC Reklam Videosu Stüdyosu",
  description:
    "TikTok, Instagram Reels ve Meta reklamları için yerli üreticilerle çekilen UGC videoları. Her videoda 3 kanca, 48–72 saatte teslim.",
  other: {
    "page-type": "service",
    "site-kind": "other",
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
      </body>
    </html>
  );
}
