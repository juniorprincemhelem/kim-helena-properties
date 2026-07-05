"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How do I buy a property through KIM & HELENA?",
    a: "Browse the ledger, request a showing on any listing, and an agent will follow up within a business day to schedule a walkthrough and go over next steps.",
  },
  {
    q: "How do I list my property for sale?",
    a: "Email kimhelenaestate@gmail.com or call the office. We'll schedule a walkthrough, give you a valuation, and get photos taken within the week.",
  },
  {
    q: "What documents are required to close?",
    a: "This varies by state, but typically includes proof of funds or a mortgage pre-approval, a signed purchase agreement, and a title search. Your agent will give you the exact list for your transaction.",
  },
  {
    q: "How is property value calculated?",
    a: "We use recent comparable sales in the immediate area, current condition, and days-on-market trends for similar homes. We do not use automated estimates alone.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="max-w-4xl mx-auto px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-brass mb-3">Knowledge hub</p>
      <h2 className="font-display text-3xl md:text-4xl text-ink mb-10">Everything you need to know</h2>
      <div className="divide-y divide-line border-y border-line">
        {faqs.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q}>
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="w-full flex items-center justify-between py-5 text-left focus-ring"
                aria-expanded={isOpen}
              >
                <span className="font-display text-lg text-ink pr-6">{item.q}</span>
                <ChevronDown
                  size={20}
                  className={`shrink-0 text-forest transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isOpen && (
                <p className="text-ink/70 leading-relaxed pb-5 pr-10">{item.a}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}