"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { homeFaqs } from "../data/faqs";

export default function HomeFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative w-full bg-[#f6f6fa] text-[#1a1a1a] py-24 md:py-32 px-4 md:px-12 lg:px-24 border-t border-black/5"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-black/50 mb-4">
            / Common Questions
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter text-[#3533CD] leading-[0.9] mb-6">
            Clear{" "}
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: "1px #0f172a" }}
            >
              Answers
            </span>
          </h2>
          <p className="font-sans text-base md:text-lg text-black/65 font-light leading-relaxed max-w-md">
            Everything US founders and marketing leads ask before partnering with Webier Studio on Next.js development, technical SEO, and AI systems.
          </p>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-3">
          {homeFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={faq.question}
                className="bg-white/80 backdrop-blur-sm border border-black/5 rounded-2xl overflow-hidden transition-colors hover:border-[#3533cd]/25"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left p-6 md:p-7 cursor-pointer"
                  >
                    <span className="font-display font-bold text-lg md:text-xl text-black leading-snug">
                      {faq.question}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#f6f6fa] border border-black/10 flex items-center justify-center text-[#3533cd] shrink-0">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-6 md:px-7 pb-6 md:pb-7 pt-0"
                >
                  <p className="font-sans text-sm md:text-base text-black/70 font-light leading-relaxed border-t border-black/5 pt-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

