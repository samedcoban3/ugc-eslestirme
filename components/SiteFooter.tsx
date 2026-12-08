import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/faqs";
import { BRAND_NAME } from "@/lib/config";

export function FaqSection() {
  return (
    <section id="sss" aria-label="Sık sorulanlar" className="scroll-mt-24 pb-24 sm:pb-32">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl lg:col-span-4">
          Sık <em>sorulanlar</em>
        </h2>
        <div className="divide-y divide-line border-y border-line lg:col-span-8">
          {FAQS.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
                <span className="font-display text-xl text-ink sm:text-2xl">{f.q}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <p className="max-w-2xl pb-6 text-base leading-relaxed text-muted">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ reserveBar = false }: { reserveBar?: boolean }) {
  return (
    <footer className={`border-t border-line pt-10 ${reserveBar ? "pb-52 sm:pb-36" : "pb-12"}`}>
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 px-5 text-sm text-muted sm:flex-row sm:items-center sm:px-8">
        <span className="font-display text-xl text-ink">{BRAND_NAME}</span>
        <nav aria-label="Alt menü" className="flex flex-wrap items-center gap-x-6">
          <a href="#nasil" className="inline-flex min-h-[44px] items-center hover:text-ink">
            Nasıl çalışır
          </a>
          <a href="#sektorler" className="inline-flex min-h-[44px] items-center hover:text-ink">
            Sektörler
          </a>
          <a href="#sss" className="inline-flex min-h-[44px] items-center hover:text-ink">
            SSS
          </a>
          <Link href="/kvkk" className="inline-flex min-h-[44px] items-center hover:text-ink">
            KVKK
          </Link>
        </nav>
      </div>
      <p className="mx-auto mt-6 max-w-5xl px-5 text-xs text-muted sm:px-8">
        Fotoğraflar: Shixart1985, Wikimedia Commons,{" "}
        <a
          href="https://creativecommons.org/licenses/by/2.0"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-ink"
        >
          CC BY 2.0
        </a>
        . Örnek videolar: Mixkit.
      </p>
    </footer>
  );
}
