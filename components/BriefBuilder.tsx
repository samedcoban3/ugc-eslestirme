"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  BriefState,
  DEMO_PRESETS,
  NICHES,
  PLATFORMS,
  VIDEO_PACKAGES,
  VIDEO_STYLES,
  Niche,
  Platform,
  VideoPackage,
  VideoStyle,
} from "@/data/creators";

interface BriefBuilderProps {
  brief: BriefState;
  activePresetId: string | null;
  onChange: (next: BriefState) => void;
  onSelectPreset: (presetId: string) => void;
  onSubmit: () => void;
  hasMatchedOnce: boolean;
}

const pill = (selected: boolean) =>
  `min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all cursor-pointer active:scale-[0.98] ${
    selected
      ? "bg-ink text-bone border-ink"
      : "bg-paper text-ink border-line hover:border-ink"
  }`;

const budgetField =
  "w-full min-h-[44px] rounded-xl border border-line bg-bone px-3 py-2 text-base text-ink tabular-nums focus:border-accent focus:outline-none";

export function BriefBuilder({
  brief,
  activePresetId,
  onChange,
  onSelectPreset,
  onSubmit,
  hasMatchedOnce,
}: BriefBuilderProps) {
  const toggleStyle = (style: VideoStyle) => {
    const exists = brief.styles.includes(style);
    if (exists && brief.styles.length === 1) return;
    const next = exists
      ? brief.styles.filter((s) => s !== style)
      : [...brief.styles, style];
    onChange({ ...brief, styles: next });
  };

  const setNiche = (niche: Niche) => onChange({ ...brief, niche });
  const setPlatform = (platform: Platform) => onChange({ ...brief, platform });
  const setPackage = (videoPackage: VideoPackage) =>
    onChange({ ...brief, videoPackage });
  const setBudget = (key: "budgetMin" | "budgetMax", raw: string) => {
    const n = Math.max(0, Math.round(Number(raw) || 0));
    onChange({ ...brief, [key]: n });
  };
  const budgetInvalid = brief.budgetMax < brief.budgetMin;

  return (
    <div
      role="region"
      aria-label="Kampanya brief formu"
      className="rounded-3xl bg-paper border border-line p-6 sm:p-9"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pb-6 mb-7 border-b border-line">
        <span className="text-sm font-medium text-muted shrink-0">
          Hızlı doldur:
        </span>
        <div className="flex flex-wrap gap-2">
          {DEMO_PRESETS.map((preset) => {
            const active = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset.id)}
                className={`min-h-[40px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium border transition-all cursor-pointer ${
                  active
                    ? "bg-accent text-bone border-accent"
                    : "bg-bone text-ink border-line hover:border-ink"
                }`}
              >
                {active && <Check className="w-3.5 h-3.5" />}
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8">
          <div>
            <label
              htmlFor="product-description"
              className="block text-sm font-semibold text-ink mb-2"
            >
              Ürününüzü kısaca anlatın
            </label>
            <textarea
              id="product-description"
              rows={3}
              value={brief.productDescription}
              onChange={(e) =>
                onChange({ ...brief, productDescription: e.target.value })
              }
              placeholder="Örn: Doğal içerikli cilt bakım serumu satıyoruz, TikTok ve Reels için dönüşüm odaklı video lazım."
              className="w-full rounded-2xl border border-line bg-bone px-4 py-3.5 text-base text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none transition-colors resize-none"
            />
          </div>

          <div>
            <span className="block text-sm font-semibold text-ink mb-3">
              Sektör
            </span>
            <div className="flex flex-wrap gap-2">
              {NICHES.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setNiche(n)}
                  aria-pressed={brief.niche === n}
                  className={pill(brief.niche === n)}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between mb-3">
              <span className="text-sm font-semibold text-ink">Video tarzı</span>
              <span className="text-xs text-muted">Birden fazla seçebilirsiniz</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {VIDEO_STYLES.map((s) => {
                const selected = brief.styles.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleStyle(s)}
                    aria-pressed={selected}
                    className={pill(selected)}
                  >
                    {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                    {s}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:border-l lg:border-line lg:pl-10">
          <div className="space-y-8">
            <div>
              <span className="block text-sm font-semibold text-ink mb-3">
                Hedef platform
              </span>
              <div className="flex flex-wrap gap-2">
                {PLATFORMS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlatform(p)}
                    aria-pressed={brief.platform === p}
                    className={pill(brief.platform === p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-sm font-semibold text-ink mb-3">
                Kaç video?
              </span>
              <div className="flex flex-wrap gap-2">
                {VIDEO_PACKAGES.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setPackage(pkg.id)}
                    aria-pressed={brief.videoPackage === pkg.id}
                    className={pill(brief.videoPackage === pkg.id)}
                  >
                    {pkg.id}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-sm font-semibold text-ink mb-3">
                Video başı bütçe (₺)
              </span>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="budget-min" className="block text-xs text-muted mb-1.5">
                    En az
                  </label>
                  <input
                    id="budget-min"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={250}
                    value={brief.budgetMin}
                    onChange={(e) => setBudget("budgetMin", e.target.value)}
                    className={budgetField}
                  />
                </div>
                <div>
                  <label htmlFor="budget-max" className="block text-xs text-muted mb-1.5">
                    En çok
                  </label>
                  <input
                    id="budget-max"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={250}
                    value={brief.budgetMax}
                    onChange={(e) => setBudget("budgetMax", e.target.value)}
                    className={budgetField}
                  />
                </div>
              </div>
              {budgetInvalid && (
                <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                  En çok tutar, en az tutardan küçük olamaz.
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={onSubmit}
              disabled={budgetInvalid}
              className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {hasMatchedOnce
                ? "Eşleşmeleri Güncelle"
                : "Uygun UGC Üreticilerini Gör"}
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-xs text-center text-muted">
              Üyelik ve ödeme gerekmez.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
