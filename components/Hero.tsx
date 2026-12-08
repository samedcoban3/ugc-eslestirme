"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Heart,
  MessageCircle,
  Pause,
  Play,
  Share2,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ADS: {
  img: string;
  alt: string;
  handle: string;
  initials: string;
  hook: string;
  cta: string;
}[] = [
  {
    img: "/photos/assets/img/photo-f194185160-960.jpg",
    alt: "Cilt bakım serumu uygulayan üretici",
    handle: "@selin.ugc",
    initials: "SK",
    hook: "Sabahları cildin mat uyanıyorsa şu 2 adımı ters yapıyorsun.",
    cta: "Hemen İncele",
  },
  {
    img: "/photos/assets/img/photo-f197345488-960.jpg",
    alt: "Masa başında akıllı telefon ve dizüstü bilgisayar kullanan üretici",
    handle: "@keremdigital",
    initials: "KY",
    hook: "Ay sonu faturayı Excel'de kesiyorsan bu 20 saniyeyi izle.",
    cta: "Ücretsiz Dene",
  },
  {
    img: "/photos/assets/img/photo-f82684008-960.jpg",
    alt: "Soğuk kahve bardağı tutan üretici",
    handle: "@defneunbox",
    initials: "DA",
    hook: "Şeker ilavesiz deyince tadı yavan olur sanmıştım.",
    cta: "Alışverişe Başla",
  },
];

const SLOT = 4.4;

interface HeroProps {
  onStartMatching: () => void;
  onJumpToFormats: () => void;
  onApplyAsCreator: () => void;
}

