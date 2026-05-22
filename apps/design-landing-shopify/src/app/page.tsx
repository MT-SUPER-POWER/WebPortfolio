"use client";

import { useMemo } from "react";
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
import { SIDEBAR_ITEMS } from "@/constants/nav";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useMouseParallax } from "@/hooks/useMouseParallax";
import { useRevealAnimation } from "@/hooks/useRevealAnimation";
import { useScrollState } from "@/hooks/useScrollState";
import { useSectionSnapScroll } from "@/hooks/useSectionSnapScroll";

export default function App() {
  const sectionIds = useMemo(() => SIDEBAR_ITEMS.map((item) => item.id), []);
  const isScrolled = useScrollState();
  const activeSection = useActiveSection(sectionIds);

  useSectionSnapScroll({ sectionIds });
  useMouseParallax();
  useRevealAnimation();

  return (
    <div className="bg-[#151210] text-[#f4f0e8] font-sans selection:bg-amber-500/50 selection:text-white overflow-x-hidden">
      <LandingStyles />
      <Navbar isScrolled={isScrolled} />

      <HeroSection />
      <SectionSidebar activeSection={activeSection} />
      <VenusSection />
      <ArchwaySection />
      <IslandsSection />
      <CtaSection />

      <Footer />
    </div>
  );
}
