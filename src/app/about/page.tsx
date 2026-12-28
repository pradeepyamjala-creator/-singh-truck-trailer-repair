import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Phone,
  Wrench,
  ShieldCheck,
  Truck,
  Clock,
  Compass,
} from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us',
  alternates: { canonical: '/about' },
  description:
    'Learn about Singh Truck & Trailer Repair: mobile roadside assistance and heavy-duty commercial truck and trailer repair within 30 miles of Parker, Texas.',
};

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-900">
      {/* Header */}
      <section className="py-16 bg-brand-navy border-b border-brand-navyBorder text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-amber-400 tracking-widest uppercase">
              ABOUT OUR COMPANY
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight">
              KEEPING YOUR TRUCK ON THE ROAD
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold uppercase tracking-wider">
              <Truck className="w-4 h-4 text-brand-red" />
              100% Mobile Commercial Specialist
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 uppercase tracking-wide leading-tight">
              HEAVY-DUTY REPAIRS. <br />
              <span className="text-brand-red">WHEREVER YOU NEED US.</span>
            </h2>

            <div className="space-y-4 text-base text-slate-600 leading-relaxed font-medium">
              <p className="p-4 bg-white rounded-xl border-l-4 border-brand-red text-slate-900 font-semibold shadow-card">
                Singh Truck &amp; Trailer Repair specializes in mobile roadside assistance and heavy-duty truck and trailer repairs. We serve truck drivers, owner-operators, and commercial fleets with tire services, brake repairs, air system repairs, electrical repairs, and emergency breakdown assistance.
              </p>
              <p>
                Our goal is to provide dependable mobile repair services, minimize vehicle downtime, and help customers get back on the road safely.
              </p>
              <p className="text-sm text-slate-500">
                Operating without the overhead and bottleneck queues of a traditional walk-in shop, our service vehicles are dispatched directly to highway shoulders, rest areas, distribution centers, and freight docks within 30 miles of Parker, TX.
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
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-navy hover:bg-slate-800 text-white font-heading font-bold text-base uppercase tracking-wider transition-all shadow"
              >
                <Wrench className="w-5 h-5 text-amber-400" />
                <span>Request Assistance</span>
              </Link>
            </div>
          </div>

          {/* Visual Badge Card */}
          <div className="p-8 rounded-3xl bg-white border-2 border-slate-200 shadow-card flex flex-col items-center text-center space-y-6">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-amber-400/60 shadow-xl bg-brand-navy p-3">
              <Image
                src="/logo-badge.png"
                alt="Singh Truck & Trailer Repair Official Badge"
                fill
                className="object-contain"
                priority
              />
            </div>

            <div className="space-y-1">
              <h3 className="font-heading font-black text-2xl text-slate-900 uppercase tracking-wider">
                {BUSINESS_INFO.name}
              </h3>
              <p className="text-xs text-brand-red font-mono font-bold tracking-widest uppercase">
                {BUSINESS_INFO.businessModel}
              </p>
            </div>

            <div className="w-full grid grid-cols-2 gap-3 text-left pt-4 border-t border-slate-100">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono uppercase block font-semibold">Coverage</span>
                <span className="text-xs font-bold text-slate-900">30 miles from Parker, TX</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-[10px] text-slate-500 font-mono uppercase block font-semibold">Operating</span>
                <span className="text-xs font-bold text-slate-900">8 AM–10 PM Daily</span>
              </div>
            </div>
          </div>
        </div>

        {/* Business Values */}
        <div className="space-y-8 pt-8 border-t-2 border-slate-200">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-brand-red uppercase tracking-wider font-mono">
              OUR COMMITMENT
            </span>
            <h2 className="font-heading font-black text-3xl text-slate-900 uppercase tracking-wide">
              HOW WE APPROACH EVERY ROADSIDE CALL
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border-2 border-slate-200 space-y-3 shadow-card hover:border-brand-navy transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-600">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 uppercase tracking-wide">
                Honest Downtime Prioritization
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                We understand that every hour parked on an interstate shoulder costs drivers pay and jeopardizes delivery deadlines. We work swiftly to identify root mechanical faults and implement solid solutions.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border-2 border-slate-200 space-y-3 shadow-card hover:border-brand-navy transition-all">
              <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-300 flex items-center justify-center text-brand-red">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 uppercase tracking-wide">
                Direct Highway Safety Focus
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                Highway breakdown environments can be hazardous. Our mobile units arrive equipped with safety gear, high-output lighting, and specialized tools to perform roadside maintenance securely.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border-2 border-slate-200 space-y-3 shadow-card hover:border-brand-navy transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-300 flex items-center justify-center text-blue-600">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 uppercase tracking-wide">
                Upfront Communication
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                No false dispatch promises or ambiguous pricing. We confirm repair requirements, tire sizes, and part availability before rolling so you have total clarity.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
