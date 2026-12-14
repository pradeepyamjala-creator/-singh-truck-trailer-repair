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
  Compass,
  FileCheck2,
} from 'lucide-react';
import { BUSINESS_INFO, CONFIRMED_SERVICES, SERVICE_AREAS, HIGHWAY_CORRIDORS } from '@/lib/constants';

export default function HomePage() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Disc':
        return <Disc className="w-8 h-8 text-brand-amber" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-8 h-8 text-brand-red" />;
      case 'Wind':
        return <Wind className="w-8 h-8 text-cyan-400" />;
      case 'Zap':
        return <Zap className="w-8 h-8 text-brand-amber" />;
      case 'Truck':
      default:
        return <Truck className="w-8 h-8 text-brand-silver" />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-brand-black">
        {/* Background Image with Dark Industrial Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=85"
            alt="Heavy-Duty Commercial Semi-Truck Roadside Repair Service"
            fill
            priority
            className="object-cover object-center brightness-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/80 to-brand-navy/60" />
          <div className="absolute inset-0 bg-mesh-pattern opacity-40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-3xl space-y-6">
            {/* Urgent Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy border border-brand-red/50 text-white text-xs sm:text-sm font-semibold tracking-wide shadow-md">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-red animate-ping" />
              <span>NORTH TEXAS ROADSIDE DISPATCH</span>
              <span className="text-brand-amber">&bull; DFW &amp; SURROUNDING CORRIDORS</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.08] uppercase">
              24/7 HEAVY-DUTY TRUCK &amp; TRAILER{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-amber via-yellow-200 to-brand-silver">
                ROADSIDE ASSISTANCE
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg lg:text-xl text-gray-200 font-normal leading-relaxed max-w-2xl">
              Breakdowns don&apos;t follow a schedule. Singh Truck &amp; Trailer Repair provides mobile repair and roadside assistance for commercial trucks, semi-trucks, and trailers.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 justify-center md:justify-start">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-black text-lg tracking-wider uppercase transition-all shadow-2xl glow-red active:scale-95"
              >
                <Phone className="w-6 h-6 animate-pulse" />
                <span>CALL NOW: {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <Link
                href="/roadside-assistance"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-brand-navy/90 hover:bg-brand-navy border-2 border-brand-amber text-brand-amber hover:text-white font-heading font-bold text-base tracking-wide uppercase transition-all shadow-lg active:scale-95"
              >
                <Wrench className="w-5 h-5" />
                <span>REQUEST ROADSIDE ASSISTANCE</span>
              </Link>
            </div>

            {/* Phone direct sub-callout */}
            <p className="text-xs text-brand-silver/90 pt-1">
              Direct Dispatcher Line: <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-white font-bold underline decoration-brand-amber">{BUSINESS_INFO.phoneDisplay}</a> &bull; Click to Call 24/7
            </p>
          </div>

          {/* Quick Emergency Dispatch Card */}
          <div className="w-full md:w-[380px] shrink-0 bg-brand-navy/90 backdrop-blur-md border border-brand-borderDark rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-brand-borderDark/80 pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-brand-amber animate-bounce" />
                <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wider">
                  RAPID DISPATCH
                </h3>
              </div>
              <span className="text-[11px] font-mono uppercase bg-brand-red/20 text-brand-red border border-brand-red/40 px-2 py-0.5 rounded font-bold">
                100% Mobile
              </span>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed">
              Stranded on I-35, I-20, I-30, I-45 or at a distribution dock? Get commercial roadside help sent to your exact GPS coordinates.
            </p>

            <div className="space-y-2.5 text-xs text-gray-200">
              <div className="flex items-center gap-2 bg-brand-black/60 p-2.5 rounded-lg border border-brand-borderDark/50">
                <CheckCircle2 className="w-4 h-4 text-brand-amber shrink-0" />
                <span>No Towing Needed &mdash; We Fix It On-Site</span>
              </div>
              <div className="flex items-center gap-2 bg-brand-black/60 p-2.5 rounded-lg border border-brand-borderDark/50">
                <CheckCircle2 className="w-4 h-4 text-brand-amber shrink-0" />
                <span>Semi-Tractor &amp; Commercial Trailer Units</span>
              </div>
              <div className="flex items-center gap-2 bg-brand-black/60 p-2.5 rounded-lg border border-brand-borderDark/50">
                <CheckCircle2 className="w-4 h-4 text-brand-amber shrink-0" />
                <span>Heavy-Duty Tires, Brakes &amp; Air Lines</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm uppercase tracking-wider shadow-md transition-all"
              >
                <Phone className="w-4 h-4" />
                Speak to Dispatch
              </a>
            </div>
          </div>
        </div>

        {/* Trust Badges Strip */}
        <div className="relative z-10 w-full border-t border-brand-borderDark bg-brand-navy/80 backdrop-blur-sm py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="flex flex-col items-center justify-center p-2">
                <span className="font-heading font-bold text-white text-sm sm:text-base tracking-wide uppercase">
                  Mobile Roadside Service
                </span>
                <span className="text-[11px] text-gray-400">We Come Directly to You</span>
              </div>
              <div className="flex flex-col items-center justify-center p-2">
                <span className="font-heading font-bold text-white text-sm sm:text-base tracking-wide uppercase">
                  Heavy-Duty Specialists
                </span>
                <span className="text-[11px] text-gray-400">Class 7 &amp; Class 8 Equipment</span>
              </div>
              <div className="flex flex-col items-center justify-center p-2">
                <span className="font-heading font-bold text-white text-sm sm:text-base tracking-wide uppercase">
                  Truck &amp; Trailer Repairs
                </span>
                <span className="text-[11px] text-gray-400">Tires, Brakes, Air &amp; Electrical</span>
              </div>
              <div className="flex flex-col items-center justify-center p-2">
                <span className="font-heading font-bold text-white text-sm sm:text-base tracking-wide uppercase">
                  Owner-Operator &amp; Fleets
                </span>
                <span className="text-[11px] text-gray-400">Dedicated Downtime Reduction</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES OVERVIEW */}
      <section className="py-20 bg-brand-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold text-brand-amber tracking-widest uppercase">
                CONFIRMED CAPABILITIES
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase tracking-tight mt-1">
                OUR MOBILE REPAIR SERVICES
              </h2>
              <p className="text-sm sm:text-base text-gray-400 max-w-2xl mt-2">
                Specialized heavy-duty repairs performed directly at your breakdown location without expensive towing.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-amber hover:text-white transition-colors"
            >
              <span>Explore All Repair Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CONFIRMED_SERVICES.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col bg-brand-navy/60 hover:bg-brand-navy rounded-2xl border border-brand-borderDark hover:border-brand-silver/50 transition-all duration-300 overflow-hidden shadow-xl"
              >
                {/* Service image */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/40 to-transparent" />
                  <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-brand-black/80 backdrop-blur-sm border border-brand-borderDark">
                    {getIcon(service.iconName)}
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                  <div>
                    <h3 className="font-heading font-bold text-xl text-white uppercase tracking-wider group-hover:text-brand-amber transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-300 mt-2 leading-relaxed">
                      {service.shortDesc}
                    </p>

                    <div className="mt-4 pt-3 border-t border-brand-borderDark/60">
                      <p className="text-xs font-semibold text-brand-silver uppercase tracking-wider mb-2">
                        Common Repairs:
                      </p>
                      <ul className="space-y-1 text-xs text-gray-400">
                        {service.items.slice(0, 3).map((item, idx) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-amber shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex items-center justify-between gap-3 border-t border-brand-borderDark/60">
                    <Link
                      href={`/services#${service.id}`}
                      className="text-xs font-bold text-brand-amber hover:text-white uppercase tracking-wider transition-colors"
                    >
                      Learn More &rarr;
                    </Link>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneRaw}`}
                      className="px-3.5 py-1.5 rounded-lg bg-brand-red hover:bg-brand-redHover text-white text-xs font-bold uppercase tracking-wider transition-all"
                    >
                      Call Service
                    </a>
                  </div>
                </div>
              </div>
            ))}

            {/* Emergency Roadside Request Card */}
            <div className="flex flex-col justify-between bg-gradient-to-br from-brand-red/20 via-brand-navy to-brand-black rounded-2xl border-2 border-brand-red/60 p-6 shadow-2xl">
              <div className="space-y-3">
                <div className="p-3 w-fit rounded-xl bg-brand-red text-white">
                  <ShieldAlert className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-black text-2xl text-white uppercase tracking-wider">
                  NEED IMMEDIATE HELP?
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Submit an instant roadside service request with GPS coordinates or call our direct dispatcher hotline.
                </p>
              </div>

              <div className="pt-6 space-y-3">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-black text-base uppercase tracking-wider shadow-lg glow-red transition-all"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <Link
                  href="/roadside-assistance"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-black border border-brand-amber text-brand-amber hover:bg-brand-amber hover:text-brand-black font-bold text-xs uppercase tracking-wider transition-all"
                >
                  <Wrench className="w-4 h-4" />
                  <span>Online Request Form</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US */}
      <section className="py-20 bg-brand-navy border-y border-brand-borderDark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-brand-amber tracking-widest uppercase">
              BUILT FOR COMMERCIAL TRUCKING
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
              WHY CHOOSE SINGH TRUCK &amp; TRAILER REPAIR
            </h2>
            <p className="text-sm sm:text-base text-gray-300">
              When a semi-truck or trailer breaks down, every minute costs money. We prioritize getting your wheels turning safely and without delay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-brand-black/70 p-7 rounded-2xl border border-brand-borderDark space-y-3">
              <div className="w-12 h-12 rounded-xl bg-brand-navy border border-brand-borderDark flex items-center justify-center text-brand-amber">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                100% Mobile Repair Service
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                No customer-facing shop wait times. We deploy mobile service units directly to your highway shoulder, yard, or freight terminal.
              </p>
            </div>

            <div className="bg-brand-black/70 p-7 rounded-2xl border border-brand-borderDark space-y-3">
              <div className="w-12 h-12 rounded-xl bg-brand-navy border border-brand-borderDark flex items-center justify-center text-brand-red">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                Heavy-Duty Specialization
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                We work strictly on commercial equipment—Class 7 and 8 tractors, dry vans, reefers, and flatbeds. We understand commercial vehicle mechanics.
              </p>
            </div>

            <div className="bg-brand-black/70 p-7 rounded-2xl border border-brand-borderDark space-y-3">
              <div className="w-12 h-12 rounded-xl bg-brand-navy border border-brand-borderDark flex items-center justify-center text-cyan-400">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                Roadside Breakdown Assistance
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Emergency support when and where you break down. We carry heavy-duty replacement tires, air lines, brake chambers, and electrical starters.
              </p>
            </div>

            <div className="bg-brand-black/70 p-7 rounded-2xl border border-brand-borderDark space-y-3">
              <div className="w-12 h-12 rounded-xl bg-brand-navy border border-brand-borderDark flex items-center justify-center text-brand-amber">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                Convenient On-Location Service
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Save the huge expense of heavy-duty commercial towing. Most common roadside issues can be resolved right where the truck is safely parked.
              </p>
            </div>

            <div className="bg-brand-black/70 p-7 rounded-2xl border border-brand-borderDark space-y-3">
              <div className="w-12 h-12 rounded-xl bg-brand-navy border border-brand-borderDark flex items-center justify-center text-green-400">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                Minimizing Vehicle Downtime
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Late deliveries hurt freight relationships and owner-operator margins. Our technicians diagnose issues accurately to get you moving promptly.
              </p>
            </div>

            <div className="bg-brand-black/70 p-7 rounded-2xl border border-brand-borderDark space-y-3">
              <div className="w-12 h-12 rounded-xl bg-brand-navy border border-brand-borderDark flex items-center justify-center text-brand-silver">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                Support for Drivers &amp; Fleets
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Whether you operate a single tractor or manage a commercial fleet across North Texas, we provide clear communication and reliable assistance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="py-20 bg-brand-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-brand-amber tracking-widest uppercase">
              SIMPLE 4-STEP PROCESS
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
              HOW IT WORKS
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              Getting mobile repair to your breakdown location is straightforward and clear.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="bg-brand-navy/50 p-6 rounded-2xl border border-brand-borderDark relative flex flex-col justify-between">
              <div>
                <span className="font-heading font-black text-4xl text-brand-red">01</span>
                <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide mt-3">
                  Call or Request Service
                </h3>
                <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                  Call 469-929-4007 or submit our fast online roadside assistance form.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-brand-borderDark/60">
                <span className="text-[11px] font-mono text-brand-amber">Direct contact 24/7</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-brand-navy/50 p-6 rounded-2xl border border-brand-borderDark relative flex flex-col justify-between">
              <div>
                <span className="font-heading font-black text-4xl text-brand-amber">02</span>
                <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide mt-3">
                  Share Location &amp; Vehicle
                </h3>
                <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                  Provide your highway, mile marker or GPS coordinates, truck make, and breakdown symptoms.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-brand-borderDark/60">
                <span className="text-[11px] font-mono text-brand-amber">GPS-assisted input</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-brand-navy/50 p-6 rounded-2xl border border-brand-borderDark relative flex flex-col justify-between">
              <div>
                <span className="font-heading font-black text-4xl text-cyan-400">03</span>
                <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide mt-3">
                  Confirm Availability &amp; Plan
                </h3>
                <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                  Confirm service technician availability, parts required (e.g. tire size, chamber), and repair details.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-brand-borderDark/60">
                <span className="text-[11px] font-mono text-brand-amber">Clear upfront communication</span>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-brand-navy/50 p-6 rounded-2xl border border-brand-borderDark relative flex flex-col justify-between">
              <div>
                <span className="font-heading font-black text-4xl text-green-400">04</span>
                <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide mt-3">
                  Receive Mobile Repair
                </h3>
                <p className="text-xs text-gray-300 mt-2 leading-relaxed">
                  Our mobile technician arrives on-site with tools and parts to execute the repair safely.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-brand-borderDark/60">
                <span className="text-[11px] font-mono text-brand-amber">Back on the road</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HIGHWAY CORRIDORS STRIP */}
      <section className="py-12 bg-brand-navy border-b border-brand-borderDark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
            <div>
              <h3 className="font-heading font-bold text-xl text-white uppercase tracking-wide">
                NORTH TEXAS FREIGHT CORRIDOR COVERAGE
              </h3>
              <p className="text-xs text-gray-400">
                Regular mobile response along major Dallas–Fort Worth trucking routes.
              </p>
            </div>
            <Link
              href="/service-areas"
              className="text-xs text-brand-amber hover:text-white font-bold uppercase tracking-wider"
            >
              Check All Cities &amp; Corridors &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {HIGHWAY_CORRIDORS.map((hwy) => (
              <div
                key={hwy.code}
                className="bg-brand-black/60 p-3 rounded-xl border border-brand-borderDark flex flex-col items-center text-center justify-center"
              >
                <span className="text-xs font-mono font-bold text-brand-amber">
                  {hwy.code}
                </span>
                <span className="text-[11px] text-gray-300 mt-0.5 line-clamp-1">
                  {hwy.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HIGH-CONTRAST EMERGENCY CALL-TO-ACTION */}
      <section className="py-16 bg-gradient-to-r from-brand-red via-brand-redHover to-brand-black relative overflow-hidden text-white shadow-2xl">
        <div className="absolute inset-0 bg-mesh-pattern opacity-20" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-block px-3 py-1 rounded-full bg-black/40 text-brand-amber font-mono text-xs font-bold uppercase tracking-widest">
            24/7 Mobile Dispatch
          </span>

          <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase leading-none text-white">
            TRUCK BROKEN DOWN? WE CAN HELP.
          </h2>

          <p className="text-base sm:text-lg text-gray-100 max-w-2xl mx-auto font-medium">
            Contact Singh Truck &amp; Trailer Repair immediately. Speak with our mobile dispatch team to confirm technician availability and get assistance underway.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-white text-brand-red hover:bg-gray-100 font-heading font-black text-xl tracking-wider uppercase transition-all shadow-2xl active:scale-95"
            >
              <Phone className="w-6 h-6" />
              <span>CALL NOW: {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <Link
              href="/roadside-assistance"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-brand-black hover:bg-brand-navy border-2 border-white text-white font-heading font-bold text-base tracking-wide uppercase transition-all active:scale-95"
            >
              <Wrench className="w-5 h-5 text-brand-amber" />
              <span>REQUEST SERVICE ONLINE</span>
            </Link>
          </div>

          <p className="text-xs text-white/80 pt-2">
            Safety First: If your breakdown creates an immediate traffic hazard, please contact emergency highway patrol (911).
          </p>
        </div>
      </section>
    </div>
  );
}
