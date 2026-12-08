"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Play, X } from "lucide-react";
import { VideoPackage } from "@/data/creators";
import { BRAND_NAME } from "@/lib/config";

const HOOK_ANGLES = [
  {
    id: "question",
    tab: "01 Soru Kancası",
    window: "0:00 – 0:03",
    angle: "Sorunu doğrudan adlandırma",
    img: "/photos/assets/img/photo-f194185160-960.jpg",
    line: "“Sabahları cildin mat uyanıyorsa şu 2 adımı muhtemelen ters yapıyorsun.”",
    visualNote:
      "Ön kamera yakın çekim, banyo gün ışığı. Ürün şişesi ilk karede elde tutulur.",
    whyItWorks:
      "Soğuk trafikte izleyici kendini sorgular; ilk 3 saniyede durdurma oranını yükseltir.",
  },
  {
    id: "objection",
    tab: "02 İtiraz Kırma",
    window: "0:00 – 0:03",
    angle: "Şüpheyi baştan yanıtlamak",
    img: "/photos/assets/img/photo-f82684008-960.jpg",
    line: "“Şeker ilavesiz deyince tadı yavan olur sanmıştım ama ilk yudumda fikrim değişti.”",
    visualNote:
      "Elinde bardakla samimi ilk tepki. Alt yazı beyaz kutu içinde üst ortaya yerleşir.",
    whyItWorks:
      "Satın alma önündeki en büyük engeli reklamın ilk saniyesinde ortadan kaldırır.",
  },
  {
    id: "proof",
    tab: "03 Ekran / Kanıt",
    window: "0:00 – 0:03",
    angle: "Somut zaman veya sonuç vaadi",
    img: "/photos/assets/img/photo-f197345488-960.jpg",
    line: "“Ay sonu faturayı hâlâ Excel’de kesiyorsan şu 20 saniyelik akışı izle.”",
    visualNote:
      "Split-screen: üstte üretici yüzü, altta gerçek uygulama ekran kaydı.",
    whyItWorks:
      "Özellikle B2B, uygulama ve karşılaştırma reklamlarında tıklama niyetini artırır.",
  },
];

