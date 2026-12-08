"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown, Mail, MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FRAME_TONES = [
  "from-[#e8d9c0] to-[#caa983]",
  "from-[#d7dfd1] to-[#a1b59c]",
  "from-[#ecdac9] to-[#cba087]",
  "from-[#dad5cf] to-[#aaa196]",
];

export function frameTone(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return FRAME_TONES[h % FRAME_TONES.length];
}

const STATEMENT_WORDS: { t: string; em?: boolean }[] = [
  { t: "İnsanlar" },
  { t: "logoya" },
  { t: "değil," },
  { t: "kendileri" },
  { t: "gibi" },
  { t: "konuşan" },
  { t: "birine", em: true },
  { t: "güvenir." },
  { t: "Biz" },
  { t: "ürününüzü" },
  { t: "gerçek" },
  { t: "üreticilerin", em: true },
  { t: "ağzından," },
  { t: "ilk" },
  { t: "3" },
  { t: "saniyede" },
  { t: "kaydırmayı" },
  { t: "durduracak" },
  { t: "şekilde" },
  { t: "anlattırıyoruz." },
];

export function ScrollStatement() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gsap-word",
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            end: "bottom 58%",
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Yaklaşımımız"
      className="bg-paper border-b border-line py-32 sm:py-44"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <p className="font-display text-[2.6rem] sm:text-6xl lg:text-[5.4rem] leading-[1.05] tracking-[-0.025em] text-ink">
          {STATEMENT_WORDS.map((w, i) => (
            <React.Fragment key={i}>
              <span
                className={`gsap-word inline-block ${
                  w.em ? "italic text-accent" : ""
                }`}
              >
                {w.t}
              </span>{" "}
            </React.Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}

const SERVICES = [
  {
    n: "01",
    title: "UGC reklam videosu",
    desc: "Meta, TikTok ve Reels akışına doğal oturan, dikey ve satış odaklı videolar.",
    meta: "20–35 sn",
  },
  {
    n: "02",
    title: "Kanca varyasyonları",
    desc: "Aynı video için üç farklı açılış cümlesi. Bütçeyi kazanana yönlendirin.",
    meta: "Videoda 3 kanca",
  },
  {
    n: "03",
    title: "Üretici ve ürün lojistiği",
    desc: "Üretici seçimi, kargo takibi ve revize koordinasyonu bizde.",
    meta: "48–72 saat",
  },
  {
    n: "04",
    title: "Ham dosya ve reklam hakkı",
    desc: "Altyazılı, temiz ve ham dosyalar, süresiz dijital reklam hakkıyla.",
    meta: "1 tur revize",
  },
];

export function ServicesList() {
  const ref = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".svc-line").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: line, start: "top 90%", once: true },
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hizmetler" className="bg-bone py-28 sm:py-36 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="text-sm font-medium text-muted mb-4">Neler yapıyoruz</p>
          <h2 className="font-display text-5xl sm:text-6xl leading-[1] tracking-[-0.025em] text-ink">
            Dört şey,
            <br />
            <em className="italic text-accent">iyi</em> yapılmış.
          </h2>
        </div>

        <ul ref={ref} className="lg:col-span-8">
          {SERVICES.map((s) => (
            <li key={s.n} className="relative group">
              <span
                aria-hidden="true"
                className="svc-line absolute top-0 left-0 right-0 h-px bg-ink/80 origin-left"
              />
              <div className="grid grid-cols-[2.5rem_1fr] sm:grid-cols-[3.5rem_1fr_auto] gap-x-4 gap-y-1 items-baseline py-8 transition-colors group-hover:bg-paper px-1">
                <span className="text-sm text-muted tabular-nums">{s.n}</span>
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl text-ink transition-transform duration-300 group-hover:translate-x-1">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed max-w-lg">
                    {s.desc}
                  </p>
                </div>
                <span className="col-start-2 sm:col-start-3 text-xs font-medium text-accent mt-2 sm:mt-0">
                  {s.meta}
                </span>
              </div>
            </li>
          ))}
          <li aria-hidden="true" className="h-px bg-ink/80" />
        </ul>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: "Reklam kullanım hakkı fiyata dahil mi?",
    a: "Evet. Videolar Meta, TikTok, Instagram ve YouTube Shorts reklamlarında süresiz kullanım hakkıyla gelir. Ek lisans ücreti yok.",
  },
  {
    q: "Ürünümü üreticiye nasıl ulaştırırım?",
    a: "Eşleşme onaylanınca üreticinin kargo bilgisini paylaşıyoruz. Ürün teslim alındığı gün 48–72 saatlik çekim takvimi başlar.",
  },
  {
    q: "Revize hakkım var mı?",
    a: "Her pakette 1 tur ücretsiz revize var: kurgu temposu, altyazı, ekran yazıları ya da seslendirme.",
  },
  {
    q: "Ödeme nasıl ilerliyor?",
    a: "Brief ve eşleşme aşamasında ödeme alınmaz. Müsaitlik ve senaryolar onaylandıktan sonra fatura kesilir ve prodüksiyon başlar.",
  },
];

export function FaqAndFooter({
  onStartMatching,
}: {
  onStartMatching: () => void;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".cta-line", {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.12,
        ease: "expo.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 70%",
          once: true,
        },
      });
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section id="sss" className="bg-paper py-28 sm:py-36 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-6">
            <p className="text-sm font-medium text-muted">Sık sorulanlar</p>
            <h2 className="font-display text-5xl sm:text-6xl leading-[1] tracking-[-0.025em] text-ink">
              Aklınıza
              <br />
              takılan.
            </h2>
          </div>

          <div className="lg:col-span-8 border-t border-ink/80">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="min-h-[64px] w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <span className="font-display text-2xl sm:text-3xl text-ink">
                      {f.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-accent shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-7 text-base text-muted leading-relaxed max-w-2xl">
                      {f.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer
        ref={footerRef}
        className="bg-ink text-bone pt-28 pb-28 sm:pb-16"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <h2 className="font-display text-[3.2rem] sm:text-[6rem] lg:text-[8rem] leading-[0.98] tracking-[-0.03em]">
            <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <span className="cta-line block">Bir sonraki</span>
            </span>
            <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <span className="cta-line block">reklamınızı</span>
            </span>
            <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <span className="cta-line block italic text-[#b9cdb4]">
                birlikte çekelim.
              </span>
            </span>
          </h2>

          <button
            type="button"
            onClick={onStartMatching}
            className="mt-12 min-h-[56px] inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-bone text-ink text-base font-semibold hover:bg-white active:scale-[0.98] transition-all cursor-pointer"
          >
            Brief Başlat
            <ArrowRight className="w-5 h-5" />
          </button>

          <div className="mt-20 pt-8 border-t border-bone/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-sm text-bone/70">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-display text-2xl text-bone">Ajans Adı</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                Moda Caddesi, Kadıköy / İstanbul
              </span>
              <a
                href="mailto:merhaba@ajans.example"
                className="inline-flex items-center gap-1.5 hover:text-bone"
              >
                <Mail className="w-4 h-4" />
                merhaba@ajans.example
              </a>
            </div>
            <nav aria-label="Alt menü" className="flex items-center gap-6">
              <a href="#formatlar" className="py-2 hover:text-bone">
                Formatlar
              </a>
              <a href="#hizmetler" className="py-2 hover:text-bone">
                Hizmetler
              </a>
              <a href="#surec" className="py-2 hover:text-bone">
                Süreç
              </a>
              <a href="#eslesme" className="py-2 hover:text-bone">
                Eşleşme
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
