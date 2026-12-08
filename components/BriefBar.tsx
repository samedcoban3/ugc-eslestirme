"use client";

import { useState } from "react";
import { ArrowRight, ChevronDown, SlidersHorizontal } from "lucide-react";
import {
  NICHES,
  PLATFORMS,
  VIDEO_PACKAGES,
  VIDEO_STYLES,
  type BriefState,
  type Niche,
  type Platform,
  type Turnaround,
  type VideoPackage,
  type VideoStyle,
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

const selectClass =
  "absolute inset-0 h-full w-full appearance-none rounded-2xl bg-transparent pl-5 pr-10 pt-6 pb-1.5 text-[15px] font-medium text-ink focus:outline-none cursor-pointer sm:rounded-full";

const panel =
  "mx-auto w-full max-w-4xl rounded-3xl border border-line bg-paper p-2 text-left shadow-[0_8px_30px_rgba(14,47,51,0.07)]";

const TURNAROUND_OPTIONS: { value: Turnaround | "any"; label: string }[] = [
  { value: "any", label: "Fark etmez" },
  { value: "24 Saat", label: "En geç 24 saat" },
  { value: "48 Saat", label: "En geç 48 saat" },
  { value: "3 Gün", label: "En geç 3 gün" },
];

function SelectField({
  id,
  label,
  value,
  onChange,
  className = "",
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`${field} ${className}`}>
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-5 top-2.5 z-10 block text-xs text-muted"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={selectClass}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 bottom-[22px] z-10 h-4 w-4 text-muted" />
    </div>
  );
}

export function BriefBar({ brief, onChange, onSubmit, submitting }: BriefBarProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const rangeId = budgetRangeIdFor(brief.budgetMin, brief.budgetMax);
  const budgetInvalid = brief.budgetMax < brief.budgetMin;

  const setBudget = (id: string) => {
    const range = BUDGET_RANGES.find((r) => r.id === id);
    if (range) onChange({ ...brief, budgetMin: range.min, budgetMax: range.max });
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!budgetInvalid && !submitting) onSubmit();
        }}
        aria-label="Kampanya brief formu"
        className={`${panel} flex flex-col gap-1 sm:flex-row sm:items-center sm:rounded-full`}
      >
        <SelectField
          id="bar-niche"
          label="Sektör"
          value={brief.niche}
          onChange={(v) => onChange({ ...brief, niche: v as Niche })}
          className="sm:flex-[1.6]"
        >
          {NICHES.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </SelectField>

        <SelectField
          id="bar-platform"
          label="Platform"
          value={brief.platform}
          onChange={(v) => onChange({ ...brief, platform: v as Platform })}
          className="sm:flex-[1.4]"
        >
          {PLATFORMS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </SelectField>

        <SelectField
          id="bar-budget"
          label="Video başı bütçe"
          value={rangeId}
          onChange={setBudget}
          className="sm:flex-1"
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
        </SelectField>

        <button
          type="submit"
          disabled={budgetInvalid || submitting}
          className="min-h-[56px] shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-bone transition-all hover:bg-accent active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Eşleştiriliyor…" : "Üreticileri eşleştir"}
          {!submitting && <ArrowRight className="h-4 w-4" />}
        </button>
      </form>

      <button
        type="button"
        onClick={() => setMoreOpen((o) => !o)}
        aria-expanded={moreOpen}
        aria-controls="bar-more"
        className="mx-auto mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-medium text-muted transition-colors hover:text-ink cursor-pointer"
      >
        <SlidersHorizontal className="h-4 w-4" />
        {moreOpen ? "Filtreleri gizle" : "Daha fazla filtre"}
        <ChevronDown
          className={`h-4 w-4 transition-transform ${moreOpen ? "rotate-180" : ""}`}
        />
      </button>

      {moreOpen && (
        <div
          id="bar-more"
          className={`${panel} mt-1 grid grid-cols-1 gap-1 sm:grid-cols-3 sm:rounded-full`}
        >
          <SelectField
            id="bar-style"
            label="Video tarzı"
            value={brief.styles.length === 1 ? brief.styles[0] : "multi"}
            onChange={(v) => onChange({ ...brief, styles: [v as VideoStyle] })}
          >
            {brief.styles.length !== 1 && (
              <option value="multi" disabled>
                {brief.styles.length} tarz seçili
              </option>
            )}
            {VIDEO_STYLES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </SelectField>

          <SelectField
            id="bar-count"
            label="Video sayısı"
            value={brief.videoPackage}
            onChange={(v) => onChange({ ...brief, videoPackage: v as VideoPackage })}
          >
            {VIDEO_PACKAGES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.id}
              </option>
            ))}
          </SelectField>

          <SelectField
            id="bar-turnaround"
            label="Teslim süresi"
            value={brief.turnaround ?? "any"}
            onChange={(v) =>
              onChange({ ...brief, turnaround: v as Turnaround | "any" })
            }
          >
            {TURNAROUND_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </SelectField>
        </div>
      )}
    </div>
  );
}
