import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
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
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden bg-brand-navy">
        {/* Background Image with Controlled Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=85"
            alt="Heavy-Duty Commercial Semi-Truck Roadside Repair Service"
            fill
            priority
            className="object-cover object-center brightness-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/85 to-brand-navy/70" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-3xl space-y-5">
            {/* Urgent Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-navyLight border border-amber-400/60 text-white text-xs sm:text-sm font-bold tracking-wide shadow-md">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-red animate-ping" />
              <span className="text-amber-400">NORTH TEXAS ROADSIDE DISPATCH</span>
              <span className="text-slate-300">&bull; DFW &amp; SURROUNDING CORRIDORS</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.08] uppercase">
              24/7 HEAVY-DUTY TRUCK &amp; TRAILER{' '}
              <span className="text-amber-400 underline decoration-brand-red decoration-4 underline-offset-8">
                ROADSIDE ASSISTANCE
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg lg:text-xl text-slate-100 font-normal leading-relaxed max-w-2xl">
              Breakdowns don&apos;t follow a schedule. Singh Truck &amp; Trailer Repair provides mobile repair and roadside assistance for commercial trucks, semi-trucks, and trailers.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 justify-center md:justify-start">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-black text-lg tracking-wider uppercase transition-all shadow-xl glow-red active:scale-95"
              >
                <Phone className="w-6 h-6 animate-pulse" />
                <span>CALL NOW: {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <Link
                href="/roadside-assistance"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border-2 border-amber-400 font-heading font-bold text-base tracking-wide uppercase transition-all shadow-lg active:scale-95"
              >
                <Wrench className="w-5 h-5 text-brand-red" />
                <span>REQUEST ROADSIDE ASSISTANCE</span>
              </Link>
            </div>

            {/* Direct Line */}
            <p className="text-xs text-slate-300 pt-1">
              Direct Dispatch Hotline: <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-amber-400 font-bold underline">{BUSINESS_INFO.phoneDisplay}</a> &bull; Click to Call 24/7
            </p>
          </div>

          {/* Quick Emergency Dispatch Card */}
          <div className="w-full md:w-[380px] shrink-0 bg-white border-2 border-slate-200 rounded-2xl p-6 shadow-2xl space-y-4 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-brand-red animate-bounce" />
                <h3 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wider">
                  RAPID DISPATCH
                </h3>
              </div>
              <span className="text-[11px] font-mono uppercase bg-red-100 text-brand-red border border-red-200 px-2 py-0.5 rounded font-bold">
                100% Mobile
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Disabled on I-35, I-20, I-30, I-45 or at a logistics dock? Get commercial roadside help sent to your exact location.
            </p>

            <div className="space-y-2.5 text-xs font-semibold text-slate-800">
              <div className="flex items-center gap-2.5 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>No Towing Needed &mdash; We Fix It On-Site</span>
              </div>
              <div className="flex items-center gap-2.5 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Class 7 &amp; 8 Semi-Tractor &amp; Trailer Units</span>
              </div>
              <div className="flex items-center gap-2.5 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Heavy-Duty Tires, Brakes &amp; Air Lines</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm uppercase tracking-wider shadow-md transition-all"
              >
                <Phone className="w-4 h-4" />
                Speak to Dispatch Now
              </a>
            </div>
          </div>
        </div>

        {/* Trust Badges Strip */}
        <div className="relative z-10 w-full border-t border-brand-navyBorder bg-brand-navyLight/95 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="flex flex-col items-center justify-center p-2">
                <span className="font-heading font-black text-white text-sm sm:text-base tracking-wide uppercase">
                  Mobile Roadside Service
                </span>
                <span className="text-xs text-slate-300">We Come Directly to You</span>
              </div>
              <div className="flex flex-col items-center justify-center p-2">
                <span className="font-heading font-black text-white text-sm sm:text-base tracking-wide uppercase">
                  Heavy-Duty Specialists
                </span>
                <span className="text-xs text-slate-300">Class 7 &amp; Class 8 Equipment</span>
              </div>
              <div className="flex flex-col items-center justify-center p-2">
                <span className="font-heading font-black text-white text-sm sm:text-base tracking-wide uppercase">
                  Truck &amp; Trailer Repairs
                </span>
                <span className="text-xs text-slate-300">Tires, Brakes, Air &amp; Electrical</span>
              </div>
              <div className="flex flex-col items-center justify-center p-2">
                <span className="font-heading font-black text-white text-sm sm:text-base tracking-wide uppercase">
                  Owner-Operator &amp; Fleets
                </span>
                <span className="text-xs text-slate-300">Dedicated Downtime Reduction</span>
              </div>
            </div>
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
                Specialized heavy-duty repairs performed directly at your breakdown location without expensive towing.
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
                    alt={service.title}
                    fill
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
                  Submit an instant roadside service request with GPS coordinates or call our direct dispatcher hotline.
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
                No customer-facing shop wait times. We deploy mobile service units directly to your highway shoulder, yard, or freight terminal.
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
                Emergency support when and where you break down. We carry heavy-duty replacement tires, air lines, brake chambers, and electrical starters.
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
                Save the huge expense of heavy-duty commercial towing. Most common roadside issues can be resolved right where the truck is safely parked.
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
                Whether you operate a single tractor or manage a commercial fleet across North Texas, we provide clear communication and reliable assistance.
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
                <span className="text-[11px] font-mono font-bold text-brand-red">Direct contact 24/7</span>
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
                NORTH TEXAS FREIGHT CORRIDOR COVERAGE
              </h3>
              <p className="text-xs text-slate-300">
                Regular mobile response along major Dallas–Fort Worth trucking routes.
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
            24/7 Mobile Dispatch Available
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
