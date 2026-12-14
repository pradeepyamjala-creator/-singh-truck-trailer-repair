import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Phone,
  Wrench,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Clock,
  Compass,
} from 'lucide-react';
import { BUSINESS_INFO, CONFIRMED_SERVICES } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us | Singh Truck & Trailer Repair',
  description:
    'Learn about Singh Truck & Trailer Repair: mobile roadside assistance and heavy-duty commercial truck and trailer repair across Dallas-Fort Worth and North Texas.',
};

export default function AboutPage() {
  return (
    <div className="bg-brand-black min-h-screen text-white">
      {/* Header */}
      <section className="py-16 bg-gradient-to-b from-brand-navy to-brand-black border-b border-brand-borderDark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-brand-amber tracking-widest uppercase">
              ABOUT OUR COMPANY
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight">
              KEEPING YOUR TRUCK ON THE ROAD
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Dedicated heavy-duty mobile commercial repair designed to keep drivers moving safely and reduce costly freight downtime.
            </p>
          </div>
        </div>
      </section>

      {/* Main Intro Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Official Business Introduction */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-navy border border-brand-silver/30 text-brand-amber text-xs font-semibold uppercase tracking-wider">
              <Truck className="w-4 h-4" />
              100% Mobile Commercial Specialist
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase tracking-wide leading-tight">
              HEAVY-DUTY REPAIRS. <br />
              <span className="text-brand-amber">WHEREVER YOU NEED US.</span>
            </h2>

            <div className="space-y-4 text-base text-gray-300 leading-relaxed">
              <p className="p-4 bg-brand-navy/60 rounded-xl border-l-4 border-brand-amber text-white font-medium">
                Singh Truck &amp; Trailer Repair specializes in mobile roadside assistance and heavy-duty truck and trailer repairs. We serve truck drivers, owner-operators, and commercial fleets with tire services, brake repairs, air system repairs, electrical repairs, and emergency breakdown assistance.
              </p>
              <p>
                Our goal is to provide dependable mobile repair services, minimize vehicle downtime, and help customers get back on the road safely.
              </p>
              <p className="text-sm text-gray-400">
                Operating without the overhead and bottleneck queues of a traditional walk-in shop, our service vehicles are dispatched directly to highway shoulders, rest areas, distribution centers, and freight docks throughout North Texas.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-black text-base uppercase tracking-wider shadow-lg glow-red transition-all"
              >
                <Phone className="w-5 h-5" />
                <span>Call Dispatch: {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <Link
                href="/roadside-assistance"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-navy border border-brand-amber text-brand-amber hover:text-white hover:bg-brand-amber/20 font-heading font-bold text-base uppercase tracking-wider transition-all"
              >
                <Wrench className="w-5 h-5" />
                <span>Request Assistance</span>
              </Link>
            </div>
          </div>

          {/* Visual Badge Card */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-brand-navy via-brand-cardDark to-brand-black border-2 border-brand-borderDark shadow-2xl flex flex-col items-center text-center space-y-6">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-brand-silver/40 shadow-2xl bg-brand-black p-2">
              <Image
                src="/logo-badge.png"
                alt="Singh Truck & Trailer Repair Official Badge"
                fill
                className="object-contain"
                priority
              />
            </div>

            <div className="space-y-1">
              <h3 className="font-heading font-black text-2xl text-white uppercase tracking-wider">
                {BUSINESS_INFO.name}
              </h3>
              <p className="text-xs text-brand-amber font-mono tracking-widest uppercase">
                {BUSINESS_INFO.businessModel}
              </p>
            </div>

            <div className="w-full grid grid-cols-2 gap-3 text-left pt-4 border-t border-brand-borderDark">
              <div className="bg-brand-black/60 p-3 rounded-xl border border-brand-borderDark/60">
                <span className="text-[10px] text-gray-400 font-mono uppercase block">Coverage</span>
                <span className="text-xs font-bold text-white">DFW &amp; North Texas</span>
              </div>
              <div className="bg-brand-black/60 p-3 rounded-xl border border-brand-borderDark/60">
                <span className="text-[10px] text-gray-400 font-mono uppercase block">Operating</span>
                <span className="text-xs font-bold text-white">24/7 Roadside</span>
              </div>
            </div>
          </div>
        </div>

        {/* Business Values */}
        <div className="space-y-8 pt-8 border-t border-brand-borderDark">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-brand-amber uppercase tracking-wider">
              OUR COMMITMENT
            </span>
            <h2 className="font-heading font-black text-3xl text-white uppercase tracking-wide">
              HOW WE APPROACH EVERY ROADSIDE CALL
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-brand-navy/60 border border-brand-borderDark space-y-3">
              <div className="w-12 h-12 rounded-xl bg-brand-black border border-brand-borderDark flex items-center justify-center text-brand-amber">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                Honest Downtime Prioritization
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                We understand that every hour parked on an interstate shoulder costs drivers pay and jeopardizes delivery deadlines. We work swiftly to identify root mechanical faults and implement solid solutions.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-brand-navy/60 border border-brand-borderDark space-y-3">
              <div className="w-12 h-12 rounded-xl bg-brand-black border border-brand-borderDark flex items-center justify-center text-brand-red">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                Direct Highway Safety Focus
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Highway breakdown environments can be hazardous. Our mobile units arrive equipped with safety gear, high-output lighting, and specialized tools to perform roadside maintenance securely.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-brand-navy/60 border border-brand-borderDark space-y-3">
              <div className="w-12 h-12 rounded-xl bg-brand-black border border-brand-borderDark flex items-center justify-center text-cyan-400">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                Upfront Communication
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                No false dispatch promises or ambiguous pricing. We confirm repair requirements, tire sizes, and part availability before rolling so you have total clarity.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
