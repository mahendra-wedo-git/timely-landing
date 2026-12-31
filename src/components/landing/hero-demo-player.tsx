"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  Camera,
  CheckCircle2,
  Clock,
  EyeOff,
  FileText,
  FolderKanban,
  HardDrive,
  Layers,
  Lock,
  MessageSquare,
  MousePointer2,
  Pause,
  Play,
  Receipt,
  RotateCcw,
  Server,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export type THeroDemoChapterId =
  | "projects"
  | "timers"
  | "screenshots"
  | "sales"
  | "chat"
  | "servers";

export interface IHeroDemoChapter {
  id: THeroDemoChapterId;
  label: string;
  sidebarLabel: string;
  breadcrumb: string;
  caption: string;
  durationMs: number;
  icon: React.ElementType;
  cursorPos: { x: string; y: string };
}

export const HERO_DEMO_CHAPTERS: IHeroDemoChapter[] = [
  {
    id: "projects",
    label: "Projects & Gantt",
    sidebarLabel: "Projects & Issues",
    breadcrumb: "Core Platform · Cycle 14",
    caption: "Organize sprint cycles, drag Kanban issues across states, and track Gantt timelines.",
    durationMs: 5500,
    icon: FolderKanban,
    cursorPos: { x: "52%", y: "56%" },
  },
  {
    id: "timers",
    label: "Live Ticket Timers",
    sidebarLabel: "Worklogs & Timers",
    breadcrumb: "Ticket Timer · TIM-248",
    caption: "Start server-authoritative ticket timers with 30s heartbeats and automatic worklog sync.",
    durationMs: 5500,
    icon: Clock,
    cursorPos: { x: "82%", y: "14%" },
  },
  {
    id: "screenshots",
    label: "Auto Screenshots",
    sidebarLabel: "Screenshots & Audit",
    breadcrumb: "Work Verification · Gallery",
    caption: "Capture periodic WebP screenshots with configurable blur, idle detection, and 10m review.",
    durationMs: 5500,
    icon: Camera,
    cursorPos: { x: "68%", y: "52%" },
  },
  {
    id: "sales",
    label: "Sales & Invoicing",
    sidebarLabel: "Sales & Invoices",
    breadcrumb: "CRM Pipeline & Billing",
    caption: "Track client leads, signed contracts, invoices, and payment ledgers in real time.",
    durationMs: 5500,
    icon: Receipt,
    cursorPos: { x: "61%", y: "66%" },
  },
  {
    id: "chat",
    label: "Team Chat & Vault",
    sidebarLabel: "Team Chat & Vault",
    breadcrumb: "#engineering-release · Pages",
    caption: "Collaborate in WebSocket team chat alongside TipTap Pages and encrypted Team Vault.",
    durationMs: 5500,
    icon: MessageSquare,
    cursorPos: { x: "45%", y: "60%" },
  },
  {
    id: "servers",
    label: "Server Ops",
    sidebarLabel: "Servers & Analytics",
    breadcrumb: "Infrastructure · Production Nodes",
    caption: "Monitor cloud nodes, disk usage, hosted sites, and team analytics from one console.",
    durationMs: 5500,
    icon: Server,
    cursorPos: { x: "72%", y: "48%" },
  },
];

function formatTimer(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
}

