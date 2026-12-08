"use client";

import React from "react";
import { Check, Clock, ExternalLink, MapPin, Plus } from "lucide-react";
import { MatchedCreator, formatTRY } from "@/data/creators";
import { initialsOf } from "@/lib/initials";
import { frameTone } from "@/lib/tone";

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
  return (
    <article
      className={`group w-full flex flex-col bg-paper rounded-2xl border overflow-hidden transition-all duration-200 hover:-translate-y-0.5 ${
        isSelected
          ? "border-accent ring-1 ring-accent"
          : "border-line hover:border-ink/40"
      }`}
    >
      <div
        className={`relative h-36 w-full ${frameTone(
          creator.id
        )} flex items-center justify-center select-none`}
      >
        {creator.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={creator.photoUrl}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <span className="font-display text-5xl text-ink/80" aria-hidden="true">
            {initialsOf(creator.name)}
          </span>
        )}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-paper/90 text-ink text-[10px] font-semibold leading-tight max-w-[70%]">
          {creator.styles[0]}
        </span>
        <span className="absolute top-3 right-3 inline-flex items-center px-2.5 py-1 rounded-full bg-ink/85 text-bone text-[11px] font-semibold tabular-nums">
          %{creator.matchScore} Eşleşme
        </span>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div>
            <h3 className="font-display text-xl text-ink leading-tight">
              {creator.name}
            </h3>
            <p className="text-xs text-muted mt-0.5 inline-flex items-center gap-1">
              <MapPin className="w-3 h-3 shrink-0" />
              {creator.handle}
              {creator.city ? ` • ${creator.city}` : ""}
            </p>
          </div>

          {creator.bio && (
            <p className="text-xs text-ink/80 leading-relaxed line-clamp-3">
              {creator.bio}
            </p>
          )}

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

          <div className="flex items-center justify-between gap-2 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Teslim: <strong className="text-ink">{creator.turnaround}</strong>
            </span>
            <a
              href={creator.sampleVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-accent hover:underline min-h-[36px]"
            >
              Örnek videoyu aç
              <ExternalLink className="w-3 h-3" />
            </a>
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
