'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Phone,
  MessageSquare,
  Clock,
  MapPin,
  Wrench,
  Send,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Truck,
} from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/constants';
import { submitContactMessage } from '@/lib/supabase';
import { trackAnalyticsEvent } from '@/lib/analytics';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [notificationAccepted, setNotificationAccepted] = useState(false);
  useEffect(() => {
    const reference = new URLSearchParams(window.location.search).get('reference');
    if (reference && /^[a-f0-9-]{36}$/i.test(reference)) {
      setFormData(prev => ({ ...prev, subject: `Change request ${reference}`, message: `Please update request ${reference}:\n` }));
    }
  }, []);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setErrorMsg('Please enter your name, phone number, and message.');
      return;
    }

    setSubmitting(true);
    const res = await submitContactMessage(formData);
    setSubmitting(false);

    if (res.success) {
      const isChange = /^Change request [a-f0-9-]{36}/i.test(formData.subject) || /^[a-f0-9-]{36}$/i.test(new URLSearchParams(window.location.search).get('reference') || '');
      trackAnalyticsEvent(isChange ? 'request_change' : 'contact_inquiry');
      setSubmitted(true);
      setNotificationAccepted(res.notificationAccepted);
      setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
    } else {
      setErrorMsg(res.error || 'Failed to send message. Please call us directly.');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900">
      {/* Header */}
      <section className="py-16 bg-brand-navy border-b border-brand-navyBorder text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-amber-400 tracking-widest uppercase">
              GET IN TOUCH
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight">
              CONTACT DISPATCH &amp; REPAIR SUPPORT
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
              For emergency highway roadside assistance, commercial fleet support, or general service inquiries within 30 miles of Parker, TX.
            </p>
          </div>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Business Info Column */}
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-wider">
                Direct Dispatch Hotline
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 uppercase tracking-wide">
                SINGH TRUCK &amp; TRAILER REPAIR
              </h2>
              <p className="text-base text-slate-600 font-medium">
                Heavy-Duty Truck &amp; Trailer Roadside Assistance
              </p>
            </div>

            {/* Quick Contact Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-3 p-4 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-bold text-base uppercase tracking-wider shadow-lg glow-red transition-all"
              >
                <Phone className="w-5 h-5 animate-pulse" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={`sms:${BUSINESS_INFO.smsRaw}`}
                className="flex items-center justify-center gap-3 p-4 rounded-xl bg-brand-navy hover:bg-slate-800 text-white font-heading font-bold text-base uppercase tracking-wider transition-all shadow"
              >
                <MessageSquare className="w-5 h-5 text-amber-400" />
                <span>Send SMS Message</span>
              </a>
            </div>

            <a href={`mailto:${BUSINESS_INFO.email}`} className="block break-all font-bold text-brand-red underline underline-offset-4">{BUSINESS_INFO.email}</a>

            {/* Key Information Cards */}
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-white border-2 border-slate-200 flex items-start gap-4 shadow-sm">
                <Truck className="w-6 h-6 text-brand-red shrink-0 mt-1" />
                <div>
                  <h3 className="font-heading font-bold text-base text-slate-900 uppercase tracking-wider">
                    Business Model
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-medium">
                    100% Mobile Roadside Service. We do not operate a walk-in repair shop. Technicians dispatch directly to your breakdown location.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border-2 border-slate-200 flex items-start gap-4 shadow-sm">
                <Clock className="w-6 h-6 text-amber-500 shrink-0 mt-1" />
                <div>
                  <h3 className="font-heading font-bold text-base text-slate-900 uppercase tracking-wider">
                    Operating Hours
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-medium">
                    {BUSINESS_INFO.operatingHours}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border-2 border-slate-200 flex items-start gap-4 shadow-sm">
                <MapPin className="w-6 h-6 text-brand-red shrink-0 mt-1" />
                <div>
                  <h3 className="font-heading font-bold text-base text-slate-900 uppercase tracking-wider">
                    Service Coverage
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-medium">
                    Mobile service within a 30-mile radius of Parker, Texas 75002. Call or text your exact location to confirm coverage.
                  </p>
                </div>
              </div>
            </div>

            {/* Roadside link CTA */}
            <div className="p-6 rounded-2xl bg-white border-2 border-brand-red/50 space-y-3 shadow-card">
              <h3 className="font-heading font-bold text-lg text-slate-900 uppercase tracking-wide">
                Need To Send GPS Coordinates?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                If you are currently broken down on a highway shoulder, use our dedicated GPS roadside request tool for rapid location sharing.
              </p>
              <Link
                href="/roadside-assistance"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-redHover transition-colors shadow"
              >
                <Wrench className="w-4 h-4" />
                <span>Open Roadside Request Form</span>
              </Link>
            </div>
          </div>

          {/* Contact Message Form (High Contrast White) */}
          <div className="bg-white border-2 border-slate-200 p-6 sm:p-10 rounded-2xl shadow-card space-y-6">
            <div className="border-b-2 border-slate-100 pb-3">
              <h2 className="font-heading font-black text-2xl text-slate-900 uppercase tracking-wide">
                Send a General Message
              </h2>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                For general questions, fleet inquiries, or changes to existing service requests. Include the request reference ID when making a change.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 bg-slate-50 border-2 border-emerald-500 rounded-2xl text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-500">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl text-slate-900 uppercase tracking-wide">
                  Message Sent Successfully
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  {notificationAccepted ? 'Your inquiry was saved and an email notification was submitted to dispatch.' : 'Your inquiry was saved, but the email notification could not be confirmed. Please call or text dispatch for a timely response.'}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 px-5 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-800 font-bold hover:bg-slate-100"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-300 text-red-700 rounded-lg text-xs flex items-center gap-2 font-bold">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Robert Miller"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Contact Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 469-555-0144"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. driver@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Service inquiry, fleet quote, or change request ID"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-black text-base uppercase tracking-wider shadow-lg glow-red transition-all disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
