"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "./data";

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-16 border-b border-custom-border-200 bg-custom-background-100 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-custom-border-200 bg-custom-background-90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-custom-primary-100">
            Frequently Asked Questions
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.025em] text-custom-text-100 sm:text-4xl">
            Everything you need to know about Timely.
          </h2>
          <p className="mt-3 text-base text-custom-text-200">
            Answers on workspace modules, server-synced timers, screenshot privacy, and desktop
            installers.
          </p>
        </div>

        <div className="mt-12 divide-y divide-custom-border-200 overflow-hidden rounded-2xl border border-custom-border-200 bg-custom-background-90/30">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div
                key={item.id}
                className={`transition-colors duration-300 ${
                  isOpen ? "bg-custom-background-100" : "bg-custom-background-100/70"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-custom-background-90/70"
                >
                  <span
                    className={`text-sm font-semibold transition-colors duration-200 sm:text-base ${
                      isOpen
                        ? "text-custom-primary-100"
                        : "text-custom-text-100 group-hover:text-custom-primary-100"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? "border-[#3F76FF]/40 bg-[#3F76FF]/10 text-custom-primary-100"
                        : "border-custom-border-200 bg-custom-background-90 text-custom-text-300 group-hover:border-[#3F76FF]/40 group-hover:text-custom-primary-100"
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`px-6 pb-5 pt-0 text-sm leading-relaxed text-custom-text-200 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "translate-y-0" : "-translate-y-1"
                      }`}
                    >
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
