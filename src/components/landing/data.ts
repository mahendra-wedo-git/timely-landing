import { IBentoFeature, IDesktopPlatform, IFaqItem, IModuleSlide } from "./types";

export const NAV_LINKS = [
  { label: "Features", href: "#modules" },
  { label: "Platform", href: "#platform" },
  { label: "Desktop App", href: "#desktop-app" },
  { label: "FAQ", href: "#faq" },
];

export const MODULE_SLIDES: IModuleSlide[] = [
  {
    id: "projects",
    tabLabel: "Projects & Gantt",
    eyebrow: "Issue Tracking · Cycles · Roadmaps",
    title: "Plan sprints, ship issues, and visualize timelines without tool sprawl.",
    description:
      "Organize engineering and delivery across Kanban boards, structured lists, Sprint Cycles, Modules, and interactive Gantt timelines—backed by rich filters and workspace views.",
    highlights: [
      "Drag-and-drop Kanban boards & custom project states",
      "Sprint Cycles, Modules, Estimates & Intake triage",
      "Interactive Gantt chart with dependency timelines",
      "Teamspaces, Drafts, Archives & Auto-close automations",
    ],
    badge: "Projects & Delivery",
    accentColor: "#3F76FF",
  },
  {
    id: "time-tracking",
    tabLabel: "Timers & Screenshots",
    eyebrow: "Server-Authoritative Worklogs",
    title: "Live ticket timers with automated, privacy-aware screenshot verification.",
    description:
      "Start, pause, resume, and stop timers directly on any ticket. Elapsed time is synchronized with the server via heartbeats while periodic screenshots verify active work.",
    highlights: [
      "Server-authoritative timer state synced across web & desktop",
      "Configurable capture intervals, idle timeout & blur mode",
      "Idempotent multipart uploads with authenticated WebP gallery",
      "Owner 10-minute review/delete window & admin audit logs",
    ],
    badge: "Time & Verification",
    accentColor: "#10B981",
  },
  {
    id: "sales-billing",
    tabLabel: "Sales & Invoicing",
    eyebrow: "CRM · Contracts · Payments",
    title: "Turn tracked hours and client pipelines into signed contracts and paid invoices.",
    description:
      "Manage leads through every stage, track client accounts, draft contracts, issue invoices, and monitor overdue balances and revenue trends inside one workspace.",
    highlights: [
      "Lead pipeline stages, follow-ups & conversion analytics",
      "Client directory with linked contracts & billing history",
      "Invoice generation, payment records & overdue alerts",
      "Revenue trend & top-performer charts in real time",
    ],
    badge: "Revenue Operations",
    accentColor: "#8B5CF6",
  },
  {
    id: "chat-docs",
    tabLabel: "Chat, Pages & Vault",
    eyebrow: "Real-Time Collaboration & Knowledge",
    title: "Keep team conversations, rich docs, stickies, and credentials in context.",
    description:
      "Discuss tickets in WebSocket-powered workspace chat, write versioned specs in the TipTap Pages editor, pin Stickies, and store team resources in Vault.",
    highlights: [
      "Real-time WebSocket workspace chat & quick actions",
      "Collaborative Markdown & rich-text Pages with version history",
      "Structured Vault for shared assets, notes & exports",
      "Personal Stickies & unified workspace notifications",
    ],
    badge: "Collaboration",
    accentColor: "#F59E0B",
  },
  {
    id: "servers-analytics",
    tabLabel: "Servers & Analytics",
    eyebrow: "Infrastructure & Executive Insights",
    title: "Monitor server health alongside worklog velocity and timeline trends.",
    description:
      "Track cloud providers, disk usage, environment badges, and hosted sites from your Servers panel while Analytics v2 surfaces team throughput and time distribution.",
    highlights: [
      "Multi-provider server registry with status & disk metrics",
      "Environment badges & hosted site inventory per server",
      "Analytics v2 insight cards, trend lines & heatmaps",
      "Exportable CSV/PDF reports across worklogs and issues",
    ],
    badge: "Ops & Intelligence",
    accentColor: "#06B6D4",
  },
];

export const BENTO_FEATURES: IBentoFeature[] = [
  {
    id: "command-palette",
    eyebrow: "Keyboard-First",
    title: "Instant Cmd+K Command Palette",
    description:
      "Jump to any workspace, project, ticket, cycle, or timer action in milliseconds without lifting your hands from the keyboard.",
    shortcut: "⌘ K",
    span: "wide",
    tags: ["Quick Navigation", "Create Issue", "Toggle Timer"],
  },
  {
    id: "hybrid-runtime",
    eyebrow: "Resilient Design",
    title: "Embedded Desktop + Cloud Sync",
    description:
      "Desktop runs an isolated Next.js standalone runtime on loopback with offline-resilient screenshot queues and real-time API sync.",
    span: "wide",
    tags: ["Electron 31", "Next.js Standalone", "Zero Drift Timers"],
  },
  {
    id: "rich-filters",
    eyebrow: "Precision Querying",
    title: "Rich Filters & Saved Workspace Views",
    description:
      "Slice issues, worklogs, and sales records by state, priority, assignee, labels, or date ranges and save views for your whole team.",
    tags: ["Custom Views", "Global Search", "Multi-Facet"],
  },
  {
    id: "automations",
    eyebrow: "Zero Busywork",
    title: "Built-in Project Automations",
    description:
      "Configure auto-archive and auto-close rules by month so backlogs stay clean and active boards stay focused.",
    tags: ["Auto-Archive", "Auto-Close", "Cycle Rollover"],
  },
  {
    id: "teamspaces-rbac",
    eyebrow: "Enterprise Governance",
    title: "Teamspaces, Roles & API Tokens",
    description:
      "Organize departments into Teamspaces with granular workspace permissions, webhooks, and scoped API tokens.",
    tags: ["RBAC", "Webhooks", "API Tokens"],
  },
];

