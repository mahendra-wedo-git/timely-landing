"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  BarChart3,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  HardDrive,
  Lock,
  MessageSquare,
  Pause,
  Play,
  Receipt,
  Server,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { MODULE_SLIDES } from "./data";
import { TModuleId } from "./types";

const MODULE_ICONS: Record<TModuleId, React.ElementType> = {
  projects: FolderKanban,
  "time-tracking": Clock,
  "sales-billing": Receipt,
  "chat-docs": MessageSquare,
  "servers-analytics": Server,
};

const ModulePreviewCard: React.FC<{ moduleId: TModuleId }> = ({ moduleId }) => {
  const [blurScreenshots, setBlurScreenshots] = useState(false);

  switch (moduleId) {
    case "projects":
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-custom-border-200 pb-3">
            <div>
              <div className="text-xs font-semibold text-custom-text-100">
                Cycle 14 · Q4 Platform Release
              </div>
              <div className="text-[11px] text-custom-text-300">
                18 of 22 issues completed · 4 days remaining
              </div>
            </div>
            <span className="rounded-full bg-[#3F76FF]/10 px-2.5 py-1 text-[11px] font-semibold text-[#3F76FF]">
              82% Done
            </span>
          </div>

          <div className="space-y-2.5">
            {[
              {
                name: "Desktop Standalone Packaging",
                dates: "Dec 01 – Dec 08",
                width: "w-[78%]",
                offset: "ml-[6%]",
                color: "bg-[#3F76FF]",
                status: "In Progress",
              },
              {
                name: "Screenshot API & WebP Stream",
                dates: "Dec 03 – Dec 11",
                width: "w-[64%]",
                offset: "ml-[18%]",
                color: "bg-emerald-500",
                status: "Completed",
              },
              {
                name: "Sales Invoice & Contract Ledger",
                dates: "Dec 05 – Dec 14",
                width: "w-[55%]",
                offset: "ml-[30%]",
                color: "bg-violet-500",
                status: "In Review",
              },
              {
                name: "Auto-Archive Cycle Rules",
                dates: "Dec 09 – Dec 18",
                width: "w-[42%]",
                offset: "ml-[48%]",
                color: "bg-amber-500",
                status: "Planned",
              },
            ].map((row) => (
              <div
                key={row.name}
                className="rounded-xl border border-custom-border-200 bg-custom-background-100 p-3"
              >
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-medium text-custom-text-100">{row.name}</span>
                  <span className="text-[11px] text-custom-text-300">{row.dates}</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-custom-background-90 p-0.5">
                  <div className={`h-full rounded-full ${row.width} ${row.offset} ${row.color}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "time-tracking":
      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-custom-border-200 pb-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
                <Camera className="h-4 w-4" />
              </span>
              <div>
                <div className="text-xs font-semibold text-custom-text-100">
                  Ticket Screenshot Gallery · TIM-248
                </div>
                <div className="text-[11px] text-custom-text-300">
                  Server-synced worklog · Heartbeat every 30s
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setBlurScreenshots((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-custom-border-200 bg-custom-background-100 px-2.5 py-1 text-[11px] font-medium text-custom-text-200 transition-colors hover:text-custom-text-100"
            >
              {blurScreenshots ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              <span>{blurScreenshots ? "Unblur Preview" : "Test Privacy Blur"}</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[
              { time: "10:15 AM", screen: "VS Code · main.js", active: "98%" },
              { time: "10:20 AM", screen: "Next.js App · Worklog", active: "94%" },
              { time: "10:25 AM", screen: "PR Review · Git Diff", active: "96%" },
            ].map((shot) => (
              <div
                key={shot.time}
                className="overflow-hidden rounded-xl border border-custom-border-200 bg-custom-background-100"
              >
                <div
                  className={`relative h-20 bg-gradient-to-br from-[#3F76FF]/20 via-custom-background-90 to-emerald-500/20 p-2 transition-all duration-300 ${
                    blurScreenshots ? "blur-sm" : ""
                  }`}
                >
                  <div className="h-2 w-12 rounded bg-custom-text-300/30" />
                  <div className="mt-2 space-y-1">
                    <div className="h-1.5 w-full rounded bg-custom-text-300/20" />
                    <div className="h-1.5 w-4/5 rounded bg-custom-text-300/20" />
                    <div className="h-1.5 w-2/3 rounded bg-[#3F76FF]/35" />
                  </div>
                </div>
                <div className="p-2">
                  <div className="truncate text-[11px] font-medium text-custom-text-100">
                    {shot.screen}
                  </div>
                  <div className="mt-0.5 flex items-center justify-between text-[10px] text-custom-text-300">
                    <span>{shot.time}</span>
                    <span className="text-emerald-500">{shot.active}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl border border-custom-border-200 bg-custom-background-100 px-3 py-2 text-[11px]">
            <span className="flex items-center gap-1.5 text-custom-text-200">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              10-min owner delete window enforced by backend rules
            </span>
            <span className="font-mono font-semibold text-custom-text-100">03:42:18</span>
          </div>
        </div>
      );

    case "sales-billing":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: "Active Pipeline", value: "$128,400", trend: "+18%" },
              { label: "Monthly Revenue", value: "$48,200", trend: "+11%" },
              { label: "Open Invoices", value: "6", trend: "$14.5k due" },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-custom-border-200 bg-custom-background-100 p-3"
              >
                <div className="text-[10px] font-medium text-custom-text-300">{kpi.label}</div>
                <div className="mt-1 text-base font-bold text-custom-text-100">{kpi.value}</div>
                <div className="mt-0.5 text-[10px] font-medium text-violet-500">{kpi.trend}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-custom-border-200 bg-custom-background-100 p-3">
            <div className="mb-2.5 flex items-center justify-between text-xs font-semibold text-custom-text-100">
              <span>Recent Invoices &amp; Contracts</span>
              <span className="text-[11px] font-normal text-custom-text-300">Client Ledger</span>
            </div>
            <div className="space-y-2">
              {[
                {
                  id: "INV-2041",
                  client: "Northstar Logistics",
                  amount: "$12,800",
                  status: "Paid",
                  badge: "bg-emerald-500/10 text-emerald-500",
                },
                {
                  id: "INV-2042",
                  client: "Kestrel Fintech",
                  amount: "$8,450",
                  status: "Contract Signed",
                  badge: "bg-[#3F76FF]/10 text-[#3F76FF]",
                },
                {
                  id: "INV-2043",
                  client: "Vanguard Retail",
                  amount: "$6,050",
                  status: "Follow-up",
                  badge: "bg-amber-500/10 text-amber-500",
                },
              ].map((inv) => (
                <div
                  key={inv.id}
                  className="flex items-center justify-between rounded-lg border border-custom-border-200 bg-custom-background-90/50 px-3 py-2 text-xs"
                >
                  <div>
                    <div className="font-medium text-custom-text-100">{inv.client}</div>
                    <div className="text-[10px] text-custom-text-300">{inv.id}</div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono font-semibold text-custom-text-100">
                      {inv.amount}
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${inv.badge}`}>
                      {inv.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "chat-docs":
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-custom-border-200 bg-custom-background-100 p-3">
            <div className="mb-2.5 flex items-center justify-between border-b border-custom-border-200 pb-2 text-xs font-semibold text-custom-text-100">
              <span className="flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5 text-amber-500" />
                #engineering-release
              </span>
              <span className="text-[10px] text-emerald-500">Live WS</span>
            </div>
            <div className="space-y-2.5 text-[11px]">
              <div className="rounded-lg bg-custom-background-90 p-2">
                <span className="font-semibold text-custom-text-100">Aarav</span>
                <p className="mt-0.5 text-custom-text-200">
                  macOS notarized .dmg passed verification checks for v0.26.
                </p>
              </div>
              <div className="rounded-lg bg-[#3F76FF]/10 p-2">
                <span className="font-semibold text-custom-text-100">Maya</span>
                <p className="mt-0.5 text-custom-text-200">
                  Linked release notes in Pages &amp; updated Vault signing docs.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="rounded-xl border border-custom-border-200 bg-custom-background-100 p-3">
              <div className="flex items-center justify-between text-xs font-semibold text-custom-text-100">
                <span className="flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-[#3F76FF]" />
                  Architecture Spec v4
                </span>
                <span className="text-[10px] text-custom-text-300">TipTap Page</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-custom-text-200">
                Embedded Next.js standalone server boots on loopback 127.0.0.1 with auto-retry
                queues.
              </p>
            </div>

            <div className="rounded-xl border border-custom-border-200 bg-custom-background-100 p-3">
              <div className="flex items-center justify-between text-xs font-semibold text-custom-text-100">
                <span className="flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-emerald-500" />
                  Team Vault · Production Keys
                </span>
                <span className="text-[10px] text-custom-text-300">Exportable</span>
              </div>
              <p className="mt-1 text-[11px] text-custom-text-300">
                14 shared workspace entries · Role-gated access
              </p>
            </div>
          </div>
        </div>
      );

    case "servers-analytics":
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {[
              {
                name: "prod-api-in-01",
                provider: "AWS · Production",
                disk: "62% of 250 GB",
                sites: "4 hosted sites",
              },
              {
                name: "ws-realtime-eu-02",
                provider: "DigitalOcean · Live",
                disk: "41% of 160 GB",
                sites: "2 hosted sites",
              },
            ].map((srv) => (
              <div
                key={srv.name}
                className="rounded-xl border border-custom-border-200 bg-custom-background-100 p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-custom-text-100">
                    {srv.name}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-500">
                    <Activity className="h-2.5 w-2.5" />
                    Healthy
                  </span>
                </div>
                <div className="mt-1 text-[11px] text-custom-text-300">{srv.provider}</div>
                <div className="mt-2.5 flex items-center justify-between text-[11px] text-custom-text-200">
                  <span className="flex items-center gap-1">
                    <HardDrive className="h-3 w-3 text-cyan-500" />
                    {srv.disk}
                  </span>
                  <span>{srv.sites}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-custom-border-200 bg-custom-background-100 p-3">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-custom-text-100">
              <span className="flex items-center gap-1.5">
                <BarChart3 className="h-3.5 w-3.5 text-cyan-500" />
                Analytics v2 · Weekly Output &amp; Hours
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-500">
                <TrendingUp className="h-3 w-3" />
                +14.2%
              </span>
            </div>
            <div className="flex h-16 items-end gap-2 pt-2">
              {[42, 65, 58, 84, 72, 92, 88].map((height, idx) => (
                <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-[#3F76FF] to-cyan-400/80 transition-all"
                    style={{ height: `${height}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      );
  }
};

export const ModuleSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = MODULE_SLIDES.length;
  const activeSlide = MODULE_SLIDES[activeIndex];

  const goToSlide = useCallback(
    (index: number) => {
      const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
      setActiveIndex(normalized);
    },
    [totalSlides]
  );

  const goNext = useCallback(() => goToSlide(activeIndex + 1), [activeIndex, goToSlide]);
  const goPrev = useCallback(() => goToSlide(activeIndex - 1), [activeIndex, goToSlide]);

  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, totalSlides]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="modules"
      className="scroll-mt-16 border-b border-custom-border-200 bg-custom-background-90/40 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-custom-border-200 bg-custom-background-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-custom-primary-100">
              All-in-One Workspace Modules
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-custom-text-100 sm:text-4xl">
              Every core module your team uses, natively connected.
            </h2>
            <p className="mt-3 text-base text-custom-text-200">
              Explore how Timely replaces disconnected trackers, spreadsheets, chat silos, and
              billing tools inside one cohesive interface.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-2">
            <span className="mr-1 font-mono text-xs font-medium text-custom-text-300">
              0{activeIndex + 1} / 0{totalSlides}
            </span>
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? "Pause slider autoplay" : "Resume slider autoplay"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-custom-border-200 bg-custom-background-100 text-custom-text-200 transition-colors hover:border-custom-border-300 hover:text-custom-text-100"
            >
              {isAutoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous module slide"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-custom-border-200 bg-custom-background-100 text-custom-text-200 transition-colors hover:border-custom-border-300 hover:text-custom-text-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next module slide"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-custom-border-200 bg-custom-background-100 text-custom-text-200 transition-colors hover:border-custom-border-300 hover:text-custom-text-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Module Selector Tabs */}
        <div
          role="tablist"
          aria-label="Timely platform modules"
          className="mt-8 flex gap-2 overflow-x-auto pb-2"
        >
          {MODULE_SLIDES.map((slide, index) => {
            const Icon = MODULE_ICONS[slide.id];
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`module-panel-${slide.id}`}
                type="button"
                onClick={() => goToSlide(index)}
                className={`group inline-flex flex-shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? "border-custom-primary-100 bg-custom-background-100 text-custom-text-100"
                    : "border-custom-border-200 bg-custom-background-100/60 text-custom-text-200 hover:-translate-y-0.5 hover:border-[#3F76FF]/40 hover:bg-custom-background-100 hover:text-custom-text-100"
                }`}
              >
                <Icon
                  className="h-4 w-4 transition-colors"
                  style={{ color: isActive ? slide.accentColor : undefined }}
                />
                <span>{slide.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Slide Viewport */}
        <div
          id={`module-panel-${activeSlide.id}`}
          role="tabpanel"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="mt-5 overflow-hidden rounded-2xl border border-custom-border-200 bg-custom-background-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-custom-primary-100"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Slide Copy */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-custom-border-200 bg-custom-background-90 px-3 py-1 text-[11px] font-semibold text-custom-text-200">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: activeSlide.accentColor }}
                  />
                  <span>{activeSlide.eyebrow}</span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-custom-text-100 sm:text-[1.65rem] sm:leading-snug">
                  {activeSlide.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-custom-text-200">
                  {activeSlide.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {activeSlide.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-custom-text-200"
                    >
                      <span
                        className="mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                        style={{
                          backgroundColor: `${activeSlide.accentColor}1A`,
                          color: activeSlide.accentColor,
                        }}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pagination Dots */}
              <div className="mt-8 flex items-center gap-2 pt-4">
                {MODULE_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Go to ${slide.tabLabel}`}
                    onClick={() => goToSlide(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-8 bg-custom-primary-100"
                        : "w-2.5 bg-custom-border-300 hover:bg-custom-text-300"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Interactive Module UI Preview */}
            <div className="border-t border-custom-border-200 bg-custom-background-90/70 p-6 sm:p-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:p-10">
              <ModulePreviewCard moduleId={activeSlide.id} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
