"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { AppLogoWithText } from "@/components/brand/timely-logo";
import { getTimelyAppUrl } from "./app-links";

const FOOTER_COLUMNS = [
  {
    title: "Core Modules",
    links: [
      { label: "Projects & Issues", href: "#modules" },
      { label: "Cycles & Gantt", href: "#modules" },
      { label: "Ticket Time Tracking", href: "#modules" },
      { label: "Auto Screenshots", href: "#modules" },
    ],
  },
  {
    title: "Business & Ops",
    links: [
      { label: "Sales CRM & Leads", href: "#modules" },
      { label: "Contracts & Invoices", href: "#modules" },
      { label: "Team Chat & Pages", href: "#modules" },
      { label: "Servers & Analytics", href: "#modules" },
    ],
  },
  {
    title: "Desktop App",
    links: [
      { label: "macOS (.dmg)", href: "#desktop-app" },
      { label: "Windows (.exe)", href: "#desktop-app" },
      { label: "Linux (.AppImage / .deb)", href: "#desktop-app" },
      { label: "Platform Architecture", href: "#platform" },
    ],
  },
  {
    title: "Workspace",
    links: [
      { label: "Sign in", href: getTimelyAppUrl("/") },
      { label: "Forgot Password", href: getTimelyAppUrl("/accounts/forgot-password") },
      { label: "Frequently Asked Questions", href: "#faq" },
    ],
  },
];

export const LandingFooter: React.FC = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme?.includes("dark");

  return (
    <footer className="bg-custom-background-100 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          <div className="col-span-2">
            <Link href="/" aria-label="Timely Home" className="inline-block">
              <AppLogoWithText mode={isDark ? "light" : "dark"} width={128} height={29} />
            </Link>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-custom-text-300">
              Enterprise project management, verified time tracking, sales billing, team chat, and
              server operations—unified across web and native desktop.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-custom-text-100">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs text-custom-text-200 transition-colors hover:text-custom-text-100"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-custom-border-200 pt-6 text-xs text-custom-text-300 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Timely. All rights reserved.</span>
          <span>v0.26.0 · Next.js 14 &amp; Electron 31 Desktop</span>
        </div>
      </div>
    </footer>
  );
};
