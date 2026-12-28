'use client';

import React, { useState } from 'react';
import {
  Phone,
  Truck,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Send,
  Loader2,
  FileText,
  AlertTriangle,
} from 'lucide-react';
import { BUSINESS_INFO, CONFIRMED_SERVICES } from '@/lib/constants';
import { submitFleetInquiry } from '@/lib/supabase';
import { trackAnalyticsEvent } from '@/lib/analytics';

export default function FleetServicesPage() {
  const [formData, setFormData] = useState({
    company_name: '',
    contact_person: '',
    phone_number: '',
    email_address: '',
    fleet_size: '5-15 Trucks',
    vehicle_types: 'Class 8 Tractors & 53ft Trailers',
    services_required: [] as string[],
    additional_requirements: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [notificationAccepted, setNotificationAccepted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const toggleService = (title: string) => {
    setFormData((prev) => {
      const exists = prev.services_required.includes(title);
      return {
        ...prev,
        services_required: exists
          ? prev.services_required.filter((s) => s !== title)
          : [...prev.services_required, title],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (
      !formData.company_name.trim() ||
      !formData.contact_person.trim() ||
      !formData.phone_number.trim() ||
      !formData.email_address.trim()
    ) {
      setErrorMsg('Please complete all required company and contact fields.');
      return;
    }

    setSubmitting(true);
    const res = await submitFleetInquiry(formData);
    setSubmitting(false);

    if (res.success) {
      trackAnalyticsEvent('fleet_inquiry');
      setSubmitted(true);
      setNotificationAccepted(res.notificationAccepted);
      window.scrollTo({ top: 300, behavior: 'smooth' });
    } else {
      setErrorMsg(res.error || 'Failed to submit fleet inquiry. Please call us directly.');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900">
      {/* Header */}
      <section className="py-16 bg-brand-navy border-b border-brand-navyBorder text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-amber-400 tracking-widest uppercase">
              COMMERCIAL LOGISTICS &amp; CARRIERS
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight">
              COMMERCIAL FLEET ROADSIDE SERVICES
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
              Dependable mobile breakdown repair and tire support for trucking companies, logistics operators, freight carriers, and trailer fleets operating within our 30-mile Parker service area.
            </p>
          </div>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Urgent Callout for Dispatchers */}
        <div className="p-8 rounded-2xl bg-white border-2 border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-card">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-wider">
              Dispatcher Direct Line
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 uppercase tracking-wide">
              HAVE A FLEET UNIT DISABLED RIGHT NOW?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              If a tractor or trailer in your fleet is currently broken down on a highway in our Parker-area service radius, call our direct line for immediate mobile dispatch assistance.
            </p>
          </div>

          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="shrink-0 inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-black text-base uppercase tracking-wider shadow-lg glow-red transition-all"
          >
            <Phone className="w-5 h-5 animate-pulse" />
            <span>CALL DISPATCH: {BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>

        {/* Benefits for Fleet Operators */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-bold text-brand-red uppercase tracking-wider font-mono">
              OPERATIONAL ADVANTAGE
            </span>
            <h2 className="font-heading font-black text-3xl text-slate-900 uppercase tracking-wide">
              HOW WE SUPPORT YOUR FLEET OPERATIONS
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Commercial fleets depend on uptime and consistent driver support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border-2 border-slate-200 space-y-3 shadow-card hover:border-brand-navy transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-600">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 uppercase tracking-wide">
                Minimizing Driver &amp; Load Downtime
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                We bring commercial tools, brake parts, air fittings, and heavy-duty tires directly to your equipment, preventing hours lost in shop waiting queues.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border-2 border-slate-200 space-y-3 shadow-card hover:border-brand-navy transition-all">
              <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-300 flex items-center justify-center text-brand-red">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 uppercase tracking-wide">
                Eliminate Heavy Towing Costs
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                Towing a Class 8 tractor-trailer can cost thousands before repairs even begin. Our mobile mechanics resolve issues right on the road or yard.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border-2 border-slate-200 space-y-3 shadow-card hover:border-brand-navy transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-300 flex items-center justify-center text-emerald-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 uppercase tracking-wide">
                Clear Communication for Dispatch
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                We keep dispatchers and fleet managers informed with direct updates, accurate diagnoses, and clear descriptions of completed repairs.
              </p>
            </div>
          </div>
        </div>

        {/* Fleet Inquiry Form */}
        <div className="max-w-3xl mx-auto">
          {submitted ? (
            <div className="bg-white border-2 border-emerald-500 p-8 rounded-2xl text-center space-y-4 shadow-card">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-500">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-heading font-black text-2xl text-slate-900 uppercase tracking-wider">
                FLEET INQUIRY SUBMITTED
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                {notificationAccepted ? 'Your fleet inquiry was saved and an email notification was submitted to dispatch.' : 'Your inquiry was saved, but the email notification could not be confirmed. Please call or text dispatch for a timely response.'}
              </p>
              <div className="pt-2">
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-slate-100 border border-slate-300 text-sm text-slate-800 font-bold hover:bg-slate-200"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white border-2 border-slate-200 p-6 sm:p-10 rounded-2xl shadow-card space-y-6 text-slate-900"
            >
              <div className="border-b-2 border-slate-100 pb-3">
                <h3 className="font-heading font-black text-2xl text-slate-900 uppercase tracking-wide flex items-center gap-2">
                  <FileText className="w-6 h-6 text-brand-red" />
                  Fleet Service Inquiry Form
                </h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  Connect with our team to discuss commercial fleet roadside support within 30 miles of Parker, TX.
                </p>
              </div>

              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-300 text-red-700 rounded-lg text-xs flex items-center gap-2 font-bold">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Freight Logistics LLC"
                    value={formData.company_name}
                    onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Contact Person / Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. David Vance, Safety Director"
                    value={formData.contact_person}
                    onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 469-555-0199"
                    value={formData.phone_number}
                    onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. dispatch@apexfreight.com"
                    value={formData.email_address}
                    onChange={(e) => setFormData({ ...formData, email_address: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Approximate Fleet Size
                  </label>
                  <select
                    value={formData.fleet_size}
                    onChange={(e) => setFormData({ ...formData, fleet_size: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-bold outline-none transition-all"
                  >
                    <option value="1-4 Trucks (Owner-Operator / Micro)">1-4 Trucks (Owner-Operator / Micro)</option>
                    <option value="5-15 Trucks">5-15 Trucks</option>
                    <option value="16-50 Trucks">16-50 Trucks</option>
                    <option value="50+ Trucks">50+ Trucks</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Vehicle Types
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Cascadia sleepers, Day cabs, Reefers"
                    value={formData.vehicle_types}
                    onChange={(e) => setFormData({ ...formData, vehicle_types: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Services Commonly Needed
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {CONFIRMED_SERVICES.map((s) => {
                      const selected = formData.services_required.includes(s.title);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => toggleService(s.title)}
                          className={`p-3 rounded-xl border-2 text-xs font-bold text-left flex items-center justify-between transition-all ${
                            selected
                              ? 'bg-red-50 border-brand-red text-brand-red shadow-sm'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400'
                          }`}
                        >
                          <span>{s.title}</span>
                          {selected && <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Additional Fleet Notes or Primary Corridors
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide details on typical routes, travel schedules, or primary terminal hubs..."
                    value={formData.additional_requirements}
                    onChange={(e) =>
                      setFormData({ ...formData, additional_requirements: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-black text-base uppercase tracking-wider shadow-lg glow-red transition-all disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>SUBMIT FLEET INQUIRY</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
