"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CreatorApplyModal } from "@/components/CreatorApplyModal";
import { CreatorBand } from "@/components/CreatorBand";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { JsonLd } from "@/components/JsonLd";
import { MatchModal } from "@/components/MatchModal";
import { MatchSection, type MatchState } from "@/components/MatchSection";
import { PhoneScroller } from "@/components/PhoneScroller";
import { NicheGrid } from "@/components/NicheGrid";
import { SelectionBar } from "@/components/SelectionBar";
import { FaqSection, SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import type { BriefState, MatchedCreator } from "@/data/creators";
import { FAQS } from "@/data/faqs";
import { getNichePage } from "@/data/niche-pages";
import { DEFAULT_BRIEF, briefForMatch } from "@/lib/brief";
import { faqLd, organizationLd } from "@/lib/jsonld";
import { createRequestGate } from "@/lib/request-gate";
import { track } from "@/lib/track";

export default function HomePage() {
  const [brief, setBrief] = useState<BriefState>(DEFAULT_BRIEF);
  const [committedBrief, setCommittedBrief] = useState<BriefState>(
    briefForMatch(DEFAULT_BRIEF)
  );
  const [matchState, setMatchState] = useState<MatchState>("idle");
  const [matchedCreators, setMatchedCreators] = useState<MatchedCreator[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const startedTracked = useRef(false);
  const gate = useRef(createRequestGate());

  const selectedCreators = useMemo(
    () => matchedCreators.filter((c) => selectedIds.includes(c.id)),
    [matchedCreators, selectedIds]
  );

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("niche");
    const page = slug ? getNichePage(slug) : undefined;
    if (!page) return;
    // Tek seferlik senkron: ?niche= adres parametresi ilk açılışta çubuğa yansır.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBrief((b) => ({ ...b, niche: page.niche }));
    // Eski ziyaretten kalan sonuçlar yeni sektörün yanında görünmesin.
    gate.current.next();
    setMatchState("idle");
    setMatchedCreators([]);
    setSelectedIds([]);
  }, []);

  const openApply = () => {
    track("creator_apply_opened");
    setIsApplyOpen(true);
  };

  const scrollToBar = () =>
    document
      .getElementById("eslesme")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

  const runMatch = async (next: BriefState) => {
    const filled = briefForMatch(next);
    setCommittedBrief(filled);
    setMatchState("loading");
    const token = gate.current.next();
    try {
      const res = await fetch("/api/match", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(filled),
        signal: AbortSignal.any([token.signal, AbortSignal.timeout(15000)]),
      });
      if (!res.ok) throw new Error("match failed");
      const data = (await res.json()) as {
        status: "matched" | "searching";
        creators: MatchedCreator[];
      };
      if (!gate.current.isCurrent(token)) return;
      setMatchedCreators(data.creators);
      setMatchState(data.status);
    } catch {
      if (!gate.current.isCurrent(token)) return;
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
  };

  const handleSubmit = () => {
    void runMatch(brief);
    setTimeout(
      () =>
        document
          .getElementById("sonuclar")
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
      60
    );
  };

  const toggleSelectCreator = (id: string) =>
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <div className="min-h-screen flex flex-col bg-bone text-ink">
      <JsonLd data={organizationLd()} />
      <JsonLd data={faqLd(FAQS)} />

      <SiteHeader onStartBrief={scrollToBar} onApplyAsCreator={openApply} />

      <main id="icerik" className="flex-1">
        <Hero
          brief={brief}
          onChange={handleBriefChange}
          onSubmit={handleSubmit}
          submitting={matchState === "loading"}
        />

        <MatchSection
          brief={brief}
          committedBrief={committedBrief}
          matchState={matchState}
          creators={matchedCreators}
          selectedIds={selectedIds}
          onToggleSelect={toggleSelectCreator}
          onSelectTopThree={() =>
            setSelectedIds(matchedCreators.slice(0, 3).map((c) => c.id))
          }
          onRetry={() => void runMatch(committedBrief)}
          onOpenRequest={() => setIsModalOpen(true)}
          onEditBrief={scrollToBar}
          onBriefChange={handleBriefChange}
          onSubmit={handleSubmit}
        />

        <PhoneScroller refreshKey={matchState} />
        <HowItWorks />
        <NicheGrid />
        <CreatorBand onApply={openApply} />
        <FaqSection />
      </main>

      <SiteFooter reserveBar={selectedCreators.length > 0} />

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