interface HeroDemoPlayerProps {
  activeChapterIndex: number;
  onSelectChapter: (index: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export const HeroDemoPlayer: React.FC<HeroDemoPlayerProps> = ({
  activeChapterIndex,
  onSelectChapter,
  isPlaying,
  onTogglePlay,
}) => {
  const [chapterProgress, setChapterProgress] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(5263); // 01:27:43
  const [blurToggleAnim, setBlurToggleAnim] = useState(false);

  const activeChapter = HERO_DEMO_CHAPTERS[activeChapterIndex] ?? HERO_DEMO_CHAPTERS[0];
  const externalVideoUrl = process.env.NEXT_PUBLIC_HERO_DEMO_VIDEO_URL;

  // Live ticker for the global timer bar inside the demo
  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  // Smooth chapter timeline progression (acts like an interactive product video)
  useEffect(() => {
    setChapterProgress(0);
    setBlurToggleAnim(false);
    if (!isPlaying) return;

    const stepMs = 50;
    const totalMs = activeChapter.durationMs;
    let elapsed = 0;

    const timer = window.setInterval(() => {
      elapsed += stepMs;
      const pct = Math.min(100, (elapsed / totalMs) * 100);
      setChapterProgress(pct);

      if (activeChapter.id === "screenshots" && elapsed >= 2300 && elapsed < 2400) {
        setBlurToggleAnim(true);
      }

      if (elapsed >= totalMs) {
        onSelectChapter((activeChapterIndex + 1) % HERO_DEMO_CHAPTERS.length);
      }
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [activeChapterIndex, activeChapter.durationMs, activeChapter.id, isPlaying, onSelectChapter]);

  if (externalVideoUrl) {
    return (
      <div className="overflow-hidden rounded-2xl border border-custom-border-200 bg-custom-background-100">
        <video
          src={externalVideoUrl}
          controls
          autoPlay
          muted
          loop
          playsInline
          className="aspect-[16/9] w-full bg-black object-cover"
        />
      </div>
    );
  }

  const totalProgressPct =
    ((activeChapterIndex + chapterProgress / 100) / HERO_DEMO_CHAPTERS.length) * 100;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-custom-border-200 bg-custom-background-100 text-left">
      {/* Window Chrome + Interactive Global Ticket Timer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-custom-border-200 bg-custom-background-90 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="hidden h-4 w-px bg-custom-border-200 sm:block" />
          <div className="flex items-center gap-2 text-xs font-medium text-custom-text-200">
            <Layers className="h-3.5 w-3.5 text-custom-primary-100" />
            <span>acme-studio</span>
            <span className="text-custom-text-400">/</span>
            <span className="text-custom-text-100">{activeChapter.breadcrumb}</span>
          </div>
        </div>

        {/* Live Interactive Timer Pill */}
        <div
          className={`flex items-center gap-2.5 rounded-xl border px-3 py-1.5 transition-colors duration-300 ${
            activeChapter.id === "timers"
              ? "border-[#3F76FF] bg-[#3F76FF]/10"
              : "border-custom-border-200 bg-custom-background-100"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isPlaying ? "animate-pulse bg-emerald-500" : "bg-amber-500"
            }`}
          />
          <span className="text-xs font-medium text-custom-text-200">
            TIM-248 · Electron Loopback Sync
          </span>
          <span className="font-mono text-xs font-semibold tabular-nums text-custom-text-100">
            {formatTimer(elapsedSeconds)}
          </span>
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? "Pause demo walkthrough" : "Play demo walkthrough"}
            className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-custom-primary-100/10 text-custom-primary-100 transition-colors hover:bg-custom-primary-100 hover:text-white"
          >
            {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          </button>
        </div>
      </div>

      {/* App Workspace Viewport */}
      <div className="relative grid min-h-[370px] grid-cols-1 lg:grid-cols-12">
        {/* Animated Demo Cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block"
          style={{
            left: activeChapter.cursorPos.x,
            top: activeChapter.cursorPos.y,
          }}
        >
          <div className="relative flex items-center">
            <MousePointer2 className="h-5 w-5 fill-[#3F76FF] text-white" />
            <span className="ml-1.5 rounded-full border border-[#3F76FF]/40 bg-[#3F76FF] px-2 py-0.5 text-[10px] font-semibold text-white">
              {activeChapter.label}
            </span>
          </div>
        </div>

        {/* Left App Rail (Synced with Active Video Chapter) */}
        <div className="hidden border-r border-custom-border-200 bg-custom-background-90/60 p-4 lg:col-span-3 lg:block">
          <div className="mb-4 flex items-center justify-between rounded-lg border border-custom-border-200 bg-custom-background-100 px-3 py-2 text-xs text-custom-text-300">
            <span>Quick Jump...</span>
            <kbd className="rounded border border-custom-border-200 bg-custom-background-90 px-1.5 py-0.5 font-mono text-[10px] text-custom-text-200">
              ⌘K
            </kbd>
          </div>

          <div className="space-y-1 text-xs font-medium">
            {HERO_DEMO_CHAPTERS.map((chapter, idx) => {
              const Icon = chapter.icon;
              const isActive = idx === activeChapterIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => onSelectChapter(idx)}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition-all duration-200 ${
                    isActive
                      ? "bg-custom-primary-100/12 text-custom-primary-100"
                      : "text-custom-text-200 hover:bg-custom-background-100/70 hover:text-custom-text-100"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{chapter.sidebarLabel}</span>
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? "bg-custom-primary-100" : "bg-transparent"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-custom-border-200 bg-custom-background-100 p-3">
            <div className="flex items-center justify-between text-[11px] font-medium text-custom-text-200">
              <span>Demo Walkthrough</span>
              <span className="font-mono text-emerald-500">
                0{activeChapterIndex + 1}/0{HERO_DEMO_CHAPTERS.length}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-custom-text-300">
              Click any module pill or timeline chapter to jump directly.
            </p>
          </div>
        </div>

        {/* Dynamic Module Stage */}
        <div className="flex flex-col justify-between p-4 sm:p-6 lg:col-span-9">
          {activeChapter.id === "projects" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "Cycle Velocity", value: "94%", sub: "+12% vs Cycle 13" },
                  { label: "Active Issues", value: "24", sub: "3 Sprint Cycles" },
                  { label: "Gantt On-Track", value: "92%", sub: "4 Milestones" },
                  { label: "Auto-Archive", value: "Active", sub: "Monthly rule" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-custom-border-200 bg-custom-background-90/50 p-3"
                  >
                    <div className="text-[11px] font-medium text-custom-text-300">{stat.label}</div>
                    <div className="mt-1 text-lg font-bold tracking-tight text-custom-text-100">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-custom-text-300">{stat.sub}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {[
                  {
                    col: "In Progress",
                    dot: "bg-amber-500",
                    cards: [
                      {
                        key: "TIM-248",
                        title: "Electron loopback auth retention",
                        tag: "Desktop",
                        time: "01:27",
                      },
                      {
                        key: "TIM-251",
                        title: "Wayland PipeWire capture stream",
                        tag: "Linux",
                        time: "02:10",
                      },
                    ],
                  },
                  {
                    col: "In Review",
                    dot: "bg-custom-primary-100",
                    cards: [
                      {
                        key: "TIM-242",
                        title: "Client invoice PDF & payment ledger",
                        tag: "Sales",
                        time: "03:45",
                      },
                      {
                        key: "TIM-244",
                        title: "Gantt dependency drag handles",
                        tag: "Projects",
                        time: "01:55",
                      },
                    ],
                  },
                  {
                    col: "Completed",
                    dot: "bg-emerald-500",
                    cards: [
                      {
                        key: "TIM-239",
                        title: "Idempotent WebP screenshot gallery",
                        tag: "Worklog",
                        time: "04:15",
                      },
                      {
                        key: "TIM-240",
                        title: "Real-time WebSocket chat channels",
                        tag: "Chat",
                        time: "02:30",
                      },
                    ],
                  },
                ].map((column) => (
                  <div
                    key={column.col}
                    className="rounded-xl border border-custom-border-200 bg-custom-background-90/40 p-3"
                  >
                    <div className="mb-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-semibold text-custom-text-100">
                        <span className={`h-2 w-2 rounded-full ${column.dot}`} />
                        <span>{column.col}</span>
                      </div>
                      <span className="text-[11px] text-custom-text-300">
                        {column.cards.length}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {column.cards.map((card) => (
                        <div
                          key={card.key}
                          className="rounded-lg border border-custom-border-200 bg-custom-background-100 p-2.5"
                        >
                          <div className="flex items-center justify-between text-[10px] font-medium text-custom-text-300">
                            <span>{card.key}</span>
                            <span className="rounded bg-custom-background-90 px-1.5 py-0.5 text-custom-text-200">
                              {card.tag}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs font-medium text-custom-text-100">
                            {card.title}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeChapter.id === "timers" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#3F76FF]/40 bg-[#3F76FF]/5 p-4">
                <div>
                  <div className="text-xs font-semibold text-[#3F76FF]">
                    ACTIVE SERVER WORKLOG · TIM-248
                  </div>
                  <div className="mt-1 text-base font-bold text-custom-text-100">
                    Electron loopback auth retention &amp; tray sync
                  </div>
                  <div className="mt-1 text-xs text-custom-text-200">
                    POST /timer/start/ · Heartbeat synced every 30s · Auto-pause on quit
                  </div>
                </div>
                <div className="rounded-xl border border-custom-border-200 bg-custom-background-100 px-4 py-2.5 font-mono text-xl font-bold tabular-nums text-custom-text-100">
                  {formatTimer(elapsedSeconds)}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  {
                    ticket: "TIM-248",
                    user: "Priya B.",
                    duration: "01:27:43",
                    state: "Running",
                    color: "text-emerald-500",
                  },
                  {
                    ticket: "TIM-242",
                    user: "Aarav M.",
                    duration: "03:45:10",
                    state: "Logged",
                    color: "text-custom-primary-100",
                  },
                  {
                    ticket: "TIM-251",
                    user: "Maya K.",
                    duration: "02:10:05",
                    state: "Paused",
                    color: "text-amber-500",
                  },
                ].map((log) => (
                  <div
                    key={log.ticket}
                    className="rounded-xl border border-custom-border-200 bg-custom-background-90/40 p-3.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-custom-text-100">
                        {log.ticket}
                      </span>
                      <span className={`font-semibold ${log.color}`}>{log.state}</span>
                    </div>
                    <div className="mt-2 font-mono text-lg font-bold text-custom-text-100">
                      {log.duration}
                    </div>
                    <div className="mt-1 text-[11px] text-custom-text-300">
                      Assignee: {log.user}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeChapter.id === "screenshots" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-custom-border-200 bg-custom-background-90/50 px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <Camera className="h-4 w-4 text-emerald-500" />
                  <div>
                    <div className="text-xs font-semibold text-custom-text-100">
                      Automatic Screenshot Gallery · TIM-248
                    </div>
                    <div className="text-[11px] text-custom-text-300">
                      WebP multipart upload · Idle detection &amp; blur configurable
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-custom-border-200 bg-custom-background-100 px-2.5 py-1 text-[11px] font-medium text-custom-text-100">
                  <EyeOff className="h-3.5 w-3.5 text-[#3F76FF]" />
                  <span>{blurToggleAnim ? "Privacy Blur: ON" : "Privacy Blur: Preview"}</span>
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { time: "11:40 AM", app: "VS Code · preload.js", activity: "97%" },
                  { time: "11:45 AM", app: "Timely · Worklogs", activity: "95%" },
                  { time: "11:50 AM", app: "GitHub · PR #412", activity: "99%" },
                ].map((shot) => (
                  <div
                    key={shot.time}
                    className="overflow-hidden rounded-xl border border-custom-border-200 bg-custom-background-100"
                  >
                    <div
                      className={`h-28 bg-gradient-to-br from-[#3F76FF]/20 via-custom-background-90 to-emerald-500/20 p-3 transition-all duration-500 ${
                        blurToggleAnim ? "blur-sm" : ""
                      }`}
                    >
                      <div className="h-2 w-16 rounded bg-custom-text-300/30" />
                      <div className="mt-3 space-y-1.5">
                        <div className="h-2 w-full rounded bg-custom-text-300/20" />
                        <div className="h-2 w-4/5 rounded bg-custom-text-300/20" />
                        <div className="h-2 w-2/3 rounded bg-[#3F76FF]/35" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 text-xs">
                      <div>
                        <div className="font-medium text-custom-text-100">{shot.app}</div>
                        <div className="text-[11px] text-custom-text-300">{shot.time}</div>
                      </div>
                      <span className="font-semibold text-emerald-500">{shot.activity}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-custom-text-200">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Authenticated image streaming &amp; 10-minute owner deletion window.</span>
              </div>
            </div>
          )}

          {activeChapter.id === "sales" && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Active Pipeline", value: "$128,400", trend: "+18% MoM" },
                  { label: "Paid Invoices", value: "$48,200", trend: "98% on time" },
                  { label: "Signed Contracts", value: "14", trend: "3 awaiting sign" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-custom-border-200 bg-custom-background-90/50 p-3"
                  >
                    <div className="text-[11px] font-medium text-custom-text-300">{kpi.label}</div>
                    <div className="mt-1 text-lg font-bold text-custom-text-100">{kpi.value}</div>
                    <div className="mt-0.5 text-[11px] text-violet-400">{kpi.trend}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 rounded-xl border border-custom-border-200 bg-custom-background-90/40 p-3.5">
                {[
                  { id: "INV-2041", client: "Northstar Logistics", amt: "$12,800", status: "Paid" },
                  { id: "INV-2042", client: "Kestrel Fintech", amt: "$8,450", status: "Contract Signed" },
                  { id: "INV-2043", client: "Vanguard Retail", amt: "$6,050", status: "In Pipeline" },
                ].map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between rounded-lg border border-custom-border-200 bg-custom-background-100 px-3 py-2.5 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-custom-text-100">{row.client}</span>
                      <span className="ml-2 text-custom-text-300">{row.id}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-semibold text-custom-text-100">{row.amt}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-500">
                        <CheckCircle2 className="h-3 w-3" />
                        {row.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeChapter.id === "chat" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-custom-border-200 bg-custom-background-90/40 p-4">
                <div className="mb-3 flex items-center justify-between border-b border-custom-border-200 pb-2 text-xs font-semibold text-custom-text-100">
                  <span className="flex items-center gap-1.5">
                    <MessageSquare className="h-3.5 w-3.5 text-amber-500" />
                    #engineering-release
                  </span>
                  <span className="text-[11px] text-emerald-500">WebSocket Connected</span>
                </div>
                <div className="space-y-2.5 text-xs">
                  <div className="rounded-lg border border-custom-border-200 bg-custom-background-100 p-2.5">
                    <div className="font-semibold text-custom-text-100">Aarav</div>
                    <p className="mt-1 text-custom-text-200">
                      Notarized macOS .dmg and Linux .AppImage artifacts uploaded for v0.26.0.
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#3F76FF]/35 bg-[#3F76FF]/10 p-2.5">
                    <div className="font-semibold text-custom-text-100">Maya</div>
                    <p className="mt-1 text-custom-text-200">
                      Updated release spec in Pages and rotated staging tokens in Vault.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-custom-border-200 bg-custom-background-90/40 p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-custom-text-100">
                    <span className="flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-[#3F76FF]" />
                      Desktop Architecture Spec
                    </span>
                    <span className="text-[11px] text-custom-text-300">v4 · TipTap</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-custom-text-200">
                    Embedded Next.js standalone server boots on 127.0.0.1 with automatic port
                    discovery and retry queues.
                  </p>
                </div>

                <div className="rounded-xl border border-custom-border-200 bg-custom-background-90/40 p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-custom-text-100">
                    <span className="flex items-center gap-1.5">
                      <Lock className="h-3.5 w-3.5 text-emerald-500" />
                      Workspace Vault
                    </span>
                    <span className="text-[11px] text-custom-text-300">Role-Gated</span>
                  </div>
                  <p className="mt-1.5 text-xs text-custom-text-200">
                    14 shared credentials &amp; signing notes · Export ready
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeChapter.id === "servers" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    name: "prod-api-in-01",
                    env: "AWS · Production",
                    disk: "62% of 250 GB",
                    sites: "4 hosted sites",
                  },
                  {
                    name: "ws-realtime-eu-02",
                    env: "DigitalOcean · Live",
                    disk: "41% of 160 GB",
                    sites: "2 hosted sites",
                  },
                ].map((srv) => (
                  <div
                    key={srv.name}
                    className="rounded-xl border border-custom-border-200 bg-custom-background-90/40 p-3.5"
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
                    <div className="mt-1 text-[11px] text-custom-text-300">{srv.env}</div>
                    <div className="mt-3 flex items-center justify-between text-[11px] text-custom-text-200">
                      <span className="flex items-center gap-1">
                        <HardDrive className="h-3 w-3 text-cyan-400" />
                        {srv.disk}
                      </span>
                      <span>{srv.sites}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-custom-border-200 bg-custom-background-90/40 p-4">
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-custom-text-100">
                  <span>Analytics v2 · Weekly Output &amp; Tracked Hours</span>
                  <span className="inline-flex items-center gap-1 text-emerald-500">
                    <TrendingUp className="h-3.5 w-3.5" />
                    +14.2%
                  </span>
                </div>
                <div className="flex h-16 items-end gap-2 pt-2">
                  {[44, 66, 58, 86, 74, 94, 90].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-[#3F76FF] to-cyan-400/80"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Video Player Control Bar & Chapter Scrubber */}
          <div className="mt-5 border-t border-custom-border-200 pt-3">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-custom-text-200">
                <span className="inline-flex items-center rounded bg-[#3F76FF]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#3F76FF]">
                  Demo · {activeChapter.label}
                </span>
                <span className="text-custom-text-200">{activeChapter.caption}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onTogglePlay}
                  className="inline-flex items-center gap-1 rounded-lg border border-custom-border-200 bg-custom-background-90 px-2.5 py-1 text-[11px] font-medium text-custom-text-100 transition-colors hover:border-[#3F76FF]/50"
                >
                  {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  <span>{isPlaying ? "Pause" : "Play"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectChapter(0)}
                  aria-label="Restart demo"
                  className="inline-flex items-center justify-center rounded-lg border border-custom-border-200 bg-custom-background-90 p-1.5 text-custom-text-200 transition-colors hover:border-[#3F76FF]/50 hover:text-custom-text-100"
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* 6-Chapter Progress Scrubber */}
            <div className="grid grid-cols-6 gap-1.5">
              {HERO_DEMO_CHAPTERS.map((chapter, idx) => {
                const fillPct =
                  idx < activeChapterIndex
                    ? 100
                    : idx === activeChapterIndex
                      ? chapterProgress
                      : 0;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    aria-label={`Jump to ${chapter.label}`}
                    onClick={() => onSelectChapter(idx)}
                    className="group py-1 text-left focus:outline-none"
                  >
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-custom-background-80">
                      <div
                        className="h-full rounded-full bg-[#3F76FF] transition-[width] duration-75"
                        style={{ width: `${fillPct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="mt-1 flex items-center justify-between text-[10px] text-custom-text-300">
              <span>Interactive Module Walkthrough</span>
              <span className="font-mono">{Math.round(totalProgressPct)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
