"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { ArrowRight, Download, Menu, Moon, Sun, X } from "lucide-react";
import { AppLogo, AppLogoWithText } from "@/components/brand/timely-logo";
import { getTimelyAppUrl } from "./app-links";
import { NAV_LINKS } from "./data";

export const LandingNavbar: React.FC = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const scrollHost = document.getElementById("landing-scroll-container");
    const target: HTMLElement | Window = scrollHost ?? window;
    const onScroll = () => {
      const offset = scrollHost ? scrollHost.scrollTop : window.scrollY;
      setScrolled((prev) => {
        if (offset > 36) return true;
        if (offset < 12) return false;
        return prev;
      });
    };
    onScroll();
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = mounted && resolvedTheme?.includes("dark");

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <header
      className={`sticky top-0 z-50 h-[76px] w-full bg-transparent transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? "pointer-events-none px-4 pt-4 sm:px-6" : "px-0 pt-0"
      }`}
    >
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between border transition-[max-width,height,padding,border-radius,border-color,background-color,gap] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "h-14 w-full max-w-[440px] gap-2.5 rounded-full border-custom-border-200 bg-custom-background-100/80 px-3 backdrop-blur-xl md:max-w-[700px] md:gap-3 md:px-3.5"
            : "h-[76px] w-full max-w-[1280px] gap-4 rounded-none border-transparent bg-transparent px-4 sm:px-6 lg:px-8"
        }`}
      >
        {/* Brand: Smooth crossfade & width morph between full wordmark and compact pill icon */}
        <div className="flex flex-shrink-0 items-center">
          <Link
            href="/"
            className="relative flex items-center focus:outline-none"
            aria-label="Timely Home"
          >
            {/* Compact Scrolled Logo Mark */}
            <span
              className={`inline-flex items-center justify-center overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                scrolled
                  ? "h-9 w-9 scale-100 opacity-100"
                  : "pointer-events-none h-9 w-0 scale-75 opacity-0"
              }`}
            >
              <AppLogo
                mode={isDark ? "light" : "dark"}
                width={22}
                height={22}
                className="flex-shrink-0"
              />
            </span>

            {/* Full Wordmark Logo */}
            <span
              className={`inline-flex items-center overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                scrolled
                  ? "pointer-events-none w-0 scale-95 opacity-0"
                  : "w-[136px] scale-100 opacity-100"
              }`}
            >
              <AppLogoWithText
                mode={isDark ? "light" : "dark"}
                width={136}
                height={32}
                className="flex-shrink-0"
              />
            </span>
          </Link>

          <span
            aria-hidden="true"
            className={`hidden h-5 bg-custom-border-200 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:block ${
              scrolled ? "ml-3.5 w-px opacity-100" : "ml-0 w-0 opacity-0"
            }`}
          />
        </div>

        {/* Desktop Nav */}
        <nav
          className={`hidden items-center transition-[gap] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex ${
            scrolled ? "gap-1.5" : "gap-2.5"
          }`}
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium text-custom-text-200 transition-all duration-200 hover:bg-custom-background-90/80 hover:text-custom-text-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div
          className={`hidden flex-shrink-0 items-center transition-[gap] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex ${
            scrolled ? "gap-2" : "gap-3"
          }`}
        >
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={`inline-flex h-9 w-9 items-center justify-center border border-custom-border-200 bg-custom-background-90 text-custom-text-200 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-custom-border-300 hover:text-custom-text-100 ${
              scrolled ? "rounded-full" : "rounded-lg"
            }`}
          >
            {mounted ? (
              isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 opacity-0" />
            )}
          </button>

          <a
            href={getTimelyAppUrl("/")}
            className={`inline-flex h-9 items-center whitespace-nowrap border border-custom-border-200 bg-custom-background-100 px-4 text-sm font-medium text-custom-text-100 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] hover:border-custom-border-300 hover:bg-custom-background-90 active:translate-y-0 ${
              scrolled ? "rounded-full" : "rounded-lg"
            }`}
          >
            Sign in
          </a>

          <a
            href="#desktop-app"
            className={`group inline-flex h-9 items-center gap-1.5 whitespace-nowrap bg-[#3F76FF] px-4 text-sm font-medium text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] hover:bg-[#325ECC] active:translate-y-0 ${
              scrolled ? "rounded-full" : "rounded-lg"
            }`}
          >
            <Download
              className={`flex-shrink-0 transition-all duration-300 ${
                scrolled ? "w-0 opacity-0" : "h-3.5 w-3.5 opacity-100"
              }`}
            />
            <span>{scrolled ? "Get App" : "Get Desktop App"}</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={`inline-flex h-9 w-9 items-center justify-center border border-custom-border-200 bg-custom-background-90 text-custom-text-200 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled ? "rounded-full" : "rounded-lg"
            }`}
          >
            {mounted && (isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />)}
          </button>

          <a
            href={getTimelyAppUrl("/")}
            className={`inline-flex h-9 items-center overflow-hidden whitespace-nowrap bg-[#3F76FF] text-xs font-medium text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled
                ? "w-auto rounded-full px-3.5 opacity-100"
                : "pointer-events-none w-0 px-0 opacity-0"
            }`}
          >
            Sign in
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className={`inline-flex h-9 w-9 items-center justify-center border border-custom-border-200 bg-custom-background-90 text-custom-text-100 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled ? "rounded-full" : "rounded-lg"
            }`}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`pointer-events-auto border border-custom-border-200 bg-custom-background-100 px-4 py-4 transition-all duration-300 md:hidden ${
            scrolled ? "mx-auto mt-2.5 max-w-[440px] rounded-2xl" : "border-x-0 border-b border-t"
          }`}
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-custom-text-200 hover:bg-custom-background-90 hover:text-custom-text-100"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-custom-border-200 pt-3">
              <a
                href={getTimelyAppUrl("/")}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-custom-border-200 bg-custom-background-90 text-sm font-medium text-custom-text-100"
              >
                <span>Sign in to Workspace</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#desktop-app"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#3F76FF] text-sm font-medium text-white"
              >
                <Download className="h-4 w-4" />
                <span>Download Desktop App</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
