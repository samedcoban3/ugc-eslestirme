"use client";

import React, { useState } from "react";
import { Check, Clock, FileText, MapPin, Play, Plus, X } from "lucide-react";
import { MatchedCreator, formatTRY } from "@/data/creators";

interface CreatorCardProps {
  creator: MatchedCreator;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
}

export function CreatorCard({
  creator,
  isSelected,
  onToggleSelect,
}: CreatorCardProps) {
  const [showScript, setShowScript] = useState(false);

  return (
    <article
      className={`group w-full flex flex-col bg-paper rounded-2xl border overflow-hidden transition-all duration-200 hover:-translate-y-0.5 ${
        isSelected
          ? "border-accent ring-1 ring-accent"
          : "border-line hover:border-ink/40"
      }`}
    >
      <div className="relative aspect-[9/16] w-full bg-ink overflow-hidden select-none">
        <img
          src={creator.previewImage}
          alt={`${creator.name} örnek UGC çekim karesi`}
          loading="lazy"
          decoding="async"
          data-source="stand-in"
          data-subject="stand-in"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink/90"
        />

        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 z-10">
          <span className="px-2.5 py-1 rounded-full bg-paper/90 text-ink text-[10px] font-semibold max-w-[72%] leading-tight">
            {creator.styles[0]}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-ink/80 text-bone text-[10px] font-medium tabular-nums">
            <Play className="w-2.5 h-2.5 fill-current" />
            {creator.duration}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/60 to-transparent pt-16 pb-3.5 px-3.5 text-bone z-10">
          <span className="block text-[11px] text-bone/75 mb-1.5">
            {creator.handle}
          </span>
          <p className="text-xs sm:text-[13px] font-medium leading-snug line-clamp-3 mb-3">
            “{creator.sampleHook}”
          </p>
          <button
            type="button"
            onClick={() => setShowScript((p) => !p)}
            className="min-h-[36px] inline-flex items-center gap-1.5 text-[11px] font-semibold bg-bone/15 hover:bg-bone/25 border border-bone/25 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
          >
            <FileText className="w-3 h-3" />
            {showScript ? "Senaryoyu Kapat" : "Örnek Senaryoyu Gör"}
          </button>
        </div>

        {showScript && (
          <div className="absolute inset-0 bg-ink/95 text-bone p-4 flex flex-col justify-between z-20">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-bone/20">
                <span className="text-xs font-semibold text-[#b9cdb4]">
                  Örnek akış ({creator.duration})
                </span>
                <button
                  type="button"
                  onClick={() => setShowScript(false)}
                  aria-label="Senaryoyu kapat"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-bone/70 hover:text-bone hover:bg-bone/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3 text-xs leading-relaxed">
                <div>
                  <span className="block text-[10px] font-semibold text-bone/55 mb-0.5">
                    KANCA
                  </span>
                  <p>{creator.sampleScript.hook}</p>
                </div>
                <div>
                  <span className="block text-[10px] font-semibold text-bone/55 mb-0.5">
                    ÜRÜN VE KANIT
                  </span>
                  <p className="text-bone/85">{creator.sampleScript.body}</p>
                </div>
                <div>
                  <span className="block text-[10px] font-semibold text-bone/55 mb-0.5">
                    ÇAĞRI
                  </span>
                  <p>{creator.sampleScript.cta}</p>
                </div>
              </div>
            </div>
            <p className="text-[10px] text-bone/55 pt-2 border-t border-bone/15">
              Markanıza özel 3 kanca, eşleşmeden sonra yazılır.
            </p>
          </div>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-xl text-ink leading-tight">
                {creator.name}
              </h3>
              <p className="text-xs text-muted mt-0.5 inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 shrink-0" />
                {creator.age} yaş • {creator.city}
              </p>
            </div>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-accent-soft text-accent text-[11px] font-semibold shrink-0 tabular-nums">
              %{creator.matchScore} Eşleşme
            </span>
          </div>

          <p className="text-xs text-muted leading-relaxed">
            {creator.matchReason}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {creator.niches.map((n) => (
              <span
                key={n}
                className="px-2 py-0.5 rounded-full border border-line text-[10px] font-medium text-muted"
              >
                {n}
              </span>
            ))}
          </div>

          <div className="space-y-1 text-xs text-muted">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                Teslim:{" "}
                <strong className="text-ink">{creator.turnaroundDays}</strong>
              </span>
              <span className="text-[11px]">{creator.completionRate}</span>
            </div>
            <p className="text-[11px]">{creator.equipment}</p>
          </div>
        </div>

        <div className="pt-3 border-t border-line flex items-center justify-between gap-3">
          <div>
            <span className="block text-[10px] text-muted">Video başı</span>
            <span className="font-display text-2xl text-ink tabular-nums">
              {formatTRY(creator.pricePerVideo)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onToggleSelect(creator.id)}
            aria-pressed={isSelected}
            className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold transition-all active:scale-[0.98] cursor-pointer ${
              isSelected
                ? "bg-accent text-bone"
                : "bg-ink text-bone hover:bg-accent"
            }`}
          >
            {isSelected ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Seçildi
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                Listeye Ekle
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
