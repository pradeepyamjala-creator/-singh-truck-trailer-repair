import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MessageSquare, MapPin, Clock, ShieldCheck, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO, CONFIRMED_SERVICES, SERVICE_AREAS } from '@/lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-black border-t-2 border-brand-borderDark text-gray-300">
      {/* Emergency dispatch bar atop footer */}
      <div className="bg-brand-navy border-b border-brand-borderDark py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <h3 className="font-heading font-black text-xl md:text-2xl text-white uppercase tracking-wider">
              HEAVY-DUTY BREAKDOWN ON A DFW CORRIDOR?
            </h3>
            <p className="text-sm text-brand-silver">
              Immediate mobile commercial truck &amp; trailer roadside assistance across North Texas.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm tracking-wide transition-all shadow-md glow-red uppercase"
            >
              <Phone className="w-4 h-4" />
              <span>CALL NOW: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={`sms:${BUSINESS_INFO.smsRaw}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-brand-black border border-brand-silver/30 hover:border-white text-white font-semibold text-sm tracking-wide transition-all uppercase"
            >
              <MessageSquare className="w-4 h-4 text-brand-amber" />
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
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-brand-silver/50 bg-brand-navy shrink-0">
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
                <p className="text-xs text-brand-amber font-semibold uppercase tracking-widest">
                  MOBILE REPAIR SERVICE
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed">
              Mobile roadside assistance and heavy-duty truck and trailer repair specializing in commercial semi-trucks, tractor-trailers, and fleet support throughout North Texas.
            </p>

            <div className="pt-2 space-y-2 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-amber shrink-0" />
                <span>{BUSINESS_INFO.operatingHours}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-amber shrink-0" />
                <span>Mobile Service — Dallas-Fort Worth &amp; North TX</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-red shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="hover:text-white font-bold text-white">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Confirmed Services */}
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-wider text-base mb-4 border-b border-brand-borderDark pb-2 flex items-center justify-between">
              Confirmed Services
              <span className="text-[10px] bg-brand-navy text-brand-amber px-2 py-0.5 rounded font-mono">Mobile</span>
            </h4>
            <ul className="space-y-2.5 text-sm">
              {CONFIRMED_SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-brand-amber group-hover:translate-x-0.5 transition-transform" />
                    <span>{s.title}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/roadside-assistance"
                  className="text-brand-amber hover:text-white font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-brand-amber" />
                  <span>Request Emergency Dispatch &rarr;</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Primary Service Areas */}
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-wider text-base mb-4 border-b border-brand-borderDark pb-2 flex items-center justify-between">
              DFW Service Hubs
              <Link href="/service-areas" className="text-xs text-brand-silver hover:text-brand-amber">
                View All 20 &rarr;
              </Link>
            </h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs text-gray-400">
              {SERVICE_AREAS.slice(0, 12).map((area) => (
                <span key={area.city} className="flex items-center gap-1 hover:text-white transition-colors">
                  <span className="w-1 h-1 rounded-full bg-brand-red inline-block" />
                  {area.city}, {area.state}
                </span>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-brand-borderDark/60 text-xs text-gray-400">
              <p className="font-semibold text-gray-300 mb-1">Interstate Corridors Covered:</p>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                I-35 &bull; I-35E &bull; I-35W &bull; I-20 &bull; I-30 &bull; I-45 &bull; I-635 &bull; I-820 &bull; US-75 &bull; US-380
              </p>
            </div>
          </div>

          {/* Quick links & Dispatch */}
          <div>
            <h4 className="font-heading font-bold text-white uppercase tracking-wider text-base mb-4 border-b border-brand-borderDark pb-2">
              Customer &amp; Fleet Access
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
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

            <div className="mt-6 p-3 rounded-lg bg-brand-navy/60 border border-brand-borderDark text-xs text-gray-300">
              <p className="font-semibold text-brand-amber mb-0.5 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                No Shop Wait Times
              </p>
              <p className="text-[11px] text-gray-400">
                We are 100% mobile. Technicians come directly to your truck or trailer location.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom copyright & legal */}
        <div className="mt-12 pt-8 border-t border-brand-borderDark/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved. Heavy-duty mobile truck &amp; trailer roadside repair.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-gray-300 transition-colors">
              Privacy Policy
            </Link>
            <span>&bull;</span>
            <Link href="/terms-and-conditions" className="hover:text-gray-300 transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>&bull;</span>
            <Link href="/service-disclaimer" className="hover:text-gray-300 transition-colors">
              Service Disclaimer
            </Link>
            <span>&bull;</span>
            <Link href="/admin" className="hover:text-brand-amber transition-colors">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
