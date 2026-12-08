"use client";

import Link from "next/link";
import type { BriefState } from "@/data/creators";
import { NICHE_PAGES } from "@/data/niche-pages";
import { BriefBar } from "@/components/BriefBar";

interface HeroProps {
  brief: BriefState;
  onChange: (next: BriefState) => void;
  onSubmit: () => void;
  submitting: boolean;
}

const delay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as React.CSSProperties;

export function Hero({ brief, onChange, onSubmit, submitting }: HeroProps) {
  return (
    <section
      id="eslesme"
      aria-label="Brief başlat"
      className="flex min-h-[100svh] items-center pt-28 pb-16"
    >
      <div className="mx-auto w-full max-w-5xl px-5 text-center sm:px-8">
        <h1
          className="enter mx-auto max-w-3xl text-balance font-display text-5xl leading-[1.05] tracking-[-0.03em] text-ink sm:text-6xl lg:text-7xl"
          style={delay(0)}
        >
          Markanıza uygun <em>UGC üreticiyi</em> bulalım.
        </h1>
        <p
          className="enter mx-auto mt-5 max-w-xl text-lg text-muted"
          style={delay(80)}
        >
          Brief&apos;inizi bırakın, 48 saat içinde dönelim.
        </p>

        <div className="enter mt-10" style={delay(160)}>
          <BriefBar
            brief={brief}
            onChange={onChange}
            onSubmit={onSubmit}
            submitting={submitting}
          />
        </div>

        <nav
          aria-label="Sektörlere göre UGC üreticiler"
          className="enter mt-8 flex flex-wrap justify-center gap-2"
          style={delay(240)}
        >
          {NICHE_PAGES.map((p) => (
            <Link
              key={p.slug}
              href={`/ugc/${p.slug}`}
              className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-paper px-4 text-sm text-ink transition-colors hover:border-ink"
            >
              {p.niche}
            </Link>
          ))}
        </nav>

        <p className="enter mt-6 text-sm text-muted" style={delay(320)}>
          Ücretsiz · Kart gerekmez
        </p>
      </div>
    </section>
  );
}