export const DESKTOP_PLATFORMS: Record<
  "macos" | "windows" | "linux",
  IDesktopPlatform
> = {
  macos: {
    id: "macos",
    name: "macOS",
    tagline: "Signed & notarized universal desktop app for macOS",
    requirements: "macOS 12 Monterey or later · Apple Silicon & Intel",
    runtimeNote: "Native menu bar tray + macOS Screen Recording (TCC) integration",
    capabilities: [
      "Hardened runtime & Apple notarized .dmg installer",
      "Monochrome adaptive menu bar tray icon (light & dark)",
      "Fullscreen-safe hide-to-tray without orphaned spaces",
      "Auto-pause running ticket timers on sleep or quit",
    ],
    artifacts: [
      {
        label: "Download for macOS (.dmg)",
        format: ".dmg",
        arch: "Universal / arm64 & x64",
        size: "v0.26.0",
        href: "#download-macos-dmg",
        primary: true,
      },
    ],
  },
  windows: {
    id: "windows",
    name: "Windows",
    tagline: "Native NSIS installer with system tray background tracking",
    requirements: "Windows 10 / 11 (64-bit x64)",
    runtimeNote: "Embedded Next.js standalone server + Desktop & Start Menu shortcuts",
    capabilities: [
      "Guided NSIS installer with custom install directory support",
      "Persistent system tray icon with close-to-tray mode",
      "Multi-monitor desktopCapturer screenshot support",
      "Single-instance lock prevents duplicate windows",
    ],
    artifacts: [
      {
        label: "Download for Windows (.exe)",
        format: ".exe",
        arch: "x64 (NSIS Setup)",
        size: "v0.26.0",
        href: "#download-windows-exe",
        primary: true,
      },
    ],
  },
  linux: {
    id: "linux",
    name: "Linux",
    tagline: "Wayland PipeWire & X11 ready packages for modern distros",
    requirements: "Ubuntu, Debian, Fedora, Arch (x64) · X11 & Wayland",
    runtimeNote: "Built-in PipeWire portal stream capture + tray background mode",
    capabilities: [
      "Zero-config Wayland PipeWire & X11 screen capture",
      "Available as portable AppImage and Debian .deb package",
      "Persistent desktop tray & background timer heartbeats",
      "Graceful SIGTERM / window-close timer auto-pause",
    ],
    artifacts: [
      {
        label: "Download .AppImage",
        format: ".AppImage",
        arch: "x64 Portable",
        size: "v0.26.0",
        href: "#download-linux-appimage",
        primary: true,
      },
      {
        label: "Download .deb Package",
        format: ".deb",
        arch: "amd64 / x64",
        size: "v0.26.0",
        href: "#download-linux-deb",
      },
    ],
  },
};

export const FAQ_ITEMS: IFaqItem[] = [
  {
    id: "modules-included",
    question: "What modules are included inside a Timely workspace?",
    answer:
      "Every workspace brings together Projects & Issues (Kanban, Lists, Cycles, Modules, Gantt), server-synced Ticket Time Tracking & Automatic Screenshots, Sales CRM (Leads, Clients, Contracts, Invoices, Payment Records), Real-Time Team Chat, collaborative Pages & Vault, Server Infrastructure monitoring, and Analytics v2.",
  },
  {
    id: "time-tracking-privacy",
    question: "How do ticket timers and automatic screenshots handle accuracy and privacy?",
    answer:
      "Timers are server-authoritative: start, pause, resume, and heartbeat endpoints ensure accurate elapsed duration without client clock drift. Workspace tracker settings let admins configure capture intervals, idle timeouts, and optional screenshot blur. Team members can also review and delete their own captures within the server-enforced 10-minute grace window.",
  },
  {
    id: "desktop-os-support",
    question: "Which desktop operating systems does Timely support?",
    answer:
      "Timely Desktop (v0.26.0, powered by Electron 31) ships native builds for macOS (signed & notarized .dmg), Windows 10/11 (NSIS .exe x64), and Linux (.AppImage and .deb with both X11 and Wayland PipeWire screen capture support).",
  },
  {
    id: "web-desktop-sync",
    question: "Does Timely stay synchronized between the web app and desktop client?",
    answer:
      "Yes. Both the web application and the desktop app talk to the same workspace backend. Active ticket timers restore automatically on launch via GET /timer/active/, synchronize with periodic heartbeats, and auto-pause gracefully if you close or quit the desktop app.",
  },
  {
    id: "sales-and-servers",
    question: "How do Sales, Invoicing, and Server Monitoring connect with engineering?",
    answer:
      "Instead of maintaining separate tools for delivery, billing, and ops, Timely scopes them by workspace. Account leads track prospects, contracts, and invoices under Sales; engineers ship cycles and log time under Projects; and DevOps teams keep server inventory, disk capacity, and hosted site statuses visible under Servers.",
  },
];