export function HookLab() {
  const [activeId, setActiveId] = useState("question");
  const active =
    HOOK_ANGLES.find((h) => h.id === activeId) ?? HOOK_ANGLES[0];

  return (
    <section
      id="kanca-lab"
      className="bg-bone border-b border-line py-24 sm:py-32 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-sm font-medium text-muted">Kanca Laboratuvarı</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.03] tracking-[-0.025em] text-ink">
            Tek çekim,{" "}
            <em className="italic text-accent">üç farklı</em> açılış testi.
          </h2>
          <p className="text-base text-muted leading-relaxed max-w-lg">
            Reklam performansının yarısı ilk 3 saniyede belirlenir. Aynı ürün
            için üç farklı psikolojik açıdan açılış kancası yazar ve çektiririz.
          </p>

          <div
            role="tablist"
            aria-label="Kanca açıları"
            className="flex flex-wrap gap-2 pt-1"
          >
            {HOOK_ANGLES.map((h) => {
              const selected = h.id === activeId;
              return (
                <button
                  key={h.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveId(h.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-medium border transition-all cursor-pointer ${
                    selected
                      ? "bg-ink text-bone border-ink"
                      : "bg-paper text-ink border-line hover:border-ink"
                  }`}
                >
                  {h.tab}
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl bg-paper border border-line p-5 space-y-3">
            <div className="flex items-center justify-between text-xs text-muted">
              <span className="font-semibold text-accent">{active.angle}</span>
              <span className="tabular-nums">{active.window}</span>
            </div>
            <p className="font-display text-2xl text-ink leading-snug">
              {active.line}
            </p>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              <strong className="text-ink">Çekim notu:</strong>{" "}
              {active.visualNote}
            </p>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              <strong className="text-ink">Neden çalışır?</strong>{" "}
              {active.whyItWorks}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center">
          <div className="w-[290px] sm:w-[320px] aspect-[9/16] rounded-[2.4rem] bg-ink p-2.5 shadow-[0_24px_60px_rgba(28,24,20,0.22)]">
            <div className="relative w-full h-full rounded-[1.9rem] overflow-hidden bg-ink">
              <img
                src={active.img}
                alt={active.angle}
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="stand-in"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-ink/35 via-transparent to-ink/90"
              />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-paper/95 text-ink text-[11px] font-semibold">
                  {active.tab}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ink/85 text-bone text-[11px] font-medium tabular-nums">
                  <Play className="w-2.5 h-2.5 fill-current" />
                  {active.window}
                </span>
              </div>
              <div className="absolute inset-x-4 bottom-5 bg-paper/95 text-ink rounded-2xl p-3.5 shadow-sm">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-accent mb-1">
                  İlk 3 Saniye Altyazısı
                </span>
                <p className="text-xs sm:text-sm font-semibold leading-snug">
                  {active.line}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const COMPARISON_ROWS = [
  {
    topic: "Üretici bulma ve anlaşma",
    manual: "DM’den 30 kişiye yazmak, fiyat pazarlığı, belirsiz cevap süreleri.",
    agency: "Niş ve platforma göre filtrelenmiş onaylı yerli kadro, tek tıkla seçim.",
  },
  {
    topic: "Senaryo ve kanca stratejisi",
    manual: "Üreticiye bırakılan doğaçlama çekim; genelde ilk 3 saniyede düşen izlenme.",
    agency: "Her video için 3 ayrı açılış kancası (Soru / İtiraz / Kanıt) dahil.",
  },
  {
    topic: "Teslim hızı ve takip",
    manual: "2–3 hafta süren kargo, hatırlatma ve geciken dosya takibi.",
    agency: "Ürün tesliminden itibaren 48–72 saatte kurgulu + ham teslim.",
  },
  {
    topic: "Reklam kullanım hakları",
    manual: "Sonradan istenen ek lisans veya süre uzatma ücretleri.",
    agency: "Meta, TikTok ve Reels reklamlarında süresiz kullanım hakkı fiyata dahil.",
  },
];

export function ComparisonSection() {
  return (
    <section className="bg-paper border-b border-line py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-muted mb-3">
            Neden tek tek uğraşmayasınız?
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] tracking-[-0.02em] text-ink">
            Manuel DM kovalamak yerine{" "}
            <em className="italic text-accent">yönetilen</em> üretim.
          </h2>
        </div>

        <div className="rounded-3xl border border-line bg-bone overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-line bg-paper px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted">
            <div className="md:col-span-3">Aşama</div>
            <div className="md:col-span-4 hidden md:block">
              Tek Tek Üretici Aramak
            </div>
            <div className="md:col-span-5 hidden md:block text-accent">
              {BRAND_NAME} İle Çalışmak
            </div>
          </div>

          <div className="divide-y divide-line">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.topic}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-6 items-start"
              >
                <div className="md:col-span-3 font-display text-xl text-ink">
                  {row.topic}
                </div>
                <div className="md:col-span-4 flex items-start gap-2.5 text-sm text-muted">
                  <X className="w-4 h-4 text-red-700/70 shrink-0 mt-0.5" />
                  <span>{row.manual}</span>
                </div>
                <div className="md:col-span-5 flex items-start gap-2.5 text-sm font-medium text-ink">
                  <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>{row.agency}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const PACKAGES: {
  pkg: VideoPackage;
  title: string;
  subtitle: string;
  priceRange: string;
  featured?: boolean;
  items: string[];
}[] = [
  {
    pkg: "1 Video (Test)",
    title: "Tekli Test Çekimi",
    subtitle: "İlk kez UGC deneyecek markalar için hızlı başlangıç.",
    priceRange: "1.650 – 2.800 ₺",
    items: [
      "1 yerli üretici ile 1 dikey video",
      "3 farklı açılış kancası (Hook A/B/C)",
      "Altyazılı + temiz + ham dosya teslimi",
      "Süresiz Meta & TikTok reklam hakkı",
    ],
  },
  {
    pkg: "3 Video Paketi (Önerilen)",
    title: "3’lü Test Paketi",
    subtitle: "Reklam setlerinde kazanan kreatifi bulmak için ideal.",
    priceRange: "5.400 – 7.500 ₺",
    featured: true,
    items: [
      "3 farklı üretici veya 3 farklı açı",
      "Toplam 9 kanca varyasyonu",
      "48–72 saatte kurgulu teslim",
      "1 tur ücretsiz revize + süresiz lisans",
    ],
  },
  {
    pkg: "5 Video Paketi",
    title: "Büyüme & Ölçek Paketi",
    subtitle: "Haftalık kreatif yorgunluğunu yenmek isteyen ekipler için.",
    priceRange: "9.000 – 12.200 ₺",
    items: [
      "5 video + 15 kanca varyasyonu",
      "Kargo ve seeding takibi ajans tarafından",
      "Öncelikli kurgu & ham görüntü arşivi",
      "%10 paket avantajı + süresiz lisans",
    ],
  },
];

export function AgencyPackages({
  onSelectPackage,
}: {
  onSelectPackage: (pkg: VideoPackage) => void;
}) {
  return (
    <section
      id="paketler"
      className="bg-bone border-b border-line py-24 sm:py-32 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-muted mb-3">Kapsam ve Paketler</p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] tracking-[-0.02em] text-ink">
            Gizli ücret yok,{" "}
            <em className="italic text-accent">açık</em> prodüksiyon kapsamı.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PACKAGES.map((p) => (
            <div
              key={p.pkg}
              className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-8 border transition-transform duration-200 hover:-translate-y-0.5 ${
                p.featured
                  ? "bg-ink text-bone border-ink"
                  : "bg-paper text-ink border-line"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      p.featured ? "text-[#b9cdb4]" : "text-accent"
                    }`}
                  >
                    {p.pkg}
                  </span>
                </div>
                <h3 className="font-display text-3xl leading-tight">
                  {p.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    p.featured ? "text-bone/75" : "text-muted"
                  }`}
                >
                  {p.subtitle}
                </p>
                <p className="font-display text-3xl pt-2 tabular-nums">
                  {p.priceRange}
                </p>

                <ul
                  className={`space-y-2.5 pt-4 border-t text-sm ${
                    p.featured
                      ? "border-bone/15 text-bone/85"
                      : "border-line text-muted"
                  }`}
                >
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          p.featured ? "text-[#b9cdb4]" : "text-accent"
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(p.pkg)}
                className={`min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                  p.featured
                    ? "bg-bone text-ink hover:bg-white"
                    : "bg-ink text-bone hover:bg-accent"
                }`}
              >
                Bu Paketle Üretici Seç
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
