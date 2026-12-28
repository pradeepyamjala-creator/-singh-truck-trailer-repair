import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MessageSquare, MapPin, Clock, ShieldCheck, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO, CONFIRMED_SERVICES, SERVICE_AREAS } from '@/lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy border-t-2 border-brand-navyBorder text-slate-300">
      {/* Emergency dispatch bar atop footer */}
      <div className="bg-brand-navyLight border-b border-brand-navyBorder py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <h3 className="font-heading font-black text-xl md:text-2xl text-white uppercase tracking-wider">
              HEAVY-DUTY BREAKDOWN NEAR PARKER, TX?
            </h3>
            <p className="text-sm text-slate-300">
              Immediate mobile commercial truck &amp; trailer roadside assistance within 30 miles of Parker, TX.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm tracking-wide transition-all shadow-md glow-red uppercase"
            >
              <Phone className="w-4 h-4" />
              <span>CALL NOW: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={`sms:${BUSINESS_INFO.smsRaw}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-navy border border-amber-400/40 hover:border-amber-400 text-amber-300 hover:text-white font-semibold text-sm tracking-wide transition-all uppercase"
            >
              <MessageSquare className="w-4 h-4 text-amber-400" />
              <span>TEXT US</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-amber-400/40 bg-brand-navyLight shrink-0">
                <Image
                  src="/logo-badge.png"
                  alt="Singh Truck & Trailer Repair"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h4 className="font-heading font-black text-lg text-white uppercase tracking-wider leading-tight">
                  SINGH TRUCK &amp; TRAILER
                </h4>
                <p className="text-xs text-amber-400 font-semibold uppercase tracking-widest">
                  MOBILE REPAIR SERVICE
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed font-medium">
              Mobile roadside assistance and heavy-duty truck and trailer repair specializing in commercial semi-trucks, tractor-trailers, and fleet support within our 30-mile Parker service area.
            </p>

            <div className="pt-2 space-y-2 text-xs text-slate-200">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-semibold">{BUSINESS_INFO.operatingHours}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Mobile Service — 30-mile radius of Parker, TX</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-red shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="hover:text-amber-400 font-bold text-white transition-colors">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <a href={`mailto:${BUSINESS_INFO.email}`} className="block break-all text-amber-300 hover:underline">{BUSINESS_INFO.email}</a>
            </div>
          </div>

          {/* Confirmed Services */}
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-wider text-base mb-4 border-b border-brand-navyBorder pb-2 flex items-center justify-between">
              Confirmed Services
              <span className="text-[10px] bg-brand-navyLight text-amber-400 px-2 py-0.5 rounded font-mono font-bold">Mobile</span>
            </h4>
            <ul className="space-y-2.5 text-sm">
              {CONFIRMED_SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
                    <span>{s.title}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/roadside-assistance"
                  className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1.5 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
                  <span>Request Emergency Dispatch &rarr;</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Primary Service Areas */}
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-wider text-base mb-4 border-b border-brand-navyBorder pb-2 flex items-center justify-between">
              Parker-Area Coverage
              <Link href="/service-areas" className="text-xs text-amber-400 hover:underline">
                View All &rarr;
              </Link>
            </h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs text-slate-300">
              {SERVICE_AREAS.slice(0, 12).map((area) => (
                <span key={area.city} className="flex items-center gap-1 hover:text-white transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red inline-block" />
                  {area.city}, {area.state}
                </span>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-brand-navyBorder text-xs text-slate-300">
              <p className="font-bold text-amber-400 mb-1">Interstate Corridors Covered:</p>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                US-75 &bull; SH-121 &bull; PGBT &bull; I-635 &bull; I-30 &bull; US-380 &bull; DNT &bull; SH-78
              </p>
            </div>
          </div>

          {/* Quick links & Dispatch */}
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-wider text-base mb-4 border-b border-brand-navyBorder pb-2">
              Customer &amp; Fleet Access
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/fleet-services" className="hover:text-white transition-colors">
                  Commercial Fleet Services
                </Link>
              </li>
              <li>
                <Link href="/roadside-assistance" className="hover:text-white transition-colors">
                  Online Breakdown Form
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Service &amp; Equipment Gallery
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Our Mobile Operation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Dispatch
                </Link>
              </li>
            </ul>

            <div className="mt-6 p-3.5 rounded-xl bg-brand-navyLight border border-brand-navyBorder text-xs text-slate-300">
              <p className="font-bold text-amber-400 mb-0.5 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                No Shop Wait Times
              </p>
              <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
                We are 100% mobile. Technicians come directly to your truck or trailer location.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom copyright & legal */}
        <div className="mt-12 pt-8 border-t border-brand-navyBorder flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved. Heavy-duty mobile truck &amp; trailer roadside repair.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>&bull;</span>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>&bull;</span>
            <Link href="/service-disclaimer" className="hover:text-white transition-colors">
              Service Disclaimer
            </Link>
            <span>&bull;</span>
            <Link href="/admin" className="text-amber-400 hover:text-white transition-colors font-bold">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
