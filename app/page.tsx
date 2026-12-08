"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import {
  AgencyPackages,
  ComparisonSection,
  HookLab,
} from "@/components/AgencyDeepDive";
import {
  FaqAndFooter,
  ScrollStatement,
  ServicesList,
} from "@/components/AgencySections";
import { BriefBuilder } from "@/components/BriefBuilder";
import { CreatorApplyModal } from "@/components/CreatorApplyModal";
import { CreatorCard } from "@/components/CreatorCard";
import { Hero } from "@/components/Hero";
import { MatchModal } from "@/components/MatchModal";
import { ProcessChat } from "@/components/ProcessChat";
import { ReelWall } from "@/components/ReelWall";
import { SelectionBar } from "@/components/SelectionBar";
import { ThreePhoneSpread } from "@/components/ThreePhoneSpread";
import {
  BriefState,
  DEMO_PRESETS,
  MatchedCreator,
  VideoPackage,
} from "@/data/creators";
import { JsonLd } from "@/components/JsonLd";
import { FAQS } from "@/data/faqs";
import { getNichePage } from "@/data/niche-pages";
import { BRAND_NAME } from "@/lib/config";
import { faqLd, organizationLd } from "@/lib/jsonld";
import { track } from "@/lib/track";

type MatchState = "idle" | "loading" | "matched" | "searching" | "error";

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_BRIEF: BriefState = {
  productDescription:
    "Doğal içerikli cilt bakım serumu satıyoruz, TikTok ve Reels için dönüşüm odaklı video lazım.",
  niche: "Kozmetik & Bakım",
  styles: ["Kanca + Problem/Çözüm", "Kullanıcı Deneyimi (Testimonial)"],
  platform: "TikTok",
  videoPackage: "3 Video Paketi (Önerilen)",
  budgetMin: 1500,
  budgetMax: 3000,
};

