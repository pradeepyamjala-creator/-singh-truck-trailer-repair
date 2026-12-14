'use client';

import React, { useState } from 'react';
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
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/constants';
import { submitContactMessage } from '@/lib/supabase';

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
      setSubmitted(true);
      setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
    } else {
      setErrorMsg(res.error || 'Failed to send message. Please call us directly.');
    }
  };

  return (
    <div className="bg-brand-black min-h-screen text-white">
      {/* Header */}
      <section className="py-16 bg-gradient-to-b from-brand-navy to-brand-black border-b border-brand-borderDark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-brand-amber tracking-widest uppercase">
              GET IN TOUCH
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight">
              CONTACT DISPATCH &amp; REPAIR SUPPORT
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              For emergency highway roadside assistance, commercial fleet support, or general service inquiries in the Dallas–Fort Worth region.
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
              <span className="text-xs font-mono font-bold text-brand-amber uppercase tracking-wider">
                Direct Dispatch Hotline
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase tracking-wide">
                SINGH TRUCK &amp; TRAILER REPAIR
              </h2>
              <p className="text-base text-gray-300">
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
                href={`sms:${BUSINESS_INFO.smsRaw}?body=Inquiry%20regarding%20roadside%20repair:%20`}
                className="flex items-center justify-center gap-3 p-4 rounded-xl bg-brand-navy hover:bg-brand-navy/80 border border-brand-borderDark text-white font-heading font-bold text-base uppercase tracking-wider transition-all"
              >
                <MessageSquare className="w-5 h-5 text-brand-amber" />
                <span>Send SMS Message</span>
              </a>
            </div>

            {/* Key Information Cards */}
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-brand-navy/60 border border-brand-borderDark flex items-start gap-4">
                <Truck className="w-6 h-6 text-brand-amber shrink-0 mt-1" />
                <div>
                  <h3 className="font-heading font-bold text-base text-white uppercase tracking-wider">
                    Business Model
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 mt-0.5">
                    100% Mobile Roadside Service. We do not operate a walk-in repair shop. Technicians dispatch directly to your breakdown location.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-brand-navy/60 border border-brand-borderDark flex items-start gap-4">
                <Clock className="w-6 h-6 text-brand-amber shrink-0 mt-1" />
                <div>
                  <h3 className="font-heading font-bold text-base text-white uppercase tracking-wider">
                    Operating Hours
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 mt-0.5">
                    {BUSINESS_INFO.operatingHours}
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-brand-navy/60 border border-brand-borderDark flex items-start gap-4">
                <MapPin className="w-6 h-6 text-brand-amber shrink-0 mt-1" />
                <div>
                  <h3 className="font-heading font-bold text-base text-white uppercase tracking-wider">
                    Service Coverage
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 mt-0.5">
                    Serving 20 Dallas–Fort Worth municipalities and freight corridors: I-35, I-35E, I-35W, I-20, I-30, I-45, I-635, I-820, US-75, and US-380.
                  </p>
                </div>
              </div>
            </div>

            {/* Roadside link CTA */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-brand-red/20 via-brand-navy to-brand-black border border-brand-red/50 space-y-3">
              <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wide">
                Need To Send GPS Coordinates?
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                If you are currently broken down on a highway shoulder, use our dedicated GPS roadside request tool for rapid location sharing.
              </p>
              <Link
                href="/roadside-assistance"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-redHover transition-colors"
              >
                <Wrench className="w-4 h-4" />
                <span>Open Roadside Request Form</span>
              </Link>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="bg-brand-navy/70 border border-brand-borderDark p-6 sm:p-10 rounded-2xl shadow-2xl space-y-6">
            <div className="border-b border-brand-borderDark pb-3">
              <h2 className="font-heading font-black text-2xl text-white uppercase tracking-wide">
                Send a General Message
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                For non-emergency questions, fleet account inquiries, or business communications.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 bg-brand-black/60 border border-green-500/80 rounded-2xl text-center space-y-3">
                <div className="w-12 h-12 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto border border-green-500">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl text-white uppercase tracking-wide">
                  Message Sent Successfully
                </h3>
                <p className="text-xs text-gray-300">
                  Thank you. We have received your inquiry and will respond promptly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 px-5 py-2 rounded-xl bg-brand-navy border border-brand-borderDark text-xs text-gray-300 hover:text-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 bg-brand-red/20 border border-brand-red text-red-200 rounded-lg text-xs flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Robert Miller"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-brand-black border border-brand-borderDark focus:border-brand-amber text-white text-sm outline-none placeholder:text-gray-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
                    Contact Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 469-555-0144"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-brand-black border border-brand-borderDark focus:border-brand-amber text-white text-sm outline-none placeholder:text-gray-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. driver@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-brand-black border border-brand-borderDark focus:border-brand-amber text-white text-sm outline-none placeholder:text-gray-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Service Area Inquiry / Fleet Quote"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-brand-black border border-brand-borderDark focus:border-brand-amber text-white text-sm outline-none placeholder:text-gray-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-brand-black border border-brand-borderDark focus:border-brand-amber text-white text-sm outline-none placeholder:text-gray-500"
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
