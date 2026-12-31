"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Cpu,
  Download,
  Laptop,
  Monitor,
  Power,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { DESKTOP_PLATFORMS } from "./data";
import { getTimelyAppUrl } from "./app-links";
import { TDesktopOS } from "./types";

const OS_TABS: { id: TDesktopOS; label: string; badge: string }[] = [
  { id: "macos", label: "macOS", badge: ".dmg" },
  { id: "windows", label: "Windows", badge: ".exe" },
  { id: "linux", label: "Linux", badge: ".AppImage / .deb" },
];

function detectClientOS(): TDesktopOS {
  if (typeof navigator === "undefined") return "macos";
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("win")) return "windows";
  if (ua.includes("linux") && !ua.includes("android")) return "linux";
  return "macos";
}

function resolveArtifactUrl(href: string): string {
  switch (href) {
    case "#download-macos-dmg":
      return process.env.NEXT_PUBLIC_DESKTOP_MAC_URL || getTimelyAppUrl("/?download=macos");
    case "#download-windows-exe":
      return process.env.NEXT_PUBLIC_DESKTOP_WIN_URL || getTimelyAppUrl("/?download=windows");
    case "#download-linux-appimage":
      return (
        process.env.NEXT_PUBLIC_DESKTOP_LINUX_APPIMAGE_URL ||
        getTimelyAppUrl("/?download=linux-appimage")
      );
    case "#download-linux-deb":
      return (
        process.env.NEXT_PUBLIC_DESKTOP_LINUX_DEB_URL || getTimelyAppUrl("/?download=linux-deb")
      );
    default:
      return getTimelyAppUrl("/");
  }
}

export const DesktopDownloadSection: React.FC = () => {
  const [selectedOS, setSelectedOS] = useState<TDesktopOS>("macos");
  const [detectedOS, setDetectedOS] = useState<TDesktopOS | null>(null);

  useEffect(() => {
    const os = detectClientOS();
    setSelectedOS(os);
    setDetectedOS(os);
  }, []);

  const activePlatform = DESKTOP_PLATFORMS[selectedOS];

  const renderOsIcon = (os: TDesktopOS) => {
    if (os === "macos") return <Laptop className="h-4 w-4" />;
    if (os === "windows") return <Monitor className="h-4 w-4" />;
    return <Terminal className="h-4 w-4" />;
  };

  return (
    <section
      id="desktop-app"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-800 bg-[#0B0F19] py-20 text-white lg:py-28"
    >
      {/* Subtle Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(63, 118, 255, 0.28), transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400">
            <Cpu className="h-3.5 w-3.5" />
            <span>Timely Desktop · Electron 31 Standalone</span>
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.65rem]">
            Native desktop power for macOS, Windows, and Linux.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Built with a hybrid embedded Next.js runtime on local loopback—giving you instant
            boot, persistent system-tray time tracking, OS-native screen capture, and automatic
            timer pause when you sleep or quit.
          </p>
        </div>

        {/* OS Switcher Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {OS_TABS.map((tab) => {
            const isSelected = selectedOS === tab.id;
            const isDetected = detectedOS === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedOS(tab.id)}
                className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                  isSelected
                    ? "border-[#3F76FF] bg-[#3F76FF]/15 text-white ring-1 ring-[#3F76FF]/40"
                    : "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700 hover:text-white"
                }`}
              >
                {renderOsIcon(tab.id)}
                <span>{tab.label}</span>
                <span className="rounded-md bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
                  {tab.badge}
                </span>
                {isDetected && (
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                    Detected
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected OS Card + Architecture Highlights */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary Download Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-6 backdrop-blur sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-blue-400">
                    {renderOsIcon(activePlatform.id)}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Timely for {activePlatform.name}
                    </h3>
                    <p className="text-xs text-slate-400">{activePlatform.requirements}</p>
                  </div>
                </div>

                <span className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 font-mono text-xs text-slate-300">
                  v0.26.0
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                {activePlatform.tagline}. {activePlatform.runtimeNote}.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activePlatform.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-800 pt-6">
              {activePlatform.artifacts.map((artifact) => {
                const resolvedHref = resolveArtifactUrl(artifact.href);
                const isExternal = resolvedHref.startsWith("http");
                return (
                  <a
                    key={artifact.format}
                    href={resolvedHref}
                    {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`group inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 ${
                      artifact.primary
                        ? "bg-[#3F76FF] text-white hover:bg-[#325ECC]"
                        : "border border-slate-700 bg-slate-800 text-slate-100 hover:border-[#3F76FF]/50 hover:bg-slate-700"
                    }`}
                  >
                    <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                    <span>{artifact.label}</span>
                    <span className="rounded bg-black/25 px-1.5 py-0.5 font-mono text-[11px] text-slate-200">
                      {artifact.arch}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Native Desktop Architecture Pillars */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {[
              {
                icon: ShieldCheck,
                title: "Close-to-Tray Background Tracking",
                desc: "Closing the window minimizes Timely to your OS tray so active ticket timers and heartbeats stay uninterrupted.",
              },
              {
                icon: Power,
                title: "Graceful Auto-Pause on Quit",
                desc: "Intercepts OS quit and window-close lifecycle events via IPC + keepalive fallback to pause running timers cleanly.",
              },
              {
                icon: Cpu,
                title: "Zero-Drift Loopback Runtime",
                desc: "Forks an isolated Next.js standalone server on 127.0.0.1 with dynamic port allocation and resilient screenshot retry queues.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group flex-1 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#3F76FF]/45 hover:bg-slate-900/90"
              >
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#3F76FF]/15 text-blue-400 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick 3-OS Summary Strip */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {OS_TABS.map((osTab) => {
            const p = DESKTOP_PLATFORMS[osTab.id];
            return (
              <button
                key={osTab.id}
                type="button"
                onClick={() => setSelectedOS(osTab.id)}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                  selectedOS === osTab.id
                    ? "border-blue-500/60 bg-slate-900"
                    : "border-slate-800/90 bg-slate-900/40 hover:border-slate-700"
                }`}
              >
                <div>
                  <div className="text-sm font-semibold text-white">{p.name}</div>
                  <div className="text-xs text-slate-400">{p.artifacts.map((a) => a.format).join(" · ")}</div>
                </div>
                <Download className="h-4 w-4 text-slate-400" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