export default function HomePage() {
  const [brief, setBrief] = useState<BriefState>(DEFAULT_BRIEF);
  const [activePresetId, setActivePresetId] = useState<string | null>(
    "cosmetics"
  );
  const [committedBrief, setCommittedBrief] =
    useState<BriefState>(DEFAULT_BRIEF);
  const [hasMatchedOnce, setHasMatchedOnce] = useState(false);
  const [matchState, setMatchState] = useState<MatchState>("idle");
  const [matchedCreators, setMatchedCreators] = useState<MatchedCreator[]>([]);
  const startedTracked = useRef(false);
  const [showAll, setShowAll] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isApplyOpen, setIsApplyOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const matcherRef = useRef<HTMLElement | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);

  const visibleCreators = showAll
    ? matchedCreators
    : matchedCreators.slice(0, 4);
  const remainingCount = Math.max(0, matchedCreators.length - 4);
  const selectedCreators = useMemo(
    () => matchedCreators.filter((c) => selectedIds.includes(c.id)),
    [matchedCreators, selectedIds]
  );

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("niche");
    const page = slug ? getNichePage(slug) : undefined;
    if (!page) return;
    // Tek seferlik senkron: ?niche= adres parametresi ilk açılışta brief'e yansır.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBrief((b) => ({ ...b, niche: page.niche }));
    setActivePresetId(null);
    const t = setTimeout(
      () => matcherRef.current?.scrollIntoView({ block: "start" }),
      300
    );
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let hidden = false;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const shouldHide = self.direction === 1 && self.scroll() > 240;
        if (shouldHide !== hidden) {
          hidden = shouldHide;
          gsap.to(header, {
            yPercent: shouldHide ? -100 : 0,
            duration: 0.35,
            ease: "power2.out",
            overwrite: true,
          });
        }
      },
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => st.kill();
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".gsap-creator-card", {
        y: 14,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, resultsRef);
    return () => ctx.revert();
  }, [committedBrief, showAll]);

  const openApply = () => {
    track("creator_apply_opened");
    setIsApplyOpen(true);
  };

  const scrollToMatcher = () =>
    matcherRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const scrollToFormats = () =>
    document
      .getElementById("formatlar")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

  const runMatch = async (next: BriefState) => {
    setCommittedBrief(next);
    setHasMatchedOnce(true);
    setShowAll(false);
    setMatchState("loading");
    try {
      const res = await fetch("/api/match", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(next),
      });
      if (!res.ok) throw new Error("match failed");
      const data = (await res.json()) as {
        status: "matched" | "searching";
        creators: MatchedCreator[];
      };
      setMatchedCreators(data.creators);
      setMatchState(data.status);
    } catch {
      setMatchedCreators([]);
      setMatchState("error");
    }
  };

  const handleBriefChange = (next: BriefState) => {
    if (!startedTracked.current) {
      startedTracked.current = true;
      track("brief_started");
    }
    setBrief(next);
    setActivePresetId(null);
  };

  const handleSelectPreset = (presetId: string) => {
    const preset = DEMO_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setBrief(preset.brief);
    setActivePresetId(preset.id);
    void runMatch(preset.brief);
  };

  const handleMatchSubmit = () => {
    void runMatch(brief);
    setTimeout(
      () =>
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      60
    );
  };

  const toggleSelectCreator = (id: string) =>
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const selectTopThree = () =>
    setSelectedIds(matchedCreators.slice(0, 3).map((c) => c.id));

  const handlePackageSelect = (pkg: VideoPackage) => {
    const next = { ...brief, videoPackage: pkg };
    setBrief(next);
    setActivePresetId(null);
    void runMatch(next);
    scrollToMatcher();
  };

  return (
    <div className="min-h-screen flex flex-col bg-bone text-ink">
      <JsonLd data={organizationLd()} />
      <JsonLd data={faqLd(FAQS)} />
      <header ref={headerRef} className="sticky top-0 z-40 bg-bone/90 backdrop-blur-md border-b border-line">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#" className="font-display text-2xl text-ink">
            {BRAND_NAME}
          </a>

          <nav
            aria-label="Ana menü"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-muted"
          >
            <a href="#formatlar" className="hover:text-ink transition-colors">
              Formatlar
            </a>
            <a href="#kanca-lab" className="hover:text-ink transition-colors">
              Kanca Lab
            </a>
            <a href="#paketler" className="hover:text-ink transition-colors">
              Paketler
            </a>
            <a href="#surec" className="hover:text-ink transition-colors">
              Süreç
            </a>
            <a href="#eslesme" className="hover:text-ink transition-colors">
              Eşleşme
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openApply}
              className="inline-flex min-h-[44px] items-center px-3 sm:px-4 py-2 rounded-full border border-line text-xs sm:text-sm font-medium text-ink hover:border-ink transition-colors cursor-pointer"
            >
              Üretici Ol
            </button>
            <button
              type="button"
              onClick={scrollToMatcher}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent active:scale-[0.98] transition-all cursor-pointer"
            >
              Brief Başlat
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main id="icerik" className="flex-1">
        <Hero
          onStartMatching={scrollToMatcher}
          onJumpToFormats={scrollToFormats}
          onApplyAsCreator={openApply}
        />

        <ThreePhoneSpread />

        <ReelWall id="formatlar" />

        <ScrollStatement />

        <HookLab />

        <ComparisonSection />

        <ServicesList />

        <AgencyPackages onSelectPackage={handlePackageSelect} />

        <ProcessChat id="surec" />

        <section
          id="eslesme"
          ref={matcherRef}
          aria-label="Üretici eşleştirme"
          className="bg-bone py-24 sm:py-32 scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-medium text-muted mb-3">Eşleşme</p>
              <h2 className="font-display text-4xl sm:text-6xl leading-[1.03] tracking-[-0.02em] text-ink">
                Markanıza uyan <em className="italic text-accent">üreticiyi</em> seçin.
              </h2>
              <p className="mt-4 text-base text-muted leading-relaxed">
                Ürününüzü anlatın, nişi, platformu ve bütçeyi işaretleyin.
                Onaylı üreticiler arasından en uyumlu olanları açık
                fiyatlarıyla gösterelim.
              </p>
            </div>

            <BriefBuilder
              brief={brief}
              activePresetId={activePresetId}
              onChange={handleBriefChange}
              onSelectPreset={handleSelectPreset}
              onSubmit={handleMatchSubmit}
              hasMatchedOnce={hasMatchedOnce}
            />

            <div ref={resultsRef} className="mt-16 scroll-mt-20">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-sm font-medium text-accent mb-1">
                    {hasMatchedOnce
                      ? "Briefinize göre güncellendi"
                      : "Brief'inizi doldurun, eşleşmeleri görün"}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl text-ink">
                    {committedBrief.niche} · {committedBrief.platform}
                  </h3>
                </div>
                {matchState === "matched" && (
                  <button
                    type="button"
                    onClick={selectTopThree}
                    className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-line text-sm font-semibold text-ink hover:border-ink transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    Önerilen 3’lü Paketi Seç
                  </button>
                )}
              </div>

              {matchState === "loading" && (
                <p role="status" className="text-sm text-muted py-10">
                  Üreticiler eşleştiriliyor...
                </p>
              )}

              {matchState === "error" && (
                <div role="alert" className="rounded-2xl border border-line bg-paper p-6 text-sm">
                  <p className="font-semibold text-ink">Eşleşmeler şu an yüklenemedi.</p>
                  <button
                    type="button"
                    onClick={() => void runMatch(committedBrief)}
                    className="mt-3 min-h-[44px] px-5 rounded-full border border-line font-semibold hover:border-ink cursor-pointer"
                  >
                    Tekrar Dene
                  </button>
                </div>
              )}

              {matchState === "searching" && (
                <div className="rounded-2xl border border-line bg-paper p-6 sm:p-8 max-w-2xl">
                  <h4 className="font-display text-2xl text-ink">
                    Sizin için üretici arıyoruz.
                  </h4>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    Bu brief&apos;e tam uyan onaylı üreticiyi şu an listeleyemiyoruz.
                    Talebinizi bırakın, uygun üreticileri bulup size dönelim.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="mt-5 min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Talebimi Gönder
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {matchState === "matched" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {visibleCreators.map((creator) => (
                    <div key={creator.id} className="gsap-creator-card flex">
                      <CreatorCard
                        creator={creator}
                        isSelected={selectedIds.includes(creator.id)}
                        onToggleSelect={toggleSelectCreator}
                      />
                    </div>
                  ))}
                </div>
              )}

              {matchState === "matched" && remainingCount > 0 && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAll((p) => !p)}
                    className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-full border border-line text-sm font-semibold text-ink hover:border-ink transition-colors cursor-pointer"
                  >
                    {showAll ? (
                      <>
                        İlk 4 Eşleşmeye Dön
                        <ChevronUp className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        Tüm Eşleşmeleri Gör ({remainingCount})
                        <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section
          aria-label="Üretici başvurusu"
          className="bg-bone border-t border-line py-16 sm:py-20"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl sm:text-4xl text-ink">
                UGC üreticisi misiniz?
              </h2>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Ücretsiz profilinizi açın; markaların brieflerinde öne çıkın.
                Üyelik ücretsizdir.
              </p>
            </div>
            <button
              type="button"
              onClick={openApply}
              className="min-h-[52px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-ink text-bone text-sm font-semibold hover:bg-accent active:scale-[0.98] transition-all cursor-pointer shrink-0"
            >
              Ücretsiz Profil Aç
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        <FaqAndFooter onStartMatching={scrollToMatcher} />
      </main>

      <SelectionBar
        selectedCreators={selectedCreators}
        videoPackage={committedBrief.videoPackage}
        onOpenModal={() => setIsModalOpen(true)}
        onClear={() => setSelectedIds([])}
      />

      <MatchModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedCreators={selectedCreators}
        brief={committedBrief}
      />

      <CreatorApplyModal
        isOpen={isApplyOpen}
        onClose={() => setIsApplyOpen(false)}
      />
    </div>
  );
}

