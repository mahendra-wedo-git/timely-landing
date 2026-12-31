"use client";

import React, { useCallback, useRef } from "react";
import { BentoFeatures } from "./bento-features";
import { CtaSection } from "./cta-section";
import { DesktopDownloadSection } from "./desktop-download-section";
import { FaqSection } from "./faq-section";
import { LandingFooter } from "./footer";
import { HeroSection } from "./hero-section";
import { ModuleSlider } from "./module-slider";
import { LandingNavbar } from "./navbar";

export const LandingPage: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const handleAnchorClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
    if (!anchor) return;

    const hash = anchor.getAttribute("href");
    if (!hash || hash === "#") return;

    const targetId = hash.slice(1);
    const section = document.getElementById(targetId);
    const container = scrollContainerRef.current;
    if (!section || !container) return;

    e.preventDefault();

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const navbarOffset = 76;
    const containerTop = container.getBoundingClientRect().top;
    const sectionTop = section.getBoundingClientRect().top;
    const destinationTop = container.scrollTop + (sectionTop - containerTop) - navbarOffset;

    container.scrollTo({
      top: Math.max(0, destinationTop),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", hash);
    }
  }, []);

  return (
    <div
      id="landing-scroll-container"
      ref={scrollContainerRef}
      onClick={handleAnchorClick}
      style={{ WebkitOverflowScrolling: "touch" }}
      className="h-full w-full overflow-y-auto overflow-x-hidden scroll-smooth overscroll-y-contain bg-custom-background-100 text-custom-text-100"
    >
      <LandingNavbar />
      <main>
        <HeroSection />
        <ModuleSlider />
        <BentoFeatures />
        <DesktopDownloadSection />
        <FaqSection />
        <CtaSection />
      </main>
      <LandingFooter />
    </div>
  );
};
