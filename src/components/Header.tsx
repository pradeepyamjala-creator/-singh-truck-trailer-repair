'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X, Wrench, MapPin, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/constants';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Our Services' },
  { href: '/roadside-assistance', label: 'Roadside Assistance' },
  { href: '/service-areas', label: 'Service Areas' },
  { href: '/fleet-services', label: 'Fleet Services' },
  { href: '/about', label: 'About Us' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/contact', label: 'Contact Us' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-brand-navy shadow-lg border-b border-brand-navyBorder">
      {/* Top emergency dispatch utility bar */}
      <div className="bg-brand-navyLight border-b border-brand-navyBorder py-2 px-4 text-xs font-medium text-slate-300">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-400 font-bold tracking-wide">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              24/7 Mobile Roadside Assistance
            </span>
            <span className="hidden sm:flex items-center gap-1 text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-brand-red" />
              Dallas–Fort Worth &amp; North Texas Corridors
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-slate-200 font-medium">
              Commercial Heavy-Duty Truck &amp; Semi-Trailer Specialists
            </span>
            <Link
              href="/admin"
              className="text-xs text-amber-300 hover:text-white transition-colors font-semibold"
            >
              Staff Portal &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo badge and branding */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-white/60 group-hover:border-brand-red transition-all shadow-md bg-white shrink-0 p-0.5">
              <Image
                src="/logo-badge.png"
                alt="Singh Truck & Trailer Repair Badge"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-black text-xl md:text-2xl tracking-wide text-white uppercase group-hover:text-amber-400 transition-colors leading-none">
                SINGH TRUCK &amp; TRAILER
              </span>
              <span className="text-[11px] md:text-xs font-bold text-amber-400 tracking-widest uppercase mt-1">
                MOBILE REPAIR &bull; DFW 24/7
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-bold tracking-wide transition-all ${
                    isActive
                      ? 'text-amber-400 bg-brand-navyLight border border-brand-navyBorder'
                      : 'text-white hover:text-amber-300 hover:bg-brand-navyLight/70'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Emergency Call Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-black text-base tracking-wider transition-all shadow-lg glow-red uppercase active:scale-95"
            >
              <Phone className="w-5 h-5 animate-bounce" />
              <span>CALL: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex items-center gap-2 xl:hidden">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center justify-center p-2.5 rounded-xl bg-brand-red text-white sm:hidden shadow-md"
              aria-label="Call Emergency Service"
            >
              <Phone className="w-5 h-5" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-white hover:bg-brand-navyLight border border-brand-navyBorder transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-brand-navy border-b border-brand-navyBorder px-4 pt-3 pb-6 space-y-1.5 shadow-2xl">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg text-base font-bold transition-colors ${
                  isActive
                    ? 'text-amber-400 bg-brand-navyLight border border-brand-navyBorder'
                    : 'text-white hover:bg-brand-navyLight/60'
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="pt-4 border-t border-brand-navyBorder flex flex-col gap-2.5">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-brand-red text-white font-heading font-black text-lg tracking-wider uppercase shadow-md glow-red"
            >
              <Phone className="w-5 h-5" />
              CALL NOW: {BUSINESS_INFO.phoneDisplay}
            </a>
            <Link
              href="/roadside-assistance"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-brand-navyLight border-2 border-amber-400 text-amber-400 font-bold text-center tracking-wide uppercase hover:bg-amber-400 hover:text-black transition-all"
            >
              <Wrench className="w-5 h-5" />
              Request Roadside Assistance
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
