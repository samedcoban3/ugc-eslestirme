import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NICHE_PAGES } from "@/data/niche-pages";

export function NicheGrid() {
  return (
    <section id="sektorler" aria-label="Sektörler" className="scroll-mt-24 pb-24 sm:pb-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">
          Sektörünüze göre <em>bakın</em>
        </h2>
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NICHE_PAGES.map((page) => (
            <li key={page.slug}>
              <Link
                href={`/ugc/${page.slug}`}
                className="group flex min-h-[140px] flex-col justify-between rounded-2xl border border-line bg-paper p-6 transition-all hover:-translate-y-0.5 hover:border-ink"
              >
                <span className="font-display text-2xl leading-tight text-ink">
                  {page.niche}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors group-hover:text-ink">
                  UGC üreticiler
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
