'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  ChevronDown,
  ChevronUp,
  HelpCircle,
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
    <div className="bg-slate-50 min-h-screen text-slate-900">
      {/* Header */}
      <section className="py-16 bg-brand-navy border-b border-brand-navyBorder text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-amber-400 tracking-widest uppercase">
              HELP &amp; INFORMATION
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight">
              FREQUENTLY ASKED QUESTIONS
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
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
                className="bg-white border-2 border-slate-200 rounded-2xl overflow-hidden shadow-card hover:border-brand-navy transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-300 flex items-center justify-center text-xs font-mono font-bold text-brand-red shrink-0">
                      {index + 1 < 10 ? `0${index + 1}` : index + 1}
                    </span>
                    <h2 className="font-heading font-black text-base sm:text-lg text-slate-900 uppercase tracking-wide">
                      {faq.question}
                    </h2>
                  </div>

                  <div className="shrink-0 p-1.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-600">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-brand-red" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 bg-slate-50/50">
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed pl-11 font-medium">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-12 p-8 rounded-2xl bg-white border-2 border-slate-200 text-center space-y-4 shadow-card">
          <div className="w-12 h-12 rounded-full bg-red-50 border border-red-300 text-brand-red flex items-center justify-center mx-auto">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-black text-2xl text-slate-900 uppercase tracking-wider">
            Have a Specific Question About Your Breakdown?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed font-medium">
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
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-navy hover:bg-slate-800 text-white text-sm font-bold uppercase tracking-wider transition-all shadow"
            >
              <span>Contact Us Online</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
