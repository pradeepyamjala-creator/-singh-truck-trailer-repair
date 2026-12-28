import React from 'react';
import type { Metadata } from 'next';
import { BUSINESS_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  alternates: { canonical: '/privacy-policy' },
  description:
    'Privacy Policy for Singh Truck & Trailer Repair explaining the collection and use of contact, vehicle, and GPS breakdown location information.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b-2 border-slate-200 pb-6">
          <span className="text-xs font-bold text-brand-red uppercase tracking-wider font-mono">
            LEGAL NOTICE
          </span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 uppercase tracking-tight mt-1">
            PRIVACY POLICY
          </h1>
          <p className="text-xs text-slate-500 mt-2 font-medium">
            Last Updated: December 2026 &bull; Subject to Business Owner Legal Review
          </p>
        </div>

        <div className="bg-white border-2 border-slate-200 rounded-2xl p-6 sm:p-10 shadow-card space-y-6 text-sm text-slate-700 leading-relaxed font-medium">
          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              1. Information We Collect
            </h2>
            <p>
              Singh Truck &amp; Trailer Repair operates as a mobile heavy-duty roadside repair business. To coordinate emergency service dispatches and evaluate mechanical repairs, we collect the following information when you contact us or submit an online request:
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2 text-slate-700">
              <li>Customer name, fleet or company name, and driver contact information.</li>
              <li>Active telephone numbers for dispatch coordination and arrival notifications.</li>
              <li>Commercial vehicle details (make, model, unit number, tractor or trailer type).</li>
              <li>Breakdown location details, including highway name, nearest exit, mile marker, or GPS coordinates provided with your permission.</li>
              <li>Photographs of vehicle tire, brake, or mechanical damage that you choose to submit.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              2. Use of GPS Location Coordinates
            </h2>
            <p>
              When using the &ldquo;Use My Current Location&rdquo; feature on our roadside request form, your browser prompts you for explicit permission. We use this GPS coordinate data strictly to locate your disabled commercial vehicle on the highway or in a terminal yard, and to dispatch the nearest equipped service vehicle. We do not track your location continuously or share location coordinates with unauthorized third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              3. Communications &amp; SMS Messaging
            </h2>
            <p>
              By providing your telephone number via our request forms or calling our hotline, you agree that we may contact you via telephone or text message (SMS) strictly regarding your service inquiry, estimated arrival times, parts confirmation, and invoicing. We do not sell your telephone number or personal data to marketing third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              4. Data Protection &amp; Security
            </h2>
            <p>
              We use Supabase to store requests and Netlify Forms to transmit request notifications to our business email. These providers process request details to deliver and manage the requested service. We implement reasonable security practices and access restrictions to safeguard customer and fleet information. Access to request logs and customer contact details is restricted to authorized repair technicians and dispatch staff.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              5. Website Analytics
            </h2>
            <p>
              We use Google Tag Manager and may use Google Analytics to understand public page visits, contact-button clicks and successful inquiry submissions. Our custom analytics events contain the public page path and event name, not submitted names, phone numbers, email addresses, GPS coordinates or request details. Google Analytics may use cookies and process browser and device information. You can manage cookies in your browser or use Google’s Analytics opt-out tools. Advertising personalization is not enabled by our website integration.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
              6. Contact Us Regarding Privacy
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
