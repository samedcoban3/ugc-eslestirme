"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { MatchedCreator, VideoPackage, formatTRY } from "@/data/creators";
import { initialsOf } from "@/lib/initials";

interface SelectionBarProps {
  selectedCreators: MatchedCreator[];
  videoPackage: VideoPackage;
  onOpenModal: () => void;
  onClear: () => void;
}

export function SelectionBar({
  selectedCreators,
  videoPackage,
  onOpenModal,
  onClear,
}: SelectionBarProps) {
  if (selectedCreators.length === 0) return null;

  const total = selectedCreators.reduce((s, c) => s + c.pricePerVideo, 0);

  return (
    <div className="fixed bottom-4 inset-x-0 z-40 px-4 pointer-events-none">
      <div className="max-w-3xl mx-auto pointer-events-auto bg-ink text-bone rounded-2xl shadow-[0_12px_40px_rgba(28,24,20,0.28)] px-4 py-3 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="flex -space-x-2">
            {selectedCreators.slice(0, 4).map((c) => (
              <span
                key={c.id}
                title={c.name}
                className="w-9 h-9 rounded-full bg-bone text-ink border-2 border-ink flex items-center justify-center font-display text-sm"
              >
                {initialsOf(c.name)}
              </span>
            ))}
            {selectedCreators.length > 4 && (
              <span className="w-9 h-9 rounded-full bg-accent text-bone border-2 border-ink flex items-center justify-center text-xs font-semibold">
                +{selectedCreators.length - 4}
              </span>
            )}
          </div>
          <div>
            <p className="text-sm font-semibold">
              {selectedCreators.length} üretici seçildi
              <span className="font-normal text-bone/60"> · {videoPackage}</span>
            </p>
            <p className="text-xs text-bone/70">
              Tahmini toplam:{" "}
              <strong className="text-bone tabular-nums">{formatTRY(total)}</strong>
              {" · "}
              <button
                type="button"
                onClick={onClear}
                className="underline hover:text-bone cursor-pointer"
              >
                Temizle
              </button>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenModal}
          className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-bone text-ink text-sm font-semibold hover:bg-paper active:scale-[0.98] transition-all cursor-pointer shrink-0"
        >
          Seçilen Üreticilerle Eşleş
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
