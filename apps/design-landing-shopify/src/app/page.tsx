"use client";

import { useMemo, useRef } from "react";
import {
  ArchwaySection,
  CtaSection,
  HeroSection,
  IslandsSection,
  VenusSection,
} from "@/components/landing/sections";
import { Footer } from "@/components/layout/Footer";
import { LandingStyles } from "@/components/layout/LandingStyles";
import { Navbar } from "@/components/layout/Navbar";
import { SectionSidebar } from "@/components/layout/SectionSidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SIDEBAR_ITEMS } from "@/constants/nav";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useMouseParallax } from "@/hooks/useMouseParallax";
import { useRevealAnimation } from "@/hooks/useRevealAnimation";
import { useScrollState } from "@/hooks/useScrollState";
import { useSectionSnapScroll } from "@/hooks/useSectionSnapScroll";

export default function App() {
  const sectionIds = useMemo(() => SIDEBAR_ITEMS.map((item) => item.id), []);
  const viewportRef = useRef<HTMLDivElement>(null);

  const isScrolled = useScrollState(50, viewportRef);
  const activeSection = useActiveSection(sectionIds);

  useSectionSnapScroll({ sectionIds, containerRef: viewportRef });
  useMouseParallax();
  useRevealAnimation();

  return (
    <div className="bg-[#151210] text-[#f4f0e8] font-sans selection:bg-amber-500/50 selection:text-white">
      <LandingStyles />
      <Navbar isScrolled={isScrolled} />

      <ScrollArea
        className="h-svh"
        viewportClassName="snap-y snap-proximity"
        viewportRef={viewportRef}
      >
        <HeroSection />
        <SectionSidebar activeSection={activeSection} />
        <VenusSection />
        <ArchwaySection />
        <IslandsSection />
        <CtaSection />
        <Footer />
      </ScrollArea>
    </div>
  );
}
