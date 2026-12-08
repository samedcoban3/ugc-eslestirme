"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SPREAD_PHONES = [
  {
    id: "left",
    role: "left",
    img: "/photos/assets/img/photo-f194185160-960.jpg",
    alt: "Cilt bakım serumu uygulayan UGC üreticisi elleri",
    tag: "Kanca 01 • Kozmetik",
    duration: "0:28",
    handle: "@selin.ugc",
    hook: "“Sabahları cildin mat uyanıyorsa şu 2 adımı ters yapıyorsun.”",
  },
  {
    id: "center",
    role: "center",
    img: "/photos/assets/img/photo-f197345488-960.jpg",
    alt: "Masa başında mobil uygulama ve laptop kullanan üretici",
    tag: "Kanca 02 • Uygulama & SaaS",
    duration: "0:32",
    handle: "@keremdigital",
    hook: "“Ay sonu faturayı Excel'de kesiyorsan bu 20 saniyeyi izle.”",
  },
  {
    id: "right",
    role: "right",
    img: "/photos/assets/img/photo-f82684008-960.jpg",
    alt: "Gün batımında soğuk kahve tutan UGC üreticisi",
    tag: "Kanca 03 • Gıda & İçecek",
    duration: "0:24",
    handle: "@defneunbox",
    hook: "“Şeker ilavesiz deyince tadı yavan olur sanmıştım.”",
  },
];

export function ThreePhoneSpread() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const section = sectionRef.current;
        if (!section) return;

        // Start all 3 phones stacked at center
        gsap.set(".spread-phone-left", {
          xPercent: 0,
          rotate: -5,
          scale: 0.92,
          zIndex: 10,
        });
        gsap.set(".spread-phone-center", {
          xPercent: 0,
          rotate: 0,
          scale: 1,
          zIndex: 30,
        });
        gsap.set(".spread-phone-right", {
          xPercent: 0,
          rotate: 5,
          scale: 0.92,
          zIndex: 20,
        });

        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=140%",
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
          },
        });

        tl.to(
          ".spread-phone-left",
          { xPercent: -112, rotate: -3, scale: 0.96 },
          0
        )
          .to(
            ".spread-phone-right",
            { xPercent: 112, rotate: 3, scale: 0.96 },
            0
          )
          .to(
            ".spread-phone-center",
            { y: -10, scale: 1.03 },
            0
          )
          .fromTo(
            ".spread-caption",
            { opacity: 0.45, y: 12 },
            { opacity: 1, y: 0 },
            0.1
          );
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Üçlü UGC video vitrini"
      className="bg-paper border-y border-line lg:h-screen flex flex-col justify-center py-20 lg:py-0 overflow-hidden"
    >
      <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 flex flex-col items-center">
        {/* Header */}
        <div className="text-center max-w-xl mb-10 lg:mb-12">
          <p className="text-sm font-medium text-muted mb-2">
            Tek brief, üç farklı kreatif
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.03] tracking-[-0.025em] text-ink">
            Kaydırdıkça açılan{" "}
            <em className="italic text-accent">üç ayrı</em> bakış açısı.
          </h2>
        </div>

        {/* Desktop: Centered stack that fans out left/center/right on scroll */}
        <div className="hidden lg:flex relative w-full h-[520px] items-center justify-center">
          {SPREAD_PHONES.map((phone) => (
            <article
              key={phone.id}
              className={`spread-phone-${phone.role} absolute w-[275px] aspect-[9/16] rounded-[2.2rem] bg-ink p-2 shadow-[0_24px_60px_rgba(28,24,20,0.26)]`}
            >
              <div className="relative w-full h-full rounded-[1.75rem] overflow-hidden bg-ink">
                <img
                  src={phone.img}
                  alt={phone.alt}
                  loading="eager"
                  decoding="async"
                  data-source="stand-in"
                  data-subject="stand-in"
                  className="w-full h-full object-cover"
                />

                {/* Top pill + time */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                  <span className="px-2.5 py-1 rounded-full bg-paper/92 text-ink text-[10px] font-semibold">
                    {phone.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-ink/85 text-bone text-[10px] font-medium tabular-nums">
                    <Play className="w-2.5 h-2.5 fill-current" />
                    {phone.duration}
                  </span>
                </div>

                {/* Bottom Hook Scrim */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 via-ink/65 to-transparent pt-16 pb-4 px-4 text-bone">
                  <span className="block text-[11px] text-bone/75 mb-1">
                    {phone.handle}
                  </span>
                  <p className="text-xs font-medium leading-snug">
                    {phone.hook}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile / Tablet: Clean horizontal scroll or 3-col row */}
        <div className="flex lg:hidden w-full gap-4 overflow-x-auto snap-x pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {SPREAD_PHONES.map((phone) => (
            <article
              key={phone.id}
              className="shrink-0 snap-center w-[68vw] sm:w-[250px] aspect-[9/16] rounded-[2rem] bg-ink p-2 shadow-lg"
            >
              <div className="relative w-full h-full rounded-[1.55rem] overflow-hidden bg-ink">
                <img
                  src={phone.img}
                  alt={phone.alt}
                  loading="lazy"
                  decoding="async"
                  data-source="stand-in"
                  data-subject="stand-in"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-paper/92 text-ink text-[10px] font-semibold">
                    {phone.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-ink/85 text-bone text-[10px] font-medium tabular-nums">
                    <Play className="w-2.5 h-2.5 fill-current" />
                    {phone.duration}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 via-ink/65 to-transparent pt-14 pb-4 px-3.5 text-bone">
                  <span className="block text-[10px] text-bone/75 mb-1">
                    {phone.handle}
                  </span>
                  <p className="text-xs font-medium leading-snug">
                    {phone.hook}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="spread-caption mt-6 lg:mt-8 text-xs sm:text-sm text-muted text-center max-w-md">
          Her pakette aynı ürün için 3 farklı üretici ya da 3 farklı açılış
          kancası ile reklam testlerinizi hızlandırın.
        </p>
      </div>
    </section>
  );
}
