import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Compass,
  Navigation,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICE_AREAS, HIGHWAY_CORRIDORS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Service Areas | 30-Mile Mobile Repair Radius Around Parker, TX',
  description:
    'Mobile heavy-duty truck and trailer repair within a 30-mile radius of Parker, Texas 75002, including nearby cities and major highway corridors.',
};

export default function ServiceAreasPage() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-900">
      {/* Page Header */}
      <section className="py-16 bg-brand-navy border-b border-brand-navyBorder text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-amber-400 tracking-widest uppercase">
              CONFIRMED COVERAGE FOOTPRINT
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight">
              30-MILE MOBILE SERVICE AREA
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Our mobile repair service covers a 30-mile radius centered on Parker, Texas 75002. We come to your truck or trailer; there is no walk-in repair shop.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Coverage Overview Banner */}
        <div className="p-8 rounded-2xl bg-white border-2 border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-card">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider border border-slate-300">
              <Compass className="w-4 h-4 text-brand-red" />
              100% Mobile Service &mdash; No Shop Visit Required
            </div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 uppercase tracking-wide">
              Direct Roadside Dispatch to Your Location
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              We travel to your truck wherever you are stopped—on highway shoulders, rest stops, distribution terminals, or private yards within our 30-mile Parker dispatch area. City limits and travel distances vary; call or text with your exact location to confirm coverage.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-bold text-base uppercase tracking-wider shadow-lg glow-red transition-all"
            >
              <Phone className="w-5 h-5" />
              <span>Call Dispatch: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* 1. INTERSTATE FREIGHT CORRIDORS */}
        <div className="space-y-6">
          <div className="border-b-2 border-slate-200 pb-3">
            <span className="text-xs font-bold text-brand-red uppercase tracking-wider font-mono">
              Freight Lanes
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 uppercase tracking-wide mt-1">
              Highways Within Our Service Radius
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              Service is limited to highway segments inside the 30-mile radius and subject to technician availability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HIGHWAY_CORRIDORS.map((corridor) => (
              <div
                key={corridor.code}
                className="p-6 rounded-2xl bg-white border-2 border-slate-200 flex flex-col justify-between space-y-4 hover:border-brand-navy shadow-card transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-lg bg-brand-navy text-white font-mono font-black text-sm tracking-wider">
                      {corridor.code}
                    </span>
                    <span className="text-xs font-bold text-brand-red uppercase">Mobile Priority</span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-slate-900 uppercase tracking-wider pt-1">
                    {corridor.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {corridor.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <Link
                    href={`/roadside-assistance?highway=${encodeURIComponent(corridor.code)}`}
                    className="text-brand-red hover:underline font-bold transition-colors"
                  >
                    Request on {corridor.code} &rarr;
                  </Link>
                  <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-slate-600 hover:text-slate-900 font-bold">
                    Call 8 AM–10 PM CT
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. CONFIRMED CITIES GRID */}
        <div className="space-y-6">
          <div className="border-b-2 border-slate-200 pb-3">
            <span className="text-xs font-bold text-brand-red uppercase tracking-wider font-mono">
              Local Municipal Coverage
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 uppercase tracking-wide mt-1">
              Nearby Cities &amp; Communities
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              Examples of communities in or near our 30-mile coverage area. Only locations inside the service radius are included; dispatch confirms the exact breakdown location.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {SERVICE_AREAS.map((area) => (
              <div
                key={area.city}
                className="p-5 rounded-xl bg-white border-2 border-slate-200 hover:border-brand-navy shadow-sm transition-all space-y-2"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-red shrink-0" />
                  <h3 className="font-heading font-bold text-base text-slate-900 tracking-wide uppercase">
                    {area.city}, {area.state}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  {area.region}
                </p>
                <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1">
                  {area.majorCorridors.map((c, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] text-slate-700 font-mono font-bold"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. OUTSIDE LISTED AREA CALLOUT */}
        <div className="p-8 rounded-2xl bg-brand-navy text-white border border-brand-navyBorder space-y-4 text-center max-w-3xl mx-auto shadow-xl">
          <div className="w-12 h-12 rounded-full bg-brand-navyLight text-amber-400 flex items-center justify-center mx-auto border border-amber-400/40">
            <Navigation className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-black text-2xl text-white uppercase tracking-wide">
            NEED TO CONFIRM YOUR LOCATION?
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed font-medium">
            Share your location, highway or GPS coordinates. Dispatch will confirm whether it is within the 30-mile service radius and whether a technician is available.
          </p>
          <div className="pt-2">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-bold text-base uppercase tracking-wider shadow-lg glow-red transition-all"
            >
              <Phone className="w-5 h-5" />
              <span>Call Dispatch: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
