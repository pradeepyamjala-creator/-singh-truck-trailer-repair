import React from 'react';
import type { Metadata } from 'next';
import { BUSINESS_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy | Singh Truck & Trailer Repair',
  description:
    'Privacy Policy for Singh Truck & Trailer Repair explaining the collection and use of contact, vehicle, and GPS breakdown location information.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-brand-black min-h-screen text-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-brand-borderDark pb-6">
          <span className="text-xs font-bold text-brand-amber uppercase tracking-wider">
            LEGAL NOTICE
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase tracking-tight mt-1">
            PRIVACY POLICY
          </h1>
          <p className="text-xs text-gray-400 mt-2">
            Last Updated: December 2026 &bull; Subject to Business Owner Legal Review
          </p>
        </div>

        <div className="prose prose-invert max-w-none space-y-6 text-sm text-gray-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-white uppercase tracking-wider">
              1. Information We Collect
            </h2>
            <p>
              Singh Truck &amp; Trailer Repair operates as a mobile heavy-duty roadside repair business. To coordinate emergency service dispatches and evaluate mechanical repairs, we collect the following information when you contact us or submit an online request:
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2 text-gray-300">
              <li>Customer name, fleet or company name, and driver contact information.</li>
              <li>Active telephone numbers for dispatch coordination and arrival notifications.</li>
              <li>Commercial vehicle details (make, model, unit number, tractor or trailer type).</li>
              <li>Breakdown location details, including highway name, nearest exit, mile marker, or GPS coordinates provided with your permission.</li>
              <li>Photographs of vehicle tire, brake, or mechanical damage that you choose to submit.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-white uppercase tracking-wider">
              2. Use of GPS Location Coordinates
            </h2>
            <p>
              When using the &ldquo;Use My Current Location&rdquo; feature on our roadside request form, your browser prompts you for explicit permission. We use this GPS coordinate data strictly to locate your disabled commercial vehicle on the highway or in a terminal yard, and to dispatch the nearest equipped service vehicle. We do not track your location continuously or share location coordinates with unauthorized third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-white uppercase tracking-wider">
              3. Communications &amp; SMS Messaging
            </h2>
            <p>
              By providing your telephone number via our request forms or calling our hotline, you agree that we may contact you via telephone or text message (SMS) strictly regarding your service inquiry, estimated arrival times, parts confirmation, and invoicing. We do not sell your telephone number or personal data to marketing third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-white uppercase tracking-wider">
              4. Data Protection &amp; Security
            </h2>
            <p>
              We implement reasonable security practices and access restrictions to safeguard customer and fleet information. Access to request logs and customer contact details is restricted to authorized repair technicians and dispatch staff.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-white uppercase tracking-wider">
              5. Contact Us Regarding Privacy
            </h2>
            <p>
              If you have any questions about this Privacy Policy or wish to have your submitted contact records updated, please reach out to us at {BUSINESS_INFO.phoneDisplay}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
