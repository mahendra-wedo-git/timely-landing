import React from "react";
import { ArrowRight, Download } from "lucide-react";
import { getTimelyAppUrl } from "./app-links";

export const CtaSection: React.FC = () => (
  <section className="border-b border-custom-border-200 bg-custom-background-90/40 py-20 lg:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-custom-border-200 bg-custom-background-100 p-8 sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #3F76FF, transparent 70%)" }}
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-custom-border-200 bg-custom-background-90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-custom-primary-100">
            Ready When Your Team Is
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-custom-text-100 sm:text-4xl lg:text-5xl">
            Ship faster, track accurately, bill effortlessly.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-custom-text-200">
            Bring your projects, timers, sales pipelines, team chat, and servers into Timely—on the
            web or on macOS, Windows, and Linux.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href={getTimelyAppUrl("/")}
              className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-custom-primary-100 px-6 text-sm font-semibold text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-custom-primary-200 active:translate-y-0 sm:w-auto"
            >
              <span>Sign in to Workspace</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#desktop-app"
              className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-custom-border-300 bg-custom-background-90 px-6 text-sm font-semibold text-custom-text-100 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#3F76FF]/45 hover:bg-custom-background-80 active:translate-y-0 sm:w-auto"
            >
              <Download className="h-4 w-4 text-custom-primary-100 transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>Download Desktop App</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);
