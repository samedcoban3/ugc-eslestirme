"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND_NAME } from "@/lib/config";

interface SiteHeaderProps {
  onStartBrief: () => void;
  onApplyAsCreator: () => void;
}

export function SiteHeader({ onStartBrief, onApplyAsCreator }: SiteHeaderProps) {
  return (
    <header className="fixed inset-x-0 top-3 sm:top-4 z-40 px-3 sm:px-6">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 rounded-full border border-line bg-paper pl-5 pr-2 shadow-[0_4px_20px_rgba(14,47,51,0.06)]">
        <Link href="/" className="inline-flex min-h-[44px] items-center font-display text-xl text-ink">
          {BRAND_NAME}
        </Link>

        <nav
          aria-label="Ana menü"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-muted"
        >
          <a href="#nasil" className="inline-flex min-h-[44px] items-center hover:text-ink transition-colors">
            Nasıl çalışır
          </a>
          <a href="#sektorler" className="inline-flex min-h-[44px] items-center hover:text-ink transition-colors">
            Sektörler
          </a>
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onApplyAsCreator}
            className="hidden sm:inline-flex min-h-[44px] items-center px-4 rounded-full text-sm font-medium text-ink hover:bg-bone transition-colors cursor-pointer"
          >
            Üretici misin?
          </button>
          <button
            type="button"
            onClick={onStartBrief}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-5 rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent active:scale-[0.98] transition-all cursor-pointer"
          >
            Brief başlat
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
