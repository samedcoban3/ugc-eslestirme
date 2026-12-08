"use client";

import { ArrowRight, Check, ChevronDown } from "lucide-react";
import {
  VIDEO_PACKAGES,
  VIDEO_STYLES,
  type BriefState,
  type VideoPackage,
  type VideoStyle,
} from "@/data/creators";

interface RefinePanelProps {
  brief: BriefState;
  onChange: (next: BriefState) => void;
  onSubmit: () => void;
}

const pill = (selected: boolean) =>
  `min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all cursor-pointer active:scale-[0.98] ${
    selected
      ? "bg-ink text-bone border-ink"
      : "bg-paper text-ink border-line hover:border-ink"
  }`;

const budgetField =
  "w-full min-h-[44px] rounded-xl border border-line bg-bone px-3 py-2 text-base text-ink tabular-nums focus:border-accent focus:outline-none";

export function RefinePanel({ brief, onChange, onSubmit }: RefinePanelProps) {
  const toggleStyle = (style: VideoStyle) => {
    const exists = brief.styles.includes(style);
    if (exists && brief.styles.length === 1) return;
    onChange({
      ...brief,
      styles: exists
        ? brief.styles.filter((s) => s !== style)
        : [...brief.styles, style],
    });
  };

  const setBudget = (key: "budgetMin" | "budgetMax", raw: string) => {
    const n = Math.max(0, Math.round(Number(raw) || 0));
    onChange({ ...brief, [key]: n });
  };

  const budgetInvalid = brief.budgetMax < brief.budgetMin;

  return (
    <details className="group rounded-3xl border border-line bg-paper">
      <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-3 px-6 text-base font-medium text-ink [&::-webkit-details-marker]:hidden">
        Eşleşmeyi inceltin
        <ChevronDown className="h-5 w-5 text-muted transition-transform group-open:rotate-180" />
      </summary>

      <div className="space-y-8 border-t border-line p-6 sm:p-8">
        <div>
          <label
            htmlFor="product-description"
            className="mb-2 block text-sm font-semibold text-ink"
          >
            Ürününüzü kısaca anlatın
          </label>
          <textarea
            id="product-description"
            rows={3}
            maxLength={1000}
            value={brief.productDescription}
            onChange={(e) =>
              onChange({ ...brief, productDescription: e.target.value })
            }
            placeholder="Ne satıyorsunuz? Ne tür video istiyorsunuz?"
            className="w-full resize-none rounded-2xl border border-line bg-bone px-4 py-3.5 text-base text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none transition-colors"
          />
        </div>

        <div>
          <div className="mb-3 flex items-baseline justify-between">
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
                  {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="mb-3 block text-sm font-semibold text-ink">Kaç video?</span>
          <div className="flex flex-wrap gap-2">
            {VIDEO_PACKAGES.map((pkg) => (
              <button
                key={pkg.id}
                type="button"
                onClick={() =>
                  onChange({ ...brief, videoPackage: pkg.id as VideoPackage })
                }
                aria-pressed={brief.videoPackage === pkg.id}
                className={pill(brief.videoPackage === pkg.id)}
              >
                {pkg.id}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-3 block text-sm font-semibold text-ink">
            Özel bütçe aralığı (₺, video başı)
          </span>
          <div className="grid max-w-sm grid-cols-2 gap-3">
            <div>
              <label htmlFor="budget-min" className="mb-1.5 block text-xs text-muted">
                En az
              </label>
              <input
                id="budget-min"
                type="number"
                inputMode="numeric"
                min={0}
                max={100000}
                step={250}
                value={brief.budgetMin}
                onChange={(e) => setBudget("budgetMin", e.target.value)}
                className={budgetField}
              />
            </div>
            <div>
              <label htmlFor="budget-max" className="mb-1.5 block text-xs text-muted">
                En çok
              </label>
              <input
                id="budget-max"
                type="number"
                inputMode="numeric"
                min={0}
                max={100000}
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

        <button
          type="button"
          onClick={onSubmit}
          disabled={budgetInvalid}
          className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bone transition-all hover:bg-accent active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
        >
          Eşleşmeleri güncelle
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </details>
  );
}
