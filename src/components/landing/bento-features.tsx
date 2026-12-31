"use client";

import React, { useState } from "react";
import { Command, Cpu, Filter, Shield, Sparkles } from "lucide-react";
import { BENTO_FEATURES } from "./data";
import { IBentoFeature } from "./types";

const BENTO_ICONS: Record<string, React.ElementType> = {
  "command-palette": Command,
  "rich-filters": Filter,
  automations: Sparkles,
  "teamspaces-rbac": Shield,
  "hybrid-runtime": Cpu,
};

const BentoCard: React.FC<{ feature: IBentoFeature }> = ({ feature }) => {
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const Icon = BENTO_ICONS[feature.id] || Sparkles;
  const colSpan = feature.span === "wide" ? "md:col-span-3" : "md:col-span-2";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setPointer((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-custom-border-200 bg-custom-background-90/40 p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#3F76FF]/45 hover:bg-custom-background-90/80 ${colSpan}`}
    >
      {/* Cursor-tracking radial spotlight (zero shadow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${pointer.x}px ${pointer.y}px, rgba(63, 118, 255, 0.12), transparent 65%)`,
        }}
      />

      {/* Top accent hairline beam on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#3F76FF]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-custom-border-200 bg-custom-background-100 text-custom-primary-100 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:border-[#3F76FF]/40 group-hover:bg-[#3F76FF]/10">
            <Icon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-3" />
          </span>
          {feature.shortcut && (
            <kbd className="rounded-lg border border-custom-border-200 bg-custom-background-100 px-2.5 py-1 font-mono text-xs font-semibold text-custom-text-200 transition-all duration-300 group-hover:border-[#3F76FF]/45 group-hover:text-custom-primary-100">
              {feature.shortcut}
            </kbd>
          )}
        </div>

        <div className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-custom-primary-100">
          {feature.eyebrow}
        </div>
        <h3 className="mt-1.5 text-lg font-bold tracking-tight text-custom-text-100 transition-colors duration-200 group-hover:text-custom-primary-100">
          {feature.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-custom-text-200">{feature.description}</p>
      </div>

      <div className="relative mt-6 flex flex-wrap gap-1.5">
        {feature.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-custom-border-200 bg-custom-background-100 px-2.5 py-0.5 text-[11px] font-medium text-custom-text-200 transition-colors duration-200 group-hover:border-custom-border-300 group-hover:text-custom-text-100"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export const BentoFeatures: React.FC = () => (
  <section
    id="platform"
    className="scroll-mt-16 border-b border-custom-border-200 bg-custom-background-100 py-20 lg:py-28"
  >
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center rounded-full border border-custom-border-200 bg-custom-background-90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-custom-primary-100">
          Built for Speed &amp; Scale
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-custom-text-100 sm:text-4xl">
          Engineered with craft from keyboard shortcuts to desktop runtime.
        </h2>
        <p className="mt-3 text-base text-custom-text-200">
          Every workflow inside Timely is designed for low-latency navigation, strict access
          control, and zero-friction team governance.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
        {BENTO_FEATURES.map((feature) => (
          <BentoCard key={feature.id} feature={feature} />
        ))}
      </div>
    </div>
  </section>
);
