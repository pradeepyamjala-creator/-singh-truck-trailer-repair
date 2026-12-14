'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, MessageSquare, Wrench } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/constants';

export default function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-brand-navy/98 backdrop-blur-md border-t-2 border-brand-red px-3 py-2 shadow-2xl">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* Call Now */}
        <a
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-brand-red active:bg-brand-redHover text-white shadow-md text-center transition-transform active:scale-95"
          aria-label="Call Emergency Roadside Assistance"
        >
          <Phone className="w-5 h-5 mb-0.5 animate-pulse" />
          <span className="text-[11px] font-black uppercase tracking-wider leading-none">
            Call Now
          </span>
          <span className="text-[9px] text-red-100 mt-0.5 leading-none font-bold">
            469-929-4007
          </span>
        </a>

        {/* Text Us */}
        <a
          href={`sms:${BUSINESS_INFO.smsRaw}?body=Emergency%20Roadside%20Assistance%20Needed:%20`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-brand-navyLight border border-brand-navyBorder active:bg-brand-navy text-white text-center transition-transform active:scale-95"
          aria-label="Text Us for Roadside Assistance"
        >
          <MessageSquare className="w-5 h-5 mb-0.5 text-amber-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider leading-none">
            Text Us
          </span>
          <span className="text-[9px] text-slate-300 mt-0.5 leading-none">
            Direct SMS
          </span>
        </a>

        {/* Request Service */}
        <Link
          href="/roadside-assistance"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-brand-navyLight border border-amber-400/50 active:bg-brand-navy text-amber-300 text-center transition-transform active:scale-95"
          aria-label="Submit Online Roadside Assistance Request"
        >
          <Wrench className="w-5 h-5 mb-0.5 text-amber-400" />
          <span className="text-[11px] font-bold uppercase tracking-wider leading-none">
            Request
          </span>
          <span className="text-[9px] text-slate-300 mt-0.5 leading-none">
            GPS Intake
          </span>
        </Link>
      </div>
    </div>
  );
}
