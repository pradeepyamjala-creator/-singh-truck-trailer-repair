'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  Wrench,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  AlertTriangle,
} from 'lucide-react';
import { FAQS, BUSINESS_INFO } from '@/lib/constants';

export default function FAQsPage() {
  const [openIds, setOpenIds] = useState<string[]>([FAQS[0].id, FAQS[1].id]);

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-brand-black min-h-screen text-white">
      {/* Header */}
      <section className="py-16 bg-gradient-to-b from-brand-navy to-brand-black border-b border-brand-borderDark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-brand-amber tracking-widest uppercase">
              HELP &amp; INFORMATION
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight">
              FREQUENTLY ASKED QUESTIONS
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Find clear, straightforward answers regarding our mobile heavy-duty roadside repair operations, services offered, and breakdown dispatch procedures.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs List */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className="bg-brand-navy/60 border border-brand-borderDark rounded-2xl overflow-hidden shadow-lg transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-brand-navy transition-colors"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-brand-black border border-brand-borderDark flex items-center justify-center text-xs font-mono font-bold text-brand-amber shrink-0">
                      {index + 1 < 10 ? `0${index + 1}` : index + 1}
                    </span>
                    <h2 className="font-heading font-bold text-base sm:text-lg text-white uppercase tracking-wide">
                      {faq.question}
                    </h2>
                  </div>

                  <div className="shrink-0 p-1.5 rounded-lg bg-brand-black border border-brand-borderDark text-brand-silver">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-brand-amber" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-brand-borderDark/60 bg-brand-black/40">
                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed pl-10">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-12 p-8 rounded-2xl bg-brand-navy border border-brand-borderDark text-center space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-full bg-brand-black border border-brand-amber text-brand-amber flex items-center justify-center mx-auto">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-bold text-2xl text-white uppercase tracking-wider">
            Have a Specific Question About Your Breakdown?
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
            Every commercial breakdown situation is unique. Our team is available by phone to discuss your equipment, location, parts requirements, and estimated dispatch.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-black text-base uppercase tracking-wider shadow-lg glow-red transition-all"
            >
              <Phone className="w-5 h-5" />
              <span>Call Dispatch: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-black border border-brand-borderDark text-white hover:border-gray-400 text-sm font-semibold uppercase tracking-wider transition-all"
            >
              <span>Contact Us Online</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
