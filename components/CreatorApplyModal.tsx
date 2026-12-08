"use client";

import React, { useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { NICHES } from "@/data/creators";

interface CreatorApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const field =
  "w-full min-h-[46px] rounded-xl border border-line bg-bone px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none";

export function CreatorApplyModal({ isOpen, onClose }: CreatorApplyModalProps) {
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [city, setCity] = useState("");
  const [niche, setNiche] = useState<string>(NICHES[0]);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !handle.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/60 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="creator-apply-title"
    >
      <div className="w-full sm:max-w-md bg-paper text-ink rounded-t-3xl sm:rounded-3xl border border-line overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-line">
          <h2 id="creator-apply-title" className="font-display text-2xl">
            {submitted ? "Başvurunuz alındı" : "Üretici ağına katılın"}
          </h2>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Kapat"
            className="w-10 h-10 rounded-full flex items-center justify-center text-muted hover:text-ink hover:bg-bone cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-muted leading-relaxed">
                Markalar için dikey reklam videoları çekiyorsanız portfolyonuzu
                bırakın; uygun brieflerde size ulaşalım.
              </p>

              <div>
                <label
                  htmlFor="cr-name"
                  className="block text-xs font-semibold mb-1.5"
                >
                  Ad Soyad
                </label>
                <input
                  id="cr-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Örn: Selin Karahan"
                  className={field}
                />
              </div>

              <div>
                <label
                  htmlFor="cr-handle"
                  className="block text-xs font-semibold mb-1.5"
                >
                  TikTok / Instagram veya Portfolyo Linki
                </label>
                <input
                  id="cr-handle"
                  type="text"
                  required
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="Örn: @selin.ugc"
                  className={field}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="cr-city"
                    className="block text-xs font-semibold mb-1.5"
                  >
                    Şehir
                  </label>
                  <input
                    id="cr-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="İstanbul"
                    className={field}
                  />
                </div>
                <div>
                  <label
                    htmlFor="cr-niche"
                    className="block text-xs font-semibold mb-1.5"
                  >
                    Ana Niş
                  </label>
                  <select
                    id="cr-niche"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    className={field}
                  >
                    {NICHES.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent transition-colors cursor-pointer"
              >
                Başvuruyu Gönder
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="flex items-start gap-3 bg-accent-soft rounded-2xl p-4">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold">Teşekkürler, {name}.</p>
                  <p className="text-muted mt-1 leading-relaxed">
                    {niche} kategorisindeki briefler için {handle} profiliniz
                    incelendikten sonra sizinle iletişime geçeceğiz.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full min-h-[46px] rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent cursor-pointer"
              >
                Kapat
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
