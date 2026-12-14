import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Compass,
  Navigation,
  CheckCircle2,
  AlertCircle,
  Truck,
  ExternalLink,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICE_AREAS, HIGHWAY_CORRIDORS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Service Areas | Dallas-Fort Worth & North Texas Highway Corridors',
  description:
    'Mobile heavy-duty truck and trailer repair coverage across 20 North Texas cities and major freight interstates: I-35, I-20, I-30, I-45, I-635, I-820, US-75, US-380.',
};

export default function ServiceAreasPage() {
  return (
    <div className="bg-brand-black min-h-screen text-white">
      {/* Page Header */}
      <section className="py-16 bg-gradient-to-b from-brand-navy to-brand-black border-b border-brand-borderDark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-brand-amber tracking-widest uppercase">
              CONFIRMED COVERAGE FOOTPRINT
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight">
              NORTH TEXAS SERVICE AREAS &amp; HIGHWAY CORRIDORS
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Singh Truck &amp; Trailer Repair operates as a fully mobile roadside service across the Dallas–Fort Worth metroplex and surrounding logistics corridors.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Coverage Overview Banner */}
        <div className="p-8 rounded-2xl bg-brand-navy border border-brand-borderDark flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-black text-brand-amber text-xs font-semibold uppercase tracking-wider">
              <Compass className="w-4 h-4" />
              100% Mobile Service &mdash; No Shop Visit Required
            </div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-wide">
              Direct Roadside Dispatch to Your Location
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              We travel to your truck wherever you are stopped—on highway shoulders, rest stops, distribution terminals, or private yards throughout the greater DFW region.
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
          <div className="border-b border-brand-borderDark pb-3">
            <span className="text-xs font-bold text-brand-amber uppercase tracking-wider">
              Freight Lanes
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-wide mt-1">
              Confirmed Highway &amp; Interstate Corridors
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Rapid response dispatched to active interstate routes and mile markers across North Texas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HIGHWAY_CORRIDORS.map((corridor) => (
              <div
                key={corridor.code}
                className="p-6 rounded-2xl bg-brand-navy/60 border border-brand-borderDark flex flex-col justify-between space-y-4 hover:border-brand-silver/50 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-lg bg-brand-red text-white font-mono font-bold text-sm tracking-wider">
                      {corridor.code}
                    </span>
                    <span className="text-xs text-brand-amber font-mono">Mobile Priority</span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wider pt-1">
                    {corridor.name}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {corridor.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-brand-borderDark/60 flex items-center justify-between text-xs">
                  <Link
                    href={`/roadside-assistance?highway=${encodeURIComponent(corridor.code)}`}
                    className="text-brand-amber hover:text-white font-semibold transition-colors"
                  >
                    Request on {corridor.code} &rarr;
                  </Link>
                  <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-gray-400 hover:text-white">
                    Call 24/7
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. CONFIRMED CITIES GRID */}
        <div className="space-y-6">
          <div className="border-b border-brand-borderDark pb-3">
            <span className="text-xs font-bold text-brand-amber uppercase tracking-wider">
              Local Municipal Coverage
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-wide mt-1">
              Confirmed Service Cities (20 Locations)
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Mobile units serve commercial hubs, distribution hubs, freight docks, and truck stops across these North Texas communities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {SERVICE_AREAS.map((area) => (
              <div
                key={area.city}
                className="p-5 rounded-xl bg-brand-navy/40 border border-brand-borderDark hover:bg-brand-navy transition-all space-y-2"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-red shrink-0" />
                  <h3 className="font-heading font-bold text-base text-white tracking-wide uppercase">
                    {area.city}, {area.state}
                  </h3>
                </div>
                <p className="text-xs text-brand-silver/90 font-mono">
                  {area.region}
                </p>
                <div className="pt-2 border-t border-brand-borderDark/40 flex flex-wrap gap-1">
                  {area.majorCorridors.map((c, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-brand-black text-[10px] text-gray-300 font-mono"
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
        <div className="p-8 rounded-2xl bg-gradient-to-r from-brand-navy via-brand-navy to-brand-black border border-brand-amber/50 space-y-4 text-center max-w-3xl mx-auto shadow-2xl">
          <div className="w-12 h-12 rounded-full bg-brand-amber/20 text-brand-amber flex items-center justify-center mx-auto border border-brand-amber/40">
            <Navigation className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-black text-2xl text-white uppercase tracking-wide">
            BROKEN DOWN OUTSIDE OUR PRIMARY LISTED AREAS?
          </h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            Truck routes and delivery schedules frequently extend beyond standard city limits. If your truck or trailer is disabled on an outlying highway, rural delivery road, or regional corridor, please call us directly. We will verify technician location and confirm whether we can deploy to your vehicle.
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
