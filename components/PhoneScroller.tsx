"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Clip {
  src: string;
  title: string;
  body: string;
}

// Mixkit "Free License" stok görüntüleri; gerçek üretici videosu değildir.
const CLIPS: Clip[] = [
  {
    src: "/videos/ugc-1.mp4",
    title: "Bakım rutini",
    body: "Ürün, günlük rutinin içinde doğal bir şekilde gösterilir.",
  },
  {
    src: "/videos/ugc-2.mp4",
    title: "Ürün gösterimi",
    body: "Kameraya bakıp ürünü anlatan, güven veren kısa videolar.",
  },
  {
    src: "/videos/ugc-3.mp4",
    title: "Deneme anı",
    body: "Gerçek kullanım, gerçek tepki; reklam gibi durmaz.",
  },
  {
    src: "/videos/ugc-4.mp4",
    title: "Çekim hazırlığı",
    body: "Telefon, ışık, tek çekim: üreticiler bu kadar sade çalışır.",
  },
  {
    src: "/videos/ugc-5.mp4",
    title: "Anlatımlı video",
    body: "Adım adım gösterip anlatan, izleyiciyi tutan içerik.",
  },
];

export function PhoneScroller({ refreshKey }: { refreshKey?: string }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  // Aktif klip değişince yalnızca onu oynat, diğerlerini durdur.
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && !reduced) {
        void v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [active, reduced]);

  // Üstteki içerik (sonuç alanı) değişince sabitleme noktalarını yeniden hesapla.
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 1200);
    return () => window.clearTimeout(id);
  }, [refreshKey]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    gsap.registerPlugin(ScrollTrigger);
    const last = CLIPS.length - 1;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      setReduced(false);
      const tween = gsap.to(track, {
        yPercent: -(last / CLIPS.length) * 100,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * CLIPS.length * 0.8}`,
          pin: true,
          scrub: 0.6,
          snap: { snapTo: 1 / last, duration: 0.35, ease: "power1.inOut" },
          onUpdate: (self) =>
            setActive(Math.min(last, Math.round(self.progress * last))),
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      setReduced(true);
    });

    return () => mm.revert();
  }, []);

  // GSAP sabitleme sırasında bölümü bir "pin-spacer" içine taşır. React'in referans aldığı düğüm
  // yerinde kalsın diye bölümü kendi sarmalayıcısına koyuyoruz; aksi halde üstteki bölüm değişince
  // insertBefore hatasıyla sayfa çöker.
  return (
    <div>
      <section
        ref={sectionRef}
        id="ornekler"
        aria-label="UGC video örnekleri"
        className="relative flex min-h-[100svh] items-center overflow-hidden bg-accent-soft py-16"
      >
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">
              UGC böyle <em>görünür</em>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted lg:mx-0">
              Telefonla çekilmiş, doğal, reklam gibi durmayan kısa videolar.
              Aşağı kaydırdıkça sıradaki örneğe geçer. Örnek görüntülerdir.
            </p>

            <ol className="mt-8 hidden space-y-3 lg:block">
              {CLIPS.map((clip, i) => (
                <li
                  key={clip.src}
                  className={`flex gap-4 transition-opacity duration-300 ${
                    i === active ? "opacity-100" : "opacity-35"
                  }`}
                >
                  <span className="mt-0.5 w-6 text-sm font-semibold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-ink">
                      {clip.title}
                    </h3>
                    {i === active && (
                      <p className="mt-1 max-w-sm text-sm text-muted">
                        {clip.body}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 lg:hidden" aria-live="polite">
              <p className="font-display text-xl text-ink">
                {String(active + 1).padStart(2, "0")} · {CLIPS[active].title}
              </p>
              <p className="mx-auto mt-1 max-w-xs text-sm text-muted">
                {CLIPS[active].body}
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <div
              className="relative w-[165px] rounded-[2.2rem] bg-ink p-1.5 shadow-[0_24px_60px_rgba(14,47,51,0.25)] sm:w-[220px] sm:rounded-[2.6rem] sm:p-2 lg:w-[250px]"
              aria-hidden="true"
            >
              <span className="absolute -left-[3px] top-24 h-10 w-[3px] rounded-l bg-ink" />
              <span className="absolute -right-[3px] top-32 h-14 w-[3px] rounded-r bg-ink" />
              <div className="relative aspect-[9/19] overflow-hidden rounded-[2.1rem] bg-black">
                <div
                  ref={trackRef}
                  className="w-full will-change-transform"
                  style={{ height: `${CLIPS.length * 100}%` }}
                >
                  {CLIPS.map((clip, i) => (
                    <video
                      key={clip.src}
                      ref={(el) => {
                        videoRefs.current[i] = el;
                      }}
                      src={clip.src}
                      muted
                      loop
                      playsInline
                      preload={i === 0 ? "auto" : "metadata"}
                      className="block w-full object-cover"
                      style={{ height: `${100 / CLIPS.length}%` }}
                    />
                  ))}
                </div>
                <span className="absolute left-1/2 top-2.5 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
