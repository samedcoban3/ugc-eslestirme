"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const STEPS = [
  {
    title: "Brief'inizi bırakın",
    body: "Sektör, platform ve bütçenizi seçin; isterseniz ürününüzü bir iki cümleyle anlatın.",
  },
  {
    title: "Üreticileri puanlarız",
    body: "Niş, video tarzı, platform, bütçe ve teslim süresi uyumuna göre onaylı üreticileri sıralarız.",
  },
  {
    title: "48 saat içinde dönüş yaparız",
    body: "Uygun üreticileri fiyatlarıyla birlikte size iletir, seçiminize göre ilerleriz.",
  },
];

const PHOTOS = [
  "/photos/assets/img/photo-f186234749-960.jpg",
  "/photos/assets/img/photo-f194185160-960.jpg",
  "/photos/assets/img/photo-f197345488-960.jpg",
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Başlangıç gizliliği yalnızca JS çalışınca devreye girer; JS yoksa her şey görünür.
    el.dataset.armed = "true";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.seen = "true";
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="nasil" aria-label="Nasıl çalışır" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div ref={ref} className="reveal">
          <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">
            Nasıl <em>çalışır?</em>
          </h2>
          <ol className="mt-10 space-y-8">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="step flex gap-5"
                style={{ "--i": i } as React.CSSProperties}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-sm font-semibold text-ink">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl leading-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-base leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="group relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl">
            <Image
              src={PHOTOS[0]}
              alt=""
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          {PHOTOS.slice(1).map((src) => (
            <div
              key={src}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 1024px) 240px, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
