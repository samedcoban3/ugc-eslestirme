"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const REELS: {
  img: string;
  alt: string;
  format: string;
  niche: string;
  duration: string;
  handle: string;
  hook: string;
}[] = [
  {
    img: "/photos/assets/img/photo-f194185160-960.jpg",
    alt: "Cilt bakım serumu uygulayan UGC üreticisi",
    format: "Problem / Çözüm",
    niche: "Kozmetik",
    duration: "0:28",
    handle: "@selin.ugc",
    hook: "Sabahları cildin mat uyanıyorsa şu 2 adımı ters yapıyorsun.",
  },
  {
    img: "/photos/assets/img/photo-f197345488-960.jpg",
    alt: "Laptop ve telefon ile uygulama inceleyen üretici",
    format: "Ekran + Yüz",
    niche: "Uygulama",
    duration: "0:32",
    handle: "@keremdigital",
    hook: "Ay sonu faturayı Excel'de kesiyorsan bu 20 saniyeyi izle.",
  },
  {
    img: "/photos/assets/img/photo-f82684008-960.jpg",
    alt: "Soğuk kahve bardağı tutan üretici",
    format: "İlk Tepki",
    niche: "Gıda & İçecek",
    duration: "0:24",
    handle: "@defneunbox",
    hook: "Şeker ilavesiz deyince tadı yavan olur sanmıştım.",
  },
  {
    img: "/photos/assets/img/photo-f186234749-960.jpg",
    alt: "Açık havada telefonla çekim yapan üretici",
    format: "Kutu Açılımı",
    niche: "E-ticaret",
    duration: "0:23",
    handle: "@deniz.reels",
    hook: "Bu kutudan çıkan 3 parça neden hep stokta yok, şimdi anladım.",
  },
  {
    img: "/photos/assets/img/photo-f141133109-960.jpg",
    alt: "Kafe masasında soğuk kahve sunumu",
    format: "Mekân POV",
    niche: "Yerel İşletme",
    duration: "0:27",
    handle: "@caner.local",
    hook: "İzmir'de randevu bulmak zor olan o yeri baştan sona denedim.",
  },
  {
    img: "/photos/assets/img/photo-f194185160-960.jpg",
    alt: "Ürün dokusunu test eden üretici",
    format: "Karşılaştırma",
    niche: "Bakım & Yaşam",
    duration: "0:26",
    handle: "@mert.creates",
    hook: "Pahalı markayla yan yana koydum: yarı fiyatına aynı kalite.",
  },
];

export function ReelWall({ id }: { id?: string }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const section = sectionRef.current;
        const scroller = scrollerRef.current;
        const track = trackRef.current;
        if (!section || !scroller || !track) return;

        gsap.set(scroller, { overflowX: "hidden" });

        const distance = () =>
          Math.max(0, track.scrollWidth - scroller.clientWidth);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(track, { x: () => -distance() }, 0);
        tl.to(".reel-progress", { scaleX: 1 }, 0);

        gsap.utils.toArray<HTMLElement>(".reel-scene").forEach((el) => {
          tl.fromTo(
            el,
            { xPercent: 6 },
            { xPercent: -6 },
            0
          );
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label="UGC reklam formatları"
      className="relative bg-ink text-bone lg:h-screen flex flex-col justify-center py-20 lg:py-0 overflow-hidden"
    >
      <div
        ref={scrollerRef}
        className="overflow-x-auto snap-x lg:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div
          ref={trackRef}
          className="flex items-center gap-5 sm:gap-6 w-max px-5 sm:px-8 lg:px-[max(2rem,calc((100vw-72rem)/2+2rem))]"
        >
          <div className="shrink-0 w-[78vw] sm:w-[420px] lg:w-[460px] pr-4 lg:pr-12 snap-start">
            <p className="text-sm font-medium text-bone/60 mb-4">Formatlar</p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1] tracking-[-0.025em]">
              Altı format.
              <br />
              <em className="italic text-[#b9cdb4]">Hepsi dikey.</em>
            </h2>
            <p className="mt-6 text-base text-bone/65 leading-relaxed max-w-sm">
              Sektörünüze göre kurguyu seçiyoruz. Her formatta açılış cümlesini
              ilk 3 saniyeye yazıyoruz.
            </p>
          </div>

          {REELS.map((r) => (
            <article
              key={r.handle}
              className="reel-frame shrink-0 snap-center relative w-[70vw] sm:w-[320px] lg:w-auto lg:h-[66vh] aspect-[9/16] rounded-3xl overflow-hidden bg-ink text-bone"
            >
              <img
                src={r.img}
                alt={r.alt}
                loading="eager"
                decoding="async"
                data-source="stand-in"
                data-subject="stand-in"
                className="reel-scene absolute inset-0 w-full h-full object-cover scale-110"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-ink/35 via-transparent to-ink/90"
              />

              <div className="absolute top-4 left-4 right-4 flex items-start justify-between gap-2 z-10">
                <span className="px-3 py-1 rounded-full bg-paper/92 text-ink text-[11px] font-semibold">
                  {r.format}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ink/85 text-bone text-[11px] font-medium tabular-nums">
                  <Play className="w-2.5 h-2.5 fill-current" />
                  {r.duration}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 px-4 pb-5 pt-20 text-bone z-10">
                <p className="text-[11px] font-medium text-bone/75 mb-1.5">
                  {r.niche} · {r.handle}
                </p>
                <p className="text-sm sm:text-[15px] font-semibold leading-snug">
                  “{r.hook}”
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hidden lg:block absolute bottom-10 left-[max(2rem,calc((100vw-72rem)/2+2rem))] right-[max(2rem,calc((100vw-72rem)/2+2rem))] h-px bg-bone/15"
      >
        <div className="reel-progress h-full origin-left bg-bone scale-x-0" />
      </div>
    </section>
  );
}
