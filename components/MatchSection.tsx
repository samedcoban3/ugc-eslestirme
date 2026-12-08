"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { MatchPreview } from "@/components/MatchPreview";
import { CreatorCard } from "@/components/CreatorCard";
import { RefinePanel } from "@/components/RefinePanel";
import { formatTRY, type BriefState, type MatchedCreator } from "@/data/creators";
import { BUDGET_RANGES, budgetRangeIdFor } from "@/lib/brief";

export type MatchState = "idle" | "loading" | "matched" | "searching" | "error";

interface MatchSectionProps {
  brief: BriefState;
  committedBrief: BriefState;
  matchState: MatchState;
  creators: MatchedCreator[];
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onSelectTopThree: () => void;
  onRetry: () => void;
  onOpenRequest: () => void;
  onEditBrief: () => void;
  onBriefChange: (next: BriefState) => void;
  onSubmit: () => void;
}

const VISIBLE = 4;

function budgetLabel(brief: BriefState): string {
  const id = budgetRangeIdFor(brief.budgetMin, brief.budgetMax);
  return (
    BUDGET_RANGES.find((r) => r.id === id)?.label ??
    `${formatTRY(brief.budgetMin)}–${formatTRY(brief.budgetMax)}`
  );
}

export function MatchSection({
  brief,
  committedBrief,
  matchState,
  creators,
  selectedIds,
  onToggleSelect,
  onSelectTopThree,
  onRetry,
  onOpenRequest,
  onEditBrief,
  onBriefChange,
  onSubmit,
}: MatchSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  // Genişletme durumu hangi sonuç listesi için açıldıysa onu tutar; yeni sonuç gelince kendiliğinden kapanır.
  const [expandedFor, setExpandedFor] = useState<MatchedCreator[] | null>(null);
  const showAll = expandedFor === creators;
  const visible = showAll ? creators : creators.slice(0, VISIBLE);
  const remaining = Math.max(0, creators.length - VISIBLE);

  useEffect(() => {
    if (matchState !== "matched") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".gsap-creator-card", {
        y: 14,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, ref);
    return () => ctx.revert();
  }, [matchState, creators, showAll]);

  if (matchState === "idle") return <MatchPreview />;

  return (
    <section
      id="sonuclar"
      ref={ref}
      aria-label="Eşleşen üreticiler"
      className="scroll-mt-24 pb-24 sm:pb-32"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1 text-sm font-medium text-accent">Briefinize göre</p>
            <h2 className="font-display text-3xl sm:text-4xl">
              {committedBrief.niche} · {committedBrief.platform}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {budgetLabel(committedBrief)} · video başı
            </p>
          </div>
          <div className="flex flex-wrap gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={onEditBrief}
              className="min-h-[44px] inline-flex items-center justify-center rounded-full border border-line bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:border-ink cursor-pointer"
            >
              Düzenle
            </button>
            {matchState === "matched" && (
              <button
                type="button"
                onClick={onSelectTopThree}
                className="min-h-[44px] inline-flex items-center justify-center rounded-full border border-line bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:border-ink cursor-pointer"
              >
                Önerilen 3’lü paketi seç
              </button>
            )}
          </div>
        </div>

        {matchState === "loading" && (
          <p role="status" className="py-10 text-sm text-muted">
            Üreticiler eşleştiriliyor...
          </p>
        )}

        {matchState === "error" && (
          <div role="alert" className="rounded-2xl border border-line bg-paper p-6 text-sm">
            <p className="font-semibold text-ink">Eşleşmeler şu an yüklenemedi.</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 min-h-[44px] rounded-full border border-line px-5 font-semibold transition-colors hover:border-ink cursor-pointer"
            >
              Tekrar dene
            </button>
          </div>
        )}

        {matchState === "searching" && (
          <div className="max-w-2xl rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <h3 className="font-display text-2xl text-ink">
              Sizin için üretici arıyoruz.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Bu brief&apos;e tam uyan onaylı üreticiyi şu an listeleyemiyoruz.
              Talebinizi bırakın, uygun üreticileri bulup size dönelim.
            </p>
            <button
              type="button"
              onClick={onOpenRequest}
              className="mt-5 min-h-[48px] inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-bone transition-all hover:bg-accent active:scale-[0.98] cursor-pointer"
            >
              Talebimi gönder
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {matchState === "matched" && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((creator) => (
              <div key={creator.id} className="gsap-creator-card flex">
                <CreatorCard
                  creator={creator}
                  isSelected={selectedIds.includes(creator.id)}
                  onToggleSelect={onToggleSelect}
                />
              </div>
            ))}
          </div>
        )}

        {matchState === "matched" && remaining > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setExpandedFor(showAll ? null : creators)}
              className="min-h-[48px] inline-flex items-center gap-2 rounded-full border border-line bg-paper px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink cursor-pointer"
            >
              {showAll ? (
                <>
                  İlk {VISIBLE} eşleşmeye dön
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  Tüm eşleşmeleri gör ({remaining})
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}

        <div className="mt-12">
          <RefinePanel brief={brief} onChange={onBriefChange} onSubmit={onSubmit} />
        </div>
      </div>
    </section>
  );
}
