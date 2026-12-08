"use client";

import React, { useState } from "react";
import { Check, CheckCircle2, Copy, X } from "lucide-react";
import { BriefState, MatchedCreator, formatTRY } from "@/data/creators";

interface MatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCreators: MatchedCreator[];
  brief: BriefState;
}

const field =
  "w-full min-h-[48px] rounded-xl border border-line bg-bone px-4 py-2.5 text-base text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none";

export function MatchModal({
  isOpen,
  onClose,
  selectedCreators,
  brief,
}: MatchModalProps) {
  const [brandOrSite, setBrandOrSite] = useState("");
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const total = selectedCreators.reduce((s, c) => s + c.pricePerVideo, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandOrSite.trim() || !contact.trim()) {
      setError("Lütfen marka adı ve iletişim bilginizi girin.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const summary = () =>
    [
      `Marka / Web Sitesi: ${brandOrSite}`,
      `İletişim: ${contact}`,
      `Sektör: ${brief.niche} | Platform: ${brief.platform} | Paket: ${brief.videoPackage}`,
      `Kurgular: ${brief.styles.join(", ")}`,
      `Ürün Özeti: ${brief.productDescription || "Belirtilmedi"}`,
      `Seçilen Üreticiler:\n${selectedCreators
        .map((c) => `- ${c.name} (${c.handle}) — ${formatTRY(c.pricePerVideo)}`)
        .join("\n")}`,
      `Tahmini Toplam: ${formatTRY(total)}`,
      note ? `Ek Not: ${note}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const close = () => {
    setSubmitted(false);
    setError("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/60 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="match-modal-title"
    >
      <div className="w-full sm:max-w-lg bg-paper text-ink rounded-t-3xl sm:rounded-3xl border border-line max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-line sticky top-0 bg-paper z-10">
          <h2 id="match-modal-title" className="font-display text-2xl">
            {submitted ? "Talebiniz alındı" : "Eşleşmeyi onaylayın"}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Kapat"
            className="w-10 h-10 rounded-full flex items-center justify-center text-muted hover:text-ink hover:bg-bone cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="bg-bone border border-line rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">
                    Seçilen üreticiler ({selectedCreators.length})
                  </span>
                  <span className="font-display text-xl tabular-nums">
                    {formatTRY(total)}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedCreators.map((c) => (
                    <span
                      key={c.id}
                      className="inline-flex items-center gap-2 bg-paper border border-line rounded-full pl-1 pr-3 py-1 text-xs"
                    >
                      <span className="w-6 h-6 rounded-full bg-ink text-bone flex items-center justify-center font-display text-xs">
                        {c.initials}
                      </span>
                      <span className="font-medium">{c.name}</span>
                      <span className="text-accent tabular-nums">
                        %{c.matchScore}
                      </span>
                    </span>
                  ))}
                </div>
                <p className="pt-2 border-t border-line text-xs text-muted">
                  {brief.niche} · {brief.platform} · {brief.videoPackage}
                </p>
              </div>

              <div>
                <label
                  htmlFor="brand-site"
                  className="block text-sm font-semibold mb-1.5"
                >
                  Marka adı veya web sitesi / Instagram
                </label>
                <input
                  id="brand-site"
                  type="text"
                  required
                  value={brandOrSite}
                  onChange={(e) => setBrandOrSite(e.target.value)}
                  placeholder="Örn: @markaniz veya markaniz.com.tr"
                  className={field}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-info"
                  className="block text-sm font-semibold mb-1.5"
                >
                  WhatsApp numarası veya iş e-postası
                </label>
                <input
                  id="contact-info"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Örn: 0532 000 00 00 veya adiniz@marka.com"
                  className={field}
                />
              </div>

              <div>
                <label
                  htmlFor="extra-note"
                  className="block text-sm font-semibold mb-1.5"
                >
                  Not <span className="font-normal text-muted">(isteğe bağlı)</span>
                </label>
                <textarea
                  id="extra-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Örn: Ürün kargosu yarın çıkabilir."
                  className={`${field} resize-none`}
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[52px] rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent active:scale-[0.98] transition-all cursor-pointer"
              >
                Müsaitlik ve 3 Kanca Senaryosu İste
              </button>
              <p className="text-xs text-center text-muted">
                Ön ödeme alınmaz. Onayınız olmadan hiçbir taahhüt oluşmaz.
              </p>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="flex items-start gap-3.5 bg-accent-soft rounded-2xl p-4">
                <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-sm">Eşleşme Talebiniz Alındı</h3>
                  <p className="text-sm text-muted mt-1 leading-relaxed">
                    Seçtiğiniz üreticilerin müsaitlik onayı ve 3 özel kanca
                    senaryosu 2 saat içinde WhatsApp/e-posta adresinize
                    iletilecek.
                  </p>
                </div>
              </div>

              <div className="bg-bone border border-line rounded-2xl p-4 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-muted">Marka</span>
                  <span className="font-semibold text-right">{brandOrSite}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted">İletişim</span>
                  <span className="font-semibold text-right">{contact}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted">Platform</span>
                  <span className="font-semibold text-right">{brief.platform}</span>
                </div>
                <ul className="pt-3 mt-1 border-t border-line space-y-1.5">
                  {selectedCreators.map((c) => (
                    <li key={c.id} className="flex justify-between gap-4">
                      <span>
                        {c.name}{" "}
                        <span className="text-muted">{c.handle}</span>
                      </span>
                      <span className="tabular-nums font-semibold">
                        {formatTRY(c.pricePerVideo)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[48px] flex-1 inline-flex items-center justify-center gap-2 px-4 rounded-full border border-line text-sm font-semibold hover:border-ink transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-accent" />
                      Kopyalandı
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Özeti Kopyala
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={close}
                  className="min-h-[48px] flex-1 inline-flex items-center justify-center px-4 rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent transition-colors cursor-pointer"
                >
                  Sayfaya Dön
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
