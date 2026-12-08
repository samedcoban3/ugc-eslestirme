"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { n: "01", title: "Brief ve kadro", desc: "Ürünü anlatırsınız, uyumlu üreticileri açık fiyatlarıyla seçersiniz." },
  { n: "02", title: "3 kanca senaryosu", desc: "2 saat içinde üç farklı açılış cümlesi ve çekim akışı." },
  { n: "03", title: "Onay ve çekim", desc: "Ürün üreticiye gider, çekim ve kurgu 48–72 saatte biter." },
  { n: "04", title: "Teslim", desc: "Altyazılı, temiz ve ham dosyalar, reklam hakkıyla." },
];

const MESSAGES: { from: "brand" | "studio"; time: string; text: string }[] = [
  { from: "brand", time: "14:02", text: "Cilt serumu için 3 video lazım, TikTok'ta yayınlayacağız." },
  { from: "studio", time: "14:03", text: "Niş ve platforma göre 4 üretici seçtik. Fiyatlar video başına açık, istediğini işaretle." },
  { from: "studio", time: "16:02", text: "3 kanca senaryosu hazır: soru, itiraz, sonuç. Birini seç ya da üçünü de çektir." },
  { from: "brand", time: "16:10", text: "Üçünü de çekelim." },
  { from: "studio", time: "16:11", text: "Ürün üreticiye yola çıkıyor. Çekim ve kurgu 48–72 saat." },
  { from: "studio", time: "Cuma", text: "Teslim edildi: altyazılı, temiz ve ham dosyalar. Reklam hakkı dahil." },
];

// message index -> active step index
const MSG_STEP = [0, 0, 1, 2, 2, 3];

export function ProcessChat({ id }: { id?: string }) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const section = sectionRef.current;
        if (!section) return;

        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=170%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });

        gsap.set(".dm-step", { opacity: 0.28 });
        gsap.set(".dm-step-0", { opacity: 1 });

        // The first message is already on screen when the section pins.
        MESSAGES.forEach((_, i) => {
          if (i === 0) return;
          const t = i - 1;
          tl.fromTo(
            `.dm-msg-${i}`,
            { autoAlpha: 0, y: 22, scale: 0.97 },
            { autoAlpha: 1, y: 0, scale: 1, duration: 0.6 },
            t
          );
          if (MSG_STEP[i] !== MSG_STEP[i - 1]) {
            tl.to(`.dm-step-${MSG_STEP[i]}`, { opacity: 1, duration: 0.4 }, t);
            tl.to(`.dm-step-${MSG_STEP[i - 1]}`, { opacity: 0.45, duration: 0.4 }, t);
          }
        });

        tl.fromTo(
          ".dm-rail",
          { scaleY: 0.12 },
          { scaleY: 1, ease: "none", duration: MESSAGES.length - 1 },
          0
        );
        tl.to({}, { duration: 0.8 });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label="Süreç"
      className="relative bg-ink text-bone lg:h-screen flex items-center py-24 lg:py-0 scroll-mt-16"
    >
      <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
        <div className="lg:col-span-6 space-y-9">
          <div>
            <p className="text-sm font-medium text-bone/60 mb-4">Süreç</p>
            <h2 className="font-display text-5xl sm:text-6xl leading-[1] tracking-[-0.025em]">
              Bir mesajlaşma
              <br />
              kadar <em className="italic text-[#b9cdb4]">kısa.</em>
            </h2>
          </div>

          <ol className="relative pl-6 space-y-6">
            <span
              aria-hidden="true"
              className="absolute left-0 top-1 bottom-1 w-px bg-bone/15"
            >
              <span className="dm-rail block h-full w-full origin-top bg-[#b9cdb4] lg:scale-y-[0.12]" />
            </span>
            {STEPS.map((s, i) => (
              <li key={s.n} className={`dm-step dm-step-${i}`}>
                <p className="text-xs font-medium text-[#b9cdb4] tabular-nums">
                  {s.n}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl mt-0.5">
                  {s.title}
                </h3>
                <p className="text-sm text-bone/65 mt-1 max-w-sm leading-relaxed">
                  {s.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-6">
          <div className="max-w-md lg:ml-auto rounded-[2rem] bg-[#26211c] border border-bone/10 p-5 sm:p-6">
            <div className="flex items-center gap-3 pb-4 mb-4 border-b border-bone/10">
              <span className="w-10 h-10 rounded-full bg-accent text-bone flex items-center justify-center font-display text-xl">
                A
              </span>
              <div>
                <p className="text-sm font-semibold leading-tight">Ajans Stüdyo</p>
                <p className="text-xs text-bone/55">Genelde 2 saatte yanıtlar</p>
              </div>
            </div>

            <ol className="space-y-3">
              {MESSAGES.map((m, i) => (
                <li
                  key={i}
                  className={`dm-msg-${i} flex ${
                    m.from === "brand" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.from === "brand"
                        ? "bg-bone text-ink rounded-br-md"
                        : "bg-[#37302a] text-bone rounded-bl-md"
                    }`}
                  >
                    <p>{m.text}</p>
                    <span
                      className={`block mt-1 text-[10px] ${
                        m.from === "brand" ? "text-ink/50" : "text-bone/45"
                      }`}
                    >
                      {m.time}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