export function Hero({
  onStartMatching,
  onJumpToFormats,
  onApplyAsCreator,
}: HeroProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hl", {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.12,
        ease: "expo.out",
        clearProps: "transform",
      });
      gsap.from(".hero-fade", {
        y: 18,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        delay: 0.45,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
      gsap.from(".hero-phone", {
        y: 70,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: "expo.out",
        clearProps: "transform,opacity",
      });

      const tl = gsap.timeline({ repeat: -1 });
      tlRef.current = tl;
      tl.set(".ad-bar", { scaleX: 0 }, 0);
      ADS.forEach((_, i) => {
        const at = i * SLOT;
        tl.to(`.ad-layer-${i}`, { opacity: 1, duration: 0.5 }, at);
        tl.fromTo(
          `.ad-bar-${i}`,
          { scaleX: 0 },
          { scaleX: 1, duration: SLOT - 0.4, ease: "none" },
          at
        );
        tl.fromTo(
          `.ad-cap-${i} .w`,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.6,
            stagger: 0.045,
            ease: "power3.out",
          },
          at + 0.35
        );
        tl.fromTo(
          `.ad-cta-${i}`,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
          at + 1.3
        );
        tl.to(`.ad-layer-${i}`, { opacity: 0, duration: 0.4 }, at + SLOT - 0.45);
      });
      tl.set({}, {}, ADS.length * SLOT);

      gsap.to(".hero-phone", {
        yPercent: -7,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, rootRef);

    return () => {
      tlRef.current = null;
      ctx.revert();
    };
  }, []);

  const togglePause = () => {
    const tl = tlRef.current;
    if (!tl) return;
    const next = !tl.paused();
    tl.paused(next);
    setPaused(next);
  };

  return (
    <section
      ref={rootRef}
      data-enter
      className="relative bg-bone min-h-[calc(100svh-4rem)] flex items-center overflow-hidden"
    >
      <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 py-12 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-8">
            <p className="hero-fade text-sm font-medium text-muted">
              Yerli UGC reklam videosu stüdyosu
            </p>

            <h1 className="font-display text-[3.4rem] sm:text-[5rem] lg:text-[6.4rem] leading-[0.98] tracking-[-0.03em] text-ink">
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span className="hl block">Reklam gibi</span>
              </span>
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span className="hl block">durmayan</span>
              </span>
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <span className="hl block italic text-accent">
                  reklam videoları.
                </span>
              </span>
            </h1>

            <p className="hero-fade text-base sm:text-lg text-muted leading-relaxed max-w-md">
              Gerçek üreticilerle çekiyoruz. Her videoda 3 farklı kanca, 48–72
              saatte teslim, reklam hakkı dahil.
            </p>

            <div className="hero-fade flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onStartMatching}
                className="min-h-[52px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent active:scale-[0.98] transition-all cursor-pointer"
              >
                Üretici Eşleştir
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onJumpToFormats}
                className="min-h-[52px] inline-flex items-center justify-center px-7 py-3 rounded-full border border-line text-ink text-sm font-semibold hover:border-ink active:scale-[0.98] transition-all cursor-pointer"
              >
                Formatlara Göz At
              </button>
            </div>

            <button
              type="button"
              onClick={onApplyAsCreator}
              className="hero-fade min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline cursor-pointer self-start"
            >
              Üretici misiniz? Ücretsiz profil açın
              <ArrowRight className="w-4 h-4" />
            </button>

            <dl className="hero-fade grid grid-cols-3 gap-4 pt-7 border-t border-line max-w-lg">
              {[
                ["48–72 sa", "kurgulu teslim"],
                ["3 kanca", "her videoda"],
                ["0 ₺", "üretici üyeliği"],
              ].map(([n, l]) => (
                <div key={n}>
                  <dt className="font-display text-2xl sm:text-3xl text-ink">
                    {n}
                  </dt>
                  <dd className="text-xs text-muted mt-0.5">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center gap-4">
            <div className="hero-phone relative h-[min(calc(100svh-11rem),620px)] min-h-[440px] aspect-[9/16] rounded-[2.6rem] bg-ink p-2.5 shadow-[0_30px_70px_rgba(28,24,20,0.28)]">
              <div className="relative h-full w-full rounded-[2.05rem] overflow-hidden bg-paper">
                {ADS.map((ad, i) => (
                  <div
                    key={ad.handle}
                    className={`ad-layer-${i} absolute inset-0 bg-ink ${
                      i === 0 ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <img
                      src={ad.img}
                      alt={ad.alt}
                      loading="eager"
                      decoding="async"
                      data-source="stand-in"
                      data-subject="stand-in"
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-b from-ink/45 via-transparent to-ink/85"
                    />

                    <div className="absolute top-8 left-4 flex items-center gap-2 z-10">
                      <span className="w-8 h-8 rounded-full bg-paper text-ink flex items-center justify-center font-display text-sm">
                        {ad.initials}
                      </span>
                      <div className="leading-tight">
                        <p className="text-[12px] font-semibold text-bone drop-shadow-xs">
                          {ad.handle}
                        </p>
                        <p className="text-[10px] text-bone/75">Sponsorlu</p>
                      </div>
                    </div>

                    <div
                      className={`ad-cap-${i} absolute left-3 right-14 bottom-[4.6rem] bg-paper/95 text-ink rounded-xl px-3.5 py-2.5 text-[13px] font-semibold leading-snug shadow-sm z-10`}
                    >
                      {ad.hook.split(" ").map((word, wi) => (
                        <span
                          key={wi}
                          className="inline-block overflow-hidden align-bottom mr-[0.28em]"
                        >
                          <span className="w inline-block">{word}</span>
                        </span>
                      ))}
                    </div>

                    <div
                      className={`ad-cta-${i} absolute left-3 right-3 bottom-4 h-11 rounded-full bg-paper text-ink text-[13px] font-semibold flex items-center justify-center gap-1.5 z-10`}
                    >
                      {ad.cta}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                ))}

                <div className="absolute top-3 inset-x-4 flex gap-1.5 z-20">
                  {ADS.map((ad, i) => (
                    <span
                      key={ad.handle}
                      className="h-[3px] flex-1 rounded-full bg-bone/35 overflow-hidden"
                    >
                      <span
                        className={`ad-bar ad-bar-${i} block h-full w-full origin-left bg-bone`}
                        style={{ transform: i === 0 ? undefined : "scaleX(0)" }}
                      />
                    </span>
                  ))}
                </div>

                <div
                  aria-hidden="true"
                  className="absolute right-2.5 bottom-[4.6rem] z-20 flex flex-col gap-3"
                >
                  {[Heart, MessageCircle, Share2].map((Icon, i) => (
                    <span
                      key={i}
                      className="w-9 h-9 rounded-full bg-paper/85 text-ink flex items-center justify-center"
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={togglePause}
              aria-pressed={paused}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 rounded-full text-xs font-medium text-muted hover:text-ink transition-colors cursor-pointer"
            >
              {paused ? (
                <Play className="w-3.5 h-3.5" />
              ) : (
                <Pause className="w-3.5 h-3.5" />
              )}
              {paused ? "Oynat" : "Duraklat"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
