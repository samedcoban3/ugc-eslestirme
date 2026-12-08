"use client";

import { ArrowRight } from "lucide-react";

export function CreatorBand({ onApply }: { onApply: () => void }) {
  return (
    <section aria-label="Üretici başvurusu" className="pb-24 sm:pb-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-accent-soft p-8 sm:flex-row sm:items-center sm:p-12">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl">
              UGC üreticisi misiniz?
            </h2>
            <p className="mt-2 text-base leading-relaxed text-muted">
              Ücretsiz profilinizi açın; markaların brieflerinde öne çıkın.
              Üyelik ücretsizdir.
            </p>
          </div>
          <button
            type="button"
            onClick={onApply}
            className="min-h-[52px] shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-semibold text-bone transition-all hover:bg-accent active:scale-[0.98] cursor-pointer"
          >
            Ücretsiz profil aç
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
