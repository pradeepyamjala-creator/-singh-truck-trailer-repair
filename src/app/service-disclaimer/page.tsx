import React from 'react';
import type { Metadata } from 'next';
import { BUSINESS_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Service Disclaimer',
  alternates: { canonical: '/service-disclaimer' },
  description:
    'Service Disclaimer outlining roadside dispatch scope, emergency hazards, and repair limitations.',
};

export default function ServiceDisclaimerPage() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b-2 border-slate-200 pb-6">
          <span className="text-xs font-bold text-brand-red uppercase tracking-wider font-mono">
            LEGAL NOTICE
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 uppercase tracking-tight mt-1">
            SERVICE DISCLAIMER
          </h1>
          <p className="text-xs text-slate-500 mt-2 font-medium">
            Last Updated: December 2026 &bull; Subject to Business Owner Review
          </p>
        </div>

        <div className="bg-white border-2 border-slate-200 rounded-2xl p-6 sm:p-10 shadow-card space-y-6 text-sm text-slate-700 leading-relaxed font-medium">
          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              1. Emergency Traffic Hazards
            </h2>
            <p className="p-4 bg-red-50 border-l-4 border-brand-red text-slate-900 font-semibold rounded-r-xl">
              Singh Truck &amp; Trailer Repair is a private commercial mechanical roadside service and is not an emergency first-responder or law enforcement agency. If your disabled truck or trailer poses an immediate traffic danger to passing motorists, call 911 immediately.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              2. Confirmed Repair Scope Limitations
            </h2>
            <p>
              We specialize strictly in commercial tires, brakes, air suspensions &amp; line leaks, electrical troubleshooting, alternators, batteries, and heavy-duty jump-starts. We do not provide heavy-duty towing, chassis welding, major engine overhauls, transmission rebuilding, or annual DOT certification inspections.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              3. Response Time &amp; Dispatch Estimates
            </h2>
            <p>
              Any estimated arrival times provided by dispatch are estimates based on real-time traffic conditions, distance to breakdown location, weather, and current technician workload across North Texas. Singh Truck &amp; Trailer Repair cannot guarantee specific response times.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              4. Accuracy of Provided Information
            </h2>
            <p>
              The customer or fleet dispatcher is responsible for providing accurate breakdown location details, tire sizes, unit numbers, and descriptions of mechanical symptoms. Incorrect information may delay technician arrival or require additional parts procurement.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
