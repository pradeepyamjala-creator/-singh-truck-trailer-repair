'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X, MapPin, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/constants';

const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/service-areas', label: 'Service Areas' },
  { href: '/fleet-services', label: 'Fleet' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/contact', label: 'Contact' },
];
const MOBILE_LINKS = [
  { href: '/', label: 'Home' },
  ...NAV_LINKS,
  { href: '/roadside-assistance', label: 'Request Roadside Assistance' },
  { href: '/about', label: 'About Us' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/admin', label: 'Staff Portal' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 bg-brand-navy text-white shadow-lg">
      <div className="bg-brand-navyLight border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-3 py-2 text-xs">
          <span className="text-amber-300 font-semibold">Roadside Assistance • 8 AM–10 PM CT</span>
          <span className="hidden sm:flex items-center gap-1 text-slate-300"><MapPin className="w-3.5 h-3.5" /> 30-mile radius of Parker, TX</span>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[74px] flex items-center justify-between gap-3">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5 min-w-0 shrink-0" aria-label="Singh Truck and Trailer Repair home">
          <div className="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0">
            <Image src="/logo-badge.png" alt="" fill priority sizes="48px" className="object-contain" />
          </div>
          <div className="leading-none">
            <span className="block font-heading font-bold text-lg sm:text-xl uppercase text-white">Singh</span>
            <span className="block text-[10px] sm:text-xs font-semibold text-amber-300 uppercase mt-1">Truck &amp; Trailer Repair</span>
          </div>
        </Link>
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined} className={`px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${pathname === link.href ? 'bg-brand-navyLight text-amber-300' : 'text-white hover:text-amber-300'}`}>{link.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 shrink-0">
          <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="inline-flex items-center gap-2 justify-center bg-brand-red hover:bg-brand-redHover rounded-lg px-3 py-3 sm:px-4 font-bold text-white whitespace-nowrap" aria-label={`Call dispatch at ${BUSINESS_INFO.phoneDisplay}`}>
            <Phone className="w-5 h-5 shrink-0" /><span className="hidden sm:inline">{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <a href={`sms:${BUSINESS_INFO.smsRaw}`} aria-label="Text dispatch" className="hidden lg:inline-flex items-center justify-center gap-2 rounded-lg border border-amber-400/60 text-amber-300 px-3 py-3 font-bold"><MessageSquare className="w-5 h-5" /><span>Text</span></a>
          <button type="button" onClick={() => setOpen(!open)} className="xl:hidden border border-white/20 p-2.5 rounded-lg" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav">{open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
        </div>
      </div>
      {open && <nav id="mobile-nav" aria-label="Mobile navigation" className="xl:hidden bg-brand-navyLight max-h-[65vh] overflow-y-auto p-4 border-t border-white/10">
        {MOBILE_LINKS.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={pathname === link.href ? 'page' : undefined} className={`block px-4 py-3 rounded-lg text-sm font-semibold ${pathname === link.href ? 'text-amber-300 bg-brand-navy' : 'text-white hover:bg-brand-navy'}`}>{link.label}</Link>)}
      </nav>}
    </header>
  );
}
