"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2, X } from "lucide-react";
import {
  NICHES,
  PLATFORMS,
  TURNAROUNDS,
  VIDEO_STYLES,
  type Niche,
  type Platform,
  type Turnaround,
  type VideoStyle,
} from "@/data/creators";

interface CreatorApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const field =
  "w-full min-h-[46px] rounded-xl border border-line bg-bone px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none";

const pill = (selected: boolean) =>
  `min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
    selected
      ? "bg-ink text-bone border-ink"
      : "bg-paper text-ink border-line hover:border-ink"
  }`;

function toggle<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

export function CreatorApplyModal({ isOpen, onClose }: CreatorApplyModalProps) {
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [city, setCity] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [niches, setNiches] = useState<Niche[]>([]);
  const [styles, setStyles] = useState<VideoStyle[]>([]);
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [price, setPrice] = useState("");
  const [turnaround, setTurnaround] = useState<Turnaround>("48 Saat");
  const [sampleVideoUrl, setSampleVideoUrl] = useState("");
  const [bio, setBio] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (niches.length === 0 || styles.length === 0 || platforms.length === 0) {
      setError("Lütfen en az bir niş, video tarzı ve platform seçin.");
      return;
    }
    if (!consent) {
      setError("Devam etmek için KVKK aydınlatma metnini onaylayın.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/creators", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          handle: handle.trim(),
          city: city.trim() || undefined,
          whatsapp: whatsapp.trim(),
          email: email.trim(),
          niches,
          styles,
          platforms,
          pricePerVideo: Number(price),
          turnaround,
          sampleVideoUrl: sampleVideoUrl.trim(),
          bio: bio.trim(),
          consent: true,
          website,
        }),
      });
      if (!res.ok) throw new Error("request failed");
      setSubmitted(true);
    } catch {
      setError(
        "Başvurunuz gönderilemedi. WhatsApp numaranızı, e-postanızı ve video bağlantınızı (https://...) kontrol edin."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/60 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="creator-apply-title"
    >
      <div className="w-full sm:max-w-lg bg-paper text-ink rounded-t-3xl sm:rounded-3xl border border-line max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-line sticky top-0 bg-paper z-10">
          <h2 id="creator-apply-title" className="font-display text-2xl">
            {submitted ? "Başvurunuz alındı" : "Ücretsiz üretici profili açın"}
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
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-sm text-muted leading-relaxed">
                Markalar için dikey reklam videoları çekiyorsanız profilinizi
                bırakın. İncelendikten sonra uygun brieflerde markalara
                önerilirsiniz. Üyelik ücretsizdir.
              </p>

              <div>
                <label htmlFor="cr-name" className="block text-xs font-semibold mb-1.5">
                  Ad Soyad
                </label>
                <input
                  id="cr-name"
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Örn: Selin Karahan"
                  className={field}
                />
              </div>

              <div>
                <label htmlFor="cr-handle" className="block text-xs font-semibold mb-1.5">
                  TikTok / Instagram veya portfolyo linki
                </label>
                <input
                  id="cr-handle"
                  type="text"
                  required
                  minLength={2}
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="Örn: @selin.ugc"
                  className={field}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cr-whatsapp" className="block text-xs font-semibold mb-1.5">
                    WhatsApp
                  </label>
                  <input
                    id="cr-whatsapp"
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="0532 000 00 00"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="cr-email" className="block text-xs font-semibold mb-1.5">
                    E-posta
                  </label>
                  <input
                    id="cr-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="adiniz@mail.com"
                    className={field}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cr-city" className="block text-xs font-semibold mb-1.5">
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
                  <label htmlFor="cr-price" className="block text-xs font-semibold mb-1.5">
                    Video başı fiyat (₺)
                  </label>
                  <input
                    id="cr-price"
                    type="number"
                    inputMode="numeric"
                    required
                    min={200}
                    max={50000}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="2000"
                    className={field}
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold mb-2">
                  Nişleriniz <span className="font-normal text-muted">(birden fazla seçebilirsiniz)</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {NICHES.map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={niches.includes(n)}
                      onClick={() => setNiches(toggle(niches, n))}
                      className={pill(niches.includes(n))}
                    >
                      {niches.includes(n) && <Check className="w-3 h-3" />}
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold mb-2">Video tarzlarınız</span>
                <div className="flex flex-wrap gap-2">
                  {VIDEO_STYLES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={styles.includes(s)}
                      onClick={() => setStyles(toggle(styles, s))}
                      className={pill(styles.includes(s))}
                    >
                      {styles.includes(s) && <Check className="w-3 h-3" />}
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold mb-2">Platformlar</span>
                <div className="flex flex-wrap gap-2">
                  {PLATFORMS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      aria-pressed={platforms.includes(p)}
                      onClick={() => setPlatforms(toggle(platforms, p))}
                      className={pill(platforms.includes(p))}
                    >
                      {platforms.includes(p) && <Check className="w-3 h-3" />}
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cr-turnaround" className="block text-xs font-semibold mb-1.5">
                    Teslim süreniz
                  </label>
                  <select
                    id="cr-turnaround"
                    value={turnaround}
                    onChange={(e) => setTurnaround(e.target.value as Turnaround)}
                    className={field}
                  >
                    {TURNAROUNDS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="cr-video" className="block text-xs font-semibold mb-1.5">
                    Örnek video linki
                  </label>
                  <input
                    id="cr-video"
                    type="url"
                    required
                    value={sampleVideoUrl}
                    onChange={(e) => setSampleVideoUrl(e.target.value)}
                    placeholder="https://..."
                    className={field}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cr-bio" className="block text-xs font-semibold mb-1.5">
                  Kendinizi kısaca tanıtın{" "}
                  <span className="font-normal text-muted">({bio.length}/400)</span>
                </label>
                <textarea
                  id="cr-bio"
                  rows={3}
                  maxLength={400}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Hangi tür videolar çekiyorsunuz, nasıl bir ekipmanla?"
                  className={`${field} resize-none`}
                />
              </div>

              <div
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
              >
                <label htmlFor="cr-website-hp">Web sitesi</label>
                <input
                  id="cr-website-hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <label className="flex items-start gap-3 text-sm text-muted leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 w-5 h-5 shrink-0 accent-[var(--color-accent)]"
                />
                <span>
                  <Link href="/kvkk" target="_blank" className="underline hover:text-ink">
                    KVKK aydınlatma metnini
                  </Link>{" "}
                  okudum, bilgilerimin markalarla eşleşme için işlenmesini
                  onaylıyorum.
                </span>
              </label>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[48px] rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait"
              >
                {submitting ? "Gönderiliyor..." : "Başvuruyu Gönder"}
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="flex items-start gap-3 bg-accent-soft rounded-2xl p-4">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold">Teşekkürler, {name}.</p>
                  <p className="text-muted mt-1 leading-relaxed">
                    {handle} profiliniz incelendikten sonra uygun brieflerde
                    markalara önerilecek. Gerekirse WhatsApp veya e-posta ile size
                    ulaşırız.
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
