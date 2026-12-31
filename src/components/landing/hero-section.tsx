"use client";

import React, { useState } from "react";
import { ArrowRight, Download, Play, Sparkles } from "lucide-react";
import { getTimelyAppUrl } from "./app-links";
import { HERO_DEMO_CHAPTERS, HeroDemoPlayer } from "./hero-demo-player";
import { HeroMatrixBackground } from "./hero-matrix-background";

export const HeroSection: React.FC = () => {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [isDemoPlaying, setIsDemoPlaying] = useState(true);

  const handleSelectChapter = (index: number) => {
    setActiveChapterIndex(index);
    setIsDemoPlaying(true);
  };

  return (
    <section className="relative -mt-[76px] overflow-hidden border-b border-custom-border-200 bg-custom-background-100 pb-20 pt-[124px] sm:pt-[144px] lg:pb-28 lg:pt-[164px]">
      {/* Animated Theme-Matched Matrix Background */}
      <HeroMatrixBackground />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow + Headline */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-custom-border-200 bg-custom-background-90/90 px-3.5 py-1.5 text-xs font-medium text-custom-text-200">
            <Sparkles className="h-3.5 w-3.5 text-custom-primary-100" />
            <span>Timely v0.26 · Web &amp; Native Desktop for macOS, Windows &amp; Linux</span>
          </div>

          <h1 className="text-4xl font-bold tracking-[-0.03em] text-custom-text-100 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
            Plan every sprint.{" "}
            <span className="bg-gradient-to-r from-[#3F76FF] via-[#5B8EFF] to-[#10B981] bg-clip-text text-transparent">
              Track every second.
            </span>{" "}
            Run your entire team in one workspace.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-custom-text-200 sm:text-lg">
            Timely unites issue tracking, sprint cycles, server-authoritative ticket timers,
            automated work verification, sales CRM &amp; invoicing, real-time team chat, and
            server monitoring—with zero context switching.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href={getTimelyAppUrl("/")}
              className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-custom-primary-100 px-6 text-sm font-semibold text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-custom-primary-200 active:translate-y-0 sm:w-auto"
            >
              <span>Open Workspace</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#desktop-app"
              className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-custom-border-300 bg-custom-background-100 px-6 text-sm font-semibold text-custom-text-100 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#3F76FF]/45 hover:bg-custom-background-90 active:translate-y-0 sm:w-auto"
            >
              <Download className="h-4 w-4 text-custom-primary-100 transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>Download Desktop App</span>
            </a>
          </div>

          {/* Interactive 6-Module Demo Chapter Pills */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {HERO_DEMO_CHAPTERS.map((chapter, idx) => {
              const Icon = chapter.icon;
              const isActive = idx === activeChapterIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleSelectChapter(idx)}
                  className={`group inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                    isActive
                      ? "border-[#3F76FF] bg-[#3F76FF]/12 text-custom-text-100"
                      : "border-custom-border-200 bg-custom-background-100/80 text-custom-text-200 hover:border-[#3F76FF]/40 hover:text-custom-text-100"
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110 ${
                      isActive ? "text-[#3F76FF]" : "text-custom-primary-100"
                    }`}
                  />
                  <span>{chapter.label}</span>
                  {isActive && (
                    <Play className="ml-0.5 h-2.5 w-2.5 fill-[#3F76FF] text-[#3F76FF]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Guided Module Demo Video Player */}
        <div className="mx-auto mt-10 max-w-6xl">
          <HeroDemoPlayer
            activeChapterIndex={activeChapterIndex}
            onSelectChapter={handleSelectChapter}
            isPlaying={isDemoPlaying}
            onTogglePlay={() => setIsDemoPlaying((prev) => !prev)}
          />
        </div>
      </div>
    </section>
  );
};
