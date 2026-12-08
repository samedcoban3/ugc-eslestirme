"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import {
  NICHES,
  PLATFORMS,
  type BriefState,
  type Niche,
  type Platform,
} from "@/data/creators";
import { BUDGET_RANGES, budgetRangeIdFor } from "@/lib/brief";

interface BriefBarProps {
  brief: BriefState;
  onChange: (next: BriefState) => void;
  onSubmit: () => void;
  submitting: boolean;
}

const field =
  "relative min-w-0 min-h-[60px] rounded-2xl sm:rounded-full transition-colors hover:bg-bone focus-within:bg-bone focus-within:ring-2 focus-within:ring-accent";

const select =
  "absolute inset-0 h-full w-full appearance-none rounded-2xl bg-transparent pl-5 pr-10 pt-6 pb-1.5 text-[15px] font-medium text-ink focus:outline-none cursor-pointer sm:rounded-full";

export function BriefBar({ brief, onChange, onSubmit, submitting }: BriefBarProps) {
  const rangeId = budgetRangeIdFor(brief.budgetMin, brief.budgetMax);
  const budgetInvalid = brief.budgetMax < brief.budgetMin;

  const setBudget = (id: string) => {
    const range = BUDGET_RANGES.find((r) => r.id === id);
    if (range) onChange({ ...brief, budgetMin: range.min, budgetMax: range.max });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!budgetInvalid && !submitting) onSubmit();
      }}
      aria-label="Kampanya brief formu"
      className="mx-auto flex w-full max-w-4xl flex-col gap-1 rounded-3xl border border-line bg-paper p-2 text-left shadow-[0_8px_30px_rgba(40,36,34,0.07)] sm:flex-row sm:items-center sm:rounded-full"
    >
      <div className={`${field} sm:flex-[1.6]`}>
        <label htmlFor="bar-niche" className="pointer-events-none absolute left-5 top-2.5 z-10 block text-xs text-muted">
          Sektör
        </label>
        <select
          id="bar-niche"
          value={brief.niche}
          onChange={(e) => onChange({ ...brief, niche: e.target.value as Niche })}
          className={select}
        >
          {NICHES.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 bottom-[22px] z-10 h-4 w-4 text-muted" />
      </div>

      <div className={`${field} sm:flex-[1.4]`}>
        <label htmlFor="bar-platform" className="pointer-events-none absolute left-5 top-2.5 z-10 block text-xs text-muted">
          Platform
        </label>
        <select
          id="bar-platform"
          value={brief.platform}
          onChange={(e) =>
            onChange({ ...brief, platform: e.target.value as Platform })
          }
          className={select}
        >
          {PLATFORMS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 bottom-[22px] z-10 h-4 w-4 text-muted" />
      </div>

      <div className={`${field} sm:flex-1`}>
        <label htmlFor="bar-budget" className="pointer-events-none absolute left-5 top-2.5 z-10 block text-xs text-muted">
          Video başı bütçe
        </label>
        <select
          id="bar-budget"
          value={rangeId}
          onChange={(e) => setBudget(e.target.value)}
          className={select}
        >
          {rangeId === "custom" && (
            <option value="custom" disabled>
              Özel aralık
            </option>
          )}
          {BUDGET_RANGES.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 bottom-[22px] z-10 h-4 w-4 text-muted" />
      </div>

      <button
        type="submit"
        disabled={budgetInvalid || submitting}
        className="min-h-[56px] shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-bone transition-all hover:bg-accent active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? "Eşleştiriliyor…" : "Üreticileri eşleştir"}
        {!submitting && <ArrowRight className="h-4 w-4" />}
      </button>
    </form>
  );
}
