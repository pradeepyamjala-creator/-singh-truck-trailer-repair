import React from 'react';
import type { Metadata } from 'next';
import { BUSINESS_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  alternates: { canonical: '/terms-and-conditions' },
  description:
    'Terms and Conditions for Singh Truck & Trailer Repair mobile roadside assistance and commercial vehicle repair services.',
};

export default function TermsPage() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b-2 border-slate-200 pb-6">
          <span className="text-xs font-bold text-brand-red uppercase tracking-wider font-mono">
            LEGAL NOTICE
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 uppercase tracking-tight mt-1">
            TERMS AND CONDITIONS
          </h1>
          <p className="text-xs text-slate-500 mt-2 font-medium">
            Last Updated: December 2026 &bull; Subject to Business Owner Legal Review
          </p>
        </div>

        <div className="bg-white border-2 border-slate-200 rounded-2xl p-6 sm:p-10 shadow-card space-y-6 text-sm text-slate-700 leading-relaxed font-medium">
          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              1. Nature of Mobile Service
            </h2>
            <p>
              Singh Truck &amp; Trailer Repair provides on-location mobile repair and roadside breakdown assistance for commercial heavy-duty trucks, semi-trucks, and commercial trailers. We do not operate a walk-in retail customer facility. All services are performed on-site at the vehicle location agreed upon between the customer and dispatch.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              2. Service Dispatch &amp; Availability
            </h2>
            <p>
              Submitting an online roadside assistance request or inquiry form notifies our dispatch team of your service request. A request does not constitute an immediate dispatch or binding agreement until service availability, pricing estimates, and arrival details have been confirmed via direct phone communication.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              3. Roadside Safety &amp; Site Accessibility
            </h2>
            <p>
              Technicians reserve the right to assess whether a roadside location is safe to perform mechanical repairs. If a vehicle is positioned in an active highway lane, blind curve, or hazardous area, our technician may require law enforcement or highway patrol assistance to secure the perimeter before commencement of work.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              4. Payment &amp; Authorization
            </h2>
            <p>
              Repair authorizations, parts requirements, and estimated charges must be acknowledged by the driver, owner-operator, or authorized fleet representative prior to work execution. Accepted payment methods and billing terms are confirmed at the time of dispatch.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              5. Governing Law
            </h2>
            <p>
              These terms are governed by and construed in accordance with the laws of the State of Texas. For any questions regarding terms or dispatch agreements, please contact {BUSINESS_INFO.phoneDisplay}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
