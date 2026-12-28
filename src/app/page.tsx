import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = { alternates: { canonical: '/' } };
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  MessageSquare,
  Wrench,
  Disc,
  ShieldAlert,
  Wind,
  Zap,
  Truck,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  FileCheck2,
} from 'lucide-react';
import { BUSINESS_INFO, CONFIRMED_SERVICES, HIGHWAY_CORRIDORS } from '@/lib/constants';

export default function HomePage() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Disc':
        return <Disc className="w-8 h-8 text-amber-500" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-8 h-8 text-brand-red" />;
      case 'Wind':
        return <Wind className="w-8 h-8 text-blue-600" />;
      case 'Zap':
        return <Zap className="w-8 h-8 text-amber-500" />;
      case 'Truck':
      default:
        return <Truck className="w-8 h-8 text-slate-700" />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      {/* Hero: direct call first, online requests second */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2000&q=85"
            alt="Commercial semi-truck on the road"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/65" />
        </div>
        <div className="relative max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_330px] items-center gap-8 lg:gap-12">
          <div className="min-w-0 space-y-5">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300">
              <MapPin className="w-4 h-4 shrink-0" /> 30-mile radius of Parker, TX
            </div>
            <h1 className="font-heading font-black text-[2.5rem] sm:text-5xl lg:text-6xl xl:text-7xl uppercase leading-[1.06] tracking-tight">
              Mobile Truck &amp; Trailer <span className="block text-amber-400">Roadside Repair</span>
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-100">
              Mobile heavy-duty repairs for semi-trucks, trailers and commercial fleets within 30 miles of Parker, TX. Call or text daily, 8 AM–10 PM Central, to confirm technician availability.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
              <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="inline-flex items-center justify-center gap-3 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-bold px-6 py-4 text-lg shadow-lg">
                <Phone className="w-5 h-5 shrink-0" /> <span className="whitespace-nowrap">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a href={`sms:${BUSINESS_INFO.smsRaw}`} className="inline-flex items-center justify-center gap-2 rounded-lg border border-amber-400 text-amber-300 hover:bg-brand-navy px-6 py-4 font-bold"><MessageSquare className="w-5 h-5" /> Text us</a>
              <Link href="/roadside-assistance" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/70 bg-brand-navy/70 hover:bg-brand-navy text-white px-6 py-4 font-bold">
                Request service <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
            <p className="text-sm text-slate-300">Tires • Brakes • Air leaks • Jump-starts • Mobile repair</p>
          </div>
          <aside className="rounded-2xl border border-white/20 bg-brand-navy/95 p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0" />
              <h2 className="text-2xl font-heading font-bold uppercase">Truck broken down?</h2>
            </div>
            <p className="text-sm text-slate-200">For faster assistance, have these details ready when you call:</p>
            <ul className="space-y-3 text-sm text-white">
              {[ 'Highway, exit, or GPS location', 'Truck or trailer make and unit', 'Breakdown symptoms or tire size' ].map(item => (
                <li key={item} className="flex gap-3 items-start"><CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" /><span>{item}</span></li>
              ))}
            </ul>
            <p className="text-xs text-slate-300 border-t border-white/15 pt-4">Service availability and arrival time are confirmed by dispatch.</p>
          </aside>
        </div>
        <div className="relative border-t border-white/15 bg-brand-navyLight/95">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 px-5 py-5 sm:px-8">
            {[['Mobile roadside service','Repairs at your location'],['Heavy-duty equipment','Class 7 & 8 trucks'],['Truck & trailer repair','Tires, brakes, air & electrical'],['Commercial fleets','Owner-operators and dispatchers']].map(([title, detail]) => (
              <div key={title} className="text-center md:text-left">
                <p className="font-heading text-base uppercase text-white font-bold">{title}</p>
                <p className="text-xs mt-1 text-slate-300">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SERVICES OVERVIEW (HIGH CONTRAST WHITE CARDS) */}
      <section className="py-20 bg-slate-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold text-brand-red tracking-widest uppercase">
                CONFIRMED CAPABILITIES
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 uppercase tracking-tight mt-1">
                OUR MOBILE REPAIR SERVICES
              </h2>
              <p className="text-base text-slate-600 max-w-2xl mt-2">
                Mobile repairs at your breakdown location when the issue can be safely resolved on site. Service photos are illustrative.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy hover:text-brand-red transition-colors"
            >
              <span>Explore All Repair Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CONFIRMED_SERVICES.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col bg-white rounded-2xl border-2 border-slate-200 hover:border-brand-navy shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden"
              >
                {/* Service image */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-200">
                  <Image
                    src={service.image}
                    alt={`Illustrative photo of ${service.title.toLowerCase()}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-white shadow-md border border-slate-200">
                    {getIcon(service.iconName)}
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                  <div>
                    <h3 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider group-hover:text-brand-red transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {service.shortDesc}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Common Repairs:
                      </p>
                      <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                        {service.items.slice(0, 3).map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 flex items-center justify-between gap-3 border-t border-slate-200">
                    <Link
                      href={`/services#${service.id}`}
                      className="text-xs font-bold text-slate-700 hover:text-brand-red uppercase tracking-wider transition-colors"
                    >
                      Learn More &rarr;
                    </Link>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneRaw}`}
                      className="px-4 py-2 rounded-lg bg-brand-red hover:bg-brand-redHover text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
                    >
                      Call Service
                    </a>
                  </div>
                </div>
              </div>
            ))}

            {/* Urgent Intake Card */}
            <div className="flex flex-col justify-between bg-brand-navy rounded-2xl border-2 border-brand-red p-6 shadow-xl text-white">
              <div className="space-y-3">
                <div className="p-3 w-fit rounded-xl bg-brand-red text-white">
                  <ShieldAlert className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-black text-2xl text-white uppercase tracking-wider">
                  NEED IMMEDIATE HELP?
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Call dispatch for urgent help, or submit a roadside service request with GPS coordinates.
                </p>
              </div>

              <div className="pt-6 space-y-3">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-black text-base uppercase tracking-wider shadow-lg glow-red transition-all"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <Link
                  href="/roadside-assistance"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white text-slate-900 hover:bg-amber-400 font-bold text-xs uppercase tracking-wider transition-all shadow"
                >
                  <Wrench className="w-4 h-4 text-brand-red" />
                  <span>Online Request Form</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US (CLEAN HIGH CONTRAST SLATE) */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold text-brand-red tracking-widest uppercase">
              BUILT FOR COMMERCIAL TRUCKING
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 uppercase tracking-tight">
              WHY CHOOSE SINGH TRUCK &amp; TRAILER REPAIR
            </h2>
            <p className="text-base text-slate-600">
              When a semi-truck or trailer breaks down, every minute costs money. We prioritize getting your wheels turning safely and without delay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-7 rounded-2xl border-2 border-slate-200 space-y-3 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-amber-500 shadow-sm">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wide">
                100% Mobile Repair Service
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                We provide mobile service at safe roadside locations, yards, and freight terminals, subject to technician availability.
              </p>
            </div>

            <div className="bg-slate-50 p-7 rounded-2xl border-2 border-slate-200 space-y-3 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-brand-red shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wide">
                Heavy-Duty Specialization
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                We work strictly on commercial equipment—Class 7 and 8 tractors, dry vans, reefers, and flatbeds. We understand commercial vehicle mechanics.
              </p>
            </div>

            <div className="bg-slate-50 p-7 rounded-2xl border-2 border-slate-200 space-y-3 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-blue-600 shadow-sm">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wide">
                Roadside Breakdown Assistance
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                Emergency support when and where you break down. Call to confirm the tools, replacement parts, and service availability needed for your repair.
              </p>
            </div>

            <div className="bg-slate-50 p-7 rounded-2xl border-2 border-slate-200 space-y-3 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-amber-500 shadow-sm">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wide">
                Convenient On-Location Service
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                On-site repair may avoid a tow when your truck or trailer can be repaired safely at its location.
              </p>
            </div>

            <div className="bg-slate-50 p-7 rounded-2xl border-2 border-slate-200 space-y-3 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-emerald-600 shadow-sm">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wide">
                Minimizing Vehicle Downtime
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                Late deliveries hurt freight relationships and owner-operator margins. Our technicians diagnose issues accurately to get you moving promptly.
              </p>
            </div>

            <div className="bg-slate-50 p-7 rounded-2xl border-2 border-slate-200 space-y-3 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 shadow-sm">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wide">
                Support for Drivers &amp; Fleets
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                Whether you operate a single tractor or manage a commercial fleet within our Parker-area service radius, we provide clear communication and reliable assistance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="py-20 bg-slate-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold text-brand-red tracking-widest uppercase">
              SIMPLE 4-STEP PROCESS
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 uppercase tracking-tight">
              HOW IT WORKS
            </h2>
            <p className="text-base text-slate-600">
              Getting mobile repair to your breakdown location is straightforward and clear.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border-2 border-slate-200 shadow-card flex flex-col justify-between">
              <div>
                <span className="font-heading font-black text-4xl text-brand-red">01</span>
                <h3 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wide mt-3">
                  Call or Request Service
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed font-medium">
                  Call 469-929-4007 or submit our fast online roadside assistance form.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100">
                <span className="text-[11px] font-mono font-bold text-brand-red">Daily 8 AM–10 PM CT</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border-2 border-slate-200 shadow-card flex flex-col justify-between">
              <div>
                <span className="font-heading font-black text-4xl text-amber-500">02</span>
                <h3 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wide mt-3">
                  Share Location &amp; Vehicle
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed font-medium">
                  Provide your highway, mile marker or GPS coordinates, truck make, and breakdown symptoms.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100">
                <span className="text-[11px] font-mono font-bold text-amber-600">GPS-assisted input</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border-2 border-slate-200 shadow-card flex flex-col justify-between">
              <div>
                <span className="font-heading font-black text-4xl text-blue-600">03</span>
                <h3 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wide mt-3">
                  Confirm Availability &amp; Plan
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed font-medium">
                  Confirm technician availability, parts required (e.g. tire size, chamber), and repair details.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100">
                <span className="text-[11px] font-mono font-bold text-blue-700">Clear upfront communication</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border-2 border-slate-200 shadow-card flex flex-col justify-between">
              <div>
                <span className="font-heading font-black text-4xl text-emerald-600">04</span>
                <h3 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wide mt-3">
                  Receive Mobile Repair
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed font-medium">
                  Our mobile technician arrives on-site with tools and parts to execute the repair safely.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100">
                <span className="text-[11px] font-mono font-bold text-emerald-700">Back on the road</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HIGHWAY CORRIDORS STRIP */}
      <section className="py-12 bg-brand-navy border-b border-brand-navyBorder text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
            <div>
              <h3 className="font-heading font-black text-xl text-white uppercase tracking-wide">
                30-MILE PARKER SERVICE AREA
              </h3>
              <p className="text-xs text-slate-300">
                Mobile response along major routes within a 30-mile radius of Parker, TX.
              </p>
            </div>
            <Link
              href="/service-areas"
              className="text-xs text-amber-400 hover:text-white font-bold uppercase tracking-wider"
            >
              Check All Cities &amp; Corridors &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {HIGHWAY_CORRIDORS.map((hwy) => (
              <div
                key={hwy.code}
                className="bg-brand-navyLight p-3.5 rounded-xl border border-brand-navyBorder flex flex-col items-center text-center justify-center shadow-sm"
              >
                <span className="text-xs font-mono font-black text-amber-400">
                  {hwy.code}
                </span>
                <span className="text-[11px] text-slate-200 mt-0.5 line-clamp-1 font-medium">
                  {hwy.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HIGH-CONTRAST EMERGENCY CTA */}
      <section className="py-16 bg-brand-red relative overflow-hidden text-white shadow-2xl">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-black/40 text-amber-300 font-mono text-xs font-black uppercase tracking-widest">
            Mobile Dispatch • 8 AM–10 PM Daily
          </span>

          <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase leading-none text-white">
            TRUCK BROKEN DOWN? WE CAN HELP.
          </h2>

          <p className="text-base sm:text-lg text-red-50 max-w-2xl mx-auto font-medium">
            Contact Singh Truck &amp; Trailer Repair immediately. Speak with our mobile dispatch team to confirm technician availability and get assistance underway.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-white text-brand-red hover:bg-slate-100 font-heading font-black text-xl tracking-wider uppercase transition-all shadow-2xl active:scale-95"
            >
              <Phone className="w-6 h-6 animate-pulse" />
              <span>CALL NOW: {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <Link
              href="/roadside-assistance"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-brand-navy hover:bg-brand-navyLight border-2 border-white text-white font-heading font-bold text-base tracking-wide uppercase transition-all active:scale-95 shadow-xl"
            >
              <Wrench className="w-5 h-5 text-amber-400" />
              <span>REQUEST SERVICE ONLINE</span>
            </Link>
          </div>

          <p className="text-xs text-red-100 pt-2 font-medium">
            Safety First: If your breakdown creates an immediate traffic hazard, please contact emergency highway patrol (911).
          </p>
        </div>
      </section>
    </div>
  );
}
