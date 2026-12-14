'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X, ShieldAlert, Wrench, Clock, MapPin } from 'lucide-react';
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
    <header className="sticky top-0 z-50 w-full bg-brand-black/95 backdrop-blur-md border-b border-brand-borderDark shadow-xl">
      {/* Top emergency dispatch utility bar */}
      <div className="bg-brand-navy border-b border-brand-borderDark/60 py-1.5 px-4 text-xs font-medium text-brand-silver">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-brand-amber font-semibold">
              <span className="inline-block w-2 h-2 rounded-full bg-brand-amber animate-pulse" />
              24/7 Mobile Roadside Assistance
            </span>
            <span className="hidden sm:flex items-center gap-1 text-gray-300">
              <MapPin className="w-3.5 h-3.5 text-brand-silver" />
              DFW & North Texas Corridors
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-gray-300">
              Commercial Semi-Truck & Trailer Specialists
            </span>
            <Link
              href="/admin"
              className="text-[11px] text-gray-400 hover:text-white transition-colors underline-offset-2 hover:underline"
            >
              Staff Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo badge and branding */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-brand-silver/50 group-hover:border-brand-red transition-all shadow-md bg-brand-navy shrink-0">
              <Image
                src="/logo-badge.png"
                alt="Singh Truck & Trailer Repair Badge"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-black text-lg md:text-xl tracking-wider text-white uppercase group-hover:text-brand-silver transition-colors leading-tight">
                SINGH TRUCK &amp; TRAILER
              </span>
              <span className="text-[11px] md:text-xs font-semibold text-brand-amber tracking-widest uppercase">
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
                  className={`px-3 py-2 rounded-md text-sm font-semibold transition-all ${
                    isActive
                      ? 'text-brand-amber bg-brand-navy border border-brand-borderDark'
                      : 'text-gray-200 hover:text-white hover:bg-brand-navy/60'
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
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm tracking-wide transition-all shadow-lg glow-red uppercase active:scale-95"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              <span>CALL NOW: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex items-center gap-2 xl:hidden">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center justify-center p-2 rounded-lg bg-brand-red text-white sm:hidden"
              aria-label="Call Emergency Service"
            >
              <Phone className="w-5 h-5" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-gray-200 hover:text-white hover:bg-brand-navy border border-brand-borderDark transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-brand-navy/98 border-b border-brand-borderDark px-4 pt-3 pb-6 space-y-1.5 shadow-2xl">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-md text-base font-semibold transition-colors ${
                  isActive
                    ? 'text-brand-amber bg-brand-black border border-brand-borderDark'
                    : 'text-gray-200 hover:bg-brand-black/50 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="pt-4 border-t border-brand-borderDark/80 flex flex-col gap-2.5">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-brand-red text-white font-bold text-center tracking-wider uppercase shadow-md glow-red"
            >
              <Phone className="w-5 h-5" />
              CALL NOW: {BUSINESS_INFO.phoneDisplay}
            </a>
            <Link
              href="/roadside-assistance"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-brand-black border border-brand-amber text-brand-amber font-bold text-center tracking-wide uppercase hover:bg-brand-amber hover:text-brand-black transition-all"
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
