import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Phone,
  Wrench,
  Disc,
  ShieldAlert,
  Wind,
  Zap,
  Truck,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { BUSINESS_INFO, CONFIRMED_SERVICES } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Our Services | Commercial Truck & Trailer Repairs DFW',
  description:
    'Confirmed mobile roadside repair services for commercial semi-trucks and trailers in Dallas-Fort Worth: roadside tire replacement, brake repairs, air leaks, air bags, alternators, and jump-starts.',
};

export default function ServicesPage() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Disc':
        return <Disc className="w-9 h-9 text-brand-amber" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-9 h-9 text-brand-red" />;
      case 'Wind':
        return <Wind className="w-9 h-9 text-cyan-400" />;
      case 'Zap':
        return <Zap className="w-9 h-9 text-brand-amber" />;
      case 'Truck':
      default:
        return <Truck className="w-9 h-9 text-brand-silver" />;
    }
  };

  return (
    <div className="bg-brand-black min-h-screen text-white">
      {/* Page Header */}
      <section className="relative py-16 bg-gradient-to-b from-brand-navy to-brand-black border-b border-brand-borderDark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-brand-amber tracking-widest uppercase">
              CONFIRMED COMMERCIAL CAPABILITIES
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight">
              HEAVY-DUTY TRUCK &amp; TRAILER REPAIR SERVICES
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              We provide dedicated on-location mobile mechanical repairs for commercial Class 7 and Class 8 tractors, dry vans, reefers, and flatbeds across North Texas.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {CONFIRMED_SERVICES.map((service, index) => (
          <div
            key={service.id}
            id={service.id}
            className={`scroll-mt-24 p-6 sm:p-10 rounded-2xl bg-brand-navy/60 border border-brand-borderDark flex flex-col ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
            } gap-10 items-center shadow-xl`}
          >
            {/* Visual Column */}
            <div className="w-full lg:w-1/2 relative h-72 sm:h-96 rounded-xl overflow-hidden border border-brand-borderDark shadow-inner">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 p-3 rounded-xl bg-brand-black/85 backdrop-blur-sm border border-brand-borderDark">
                {getIcon(service.iconName)}
              </div>
            </div>

            {/* Content Column */}
            <div className="w-full lg:w-1/2 space-y-6">
              <div>
                <span className="text-xs font-mono font-bold text-brand-amber uppercase tracking-wider">
                  Mobile Service #0{index + 1}
                </span>
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-wider mt-1">
                  {service.title}
                </h2>
                <p className="text-sm sm:text-base text-gray-300 mt-2 leading-relaxed">
                  {service.shortDesc}
                </p>
              </div>

              {/* Specific Items */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-brand-silver uppercase tracking-wider">
                  Confirmed Repair Scope:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {service.items.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 p-2 rounded-lg bg-brand-black/50 border border-brand-borderDark/40 text-xs text-gray-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-amber shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Symptoms & Situations */}
              <div className="space-y-2 pt-2 border-t border-brand-borderDark/60">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-brand-red" />
                  Common Symptoms Calling For This Repair:
                </h3>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {service.symptoms.map((symptom, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-brand-red font-bold">&bull;</span>
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-bold text-xs uppercase tracking-wider shadow-md glow-red transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <Link
                  href={`/roadside-assistance?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-brand-navy border border-brand-amber text-brand-amber hover:bg-brand-amber hover:text-brand-black font-bold text-xs uppercase tracking-wider transition-all"
                >
                  <Wrench className="w-4 h-4" />
                  <span>Request This Service</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Transparent Service Scope Notice */}
      <section className="py-12 bg-brand-navy border-t border-brand-borderDark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-black border border-brand-amber text-brand-amber">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-bold text-xl text-white uppercase tracking-wider">
            Specialized Roadside Scope
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            Singh Truck &amp; Trailer Repair is engineered for fast, efficient roadside mechanical breakdown recovery. We specialize strictly in commercial tires, brakes, air suspensions &amp; lines, electrical diagnostics, and heavy-duty jump-starts. We do not provide heavy towing, major in-chassis engine rebuilds, transmission overhauls, welding fabrication, DOT compliance inspections, or routine oil changes.
          </p>
          <div className="pt-2">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="text-xs font-semibold text-brand-amber hover:underline"
            >
              Need to confirm a specific repair not listed? Speak with dispatch at {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
