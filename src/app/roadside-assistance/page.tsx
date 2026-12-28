'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Phone,
  MessageSquare,
  Compass,
  AlertTriangle,
  CheckCircle2,
  Send,
  Loader2,
  Info,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICE_OPTIONS } from '@/lib/constants';
import { submitRoadsideRequest } from '@/lib/supabase';
import { trackAnalyticsEvent } from '@/lib/analytics';

function RoadsideAssistanceForm() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get('service') || '';
  const initialService = SERVICE_OPTIONS.includes(requestedService) ? requestedService : '';
  const initialHighway = searchParams.get('highway') || '';

  const [formData, setFormData] = useState({
    customer_name: '',
    phone_number: '',
    company_name: '',
    truck_trailer_type: 'Semi-Truck & 53ft Trailer',
    truck_make_model: '',
    unit_number: '',
    breakdown_location: '',
    highway: initialHighway,
    mile_marker: '',
    repair_type: initialService || SERVICE_OPTIONS[0],
    description: '',
    photo_url: '',
    preferred_contact_method: 'phone' as 'phone' | 'text' | 'either',
    latitude: null as number | null,
    longitude: null as number | null,
  });

  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [gpsSuccess, setGpsSuccess] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [notificationAccepted, setNotificationAccepted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, repair_type: initialService }));
    }
  }, [initialService]);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setGpsError('Geolocation is not supported by your browser. Please enter your location manually.');
      return;
    }

    setGpsLoading(true);
    setGpsError(null);
    setGpsSuccess(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = parseFloat(position.coords.latitude.toFixed(6));
        const lng = parseFloat(position.coords.longitude.toFixed(6));
        setFormData((prev) => ({
          ...prev,
          latitude: lat,
          longitude: lng,
          breakdown_location: prev.breakdown_location
            ? `${prev.breakdown_location} (GPS: ${lat}, ${lng})`
            : `GPS Coordinates: ${lat}, ${lng}`,
        }));
        setGpsSuccess(`Acquired GPS coordinates: ${lat}, ${lng}`);
        setGpsLoading(false);
      },
      (error) => {
        setGpsLoading(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setGpsError('GPS permission was denied. Please type your location manually below.');
            break;
          case error.POSITION_UNAVAILABLE:
            setGpsError('Location information is unavailable. Please enter your highway/exit manually.');
            break;
          case error.TIMEOUT:
            setGpsError('GPS request timed out. Please enter your location manually.');
            break;
          default:
            setGpsError('Could not obtain GPS coordinates. Please enter location manually.');
            break;
        }
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!formData.customer_name.trim() || !formData.phone_number.trim() || !formData.breakdown_location.trim()) {
      setSubmitError('Please fill in your name, contact phone number, and breakdown location.');
      return;
    }

    setSubmitting(true);
    const result = await submitRoadsideRequest(formData);
    setSubmitting(false);

    if (result.success && result.id) {
      trackAnalyticsEvent('roadside_request');
      setSubmittedId(result.id);
      setNotificationAccepted(result.notificationAccepted);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setSubmitError(result.error || 'Failed to submit request. Please call us directly.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Safety Warning Banner */}
      <div className="bg-red-50 border-2 border-brand-red p-4 rounded-xl flex items-start gap-3 shadow-sm">
        <AlertTriangle className="w-6 h-6 text-brand-red shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-slate-800">
          <span className="font-bold text-brand-red uppercase tracking-wider block mb-0.5">
            CRITICAL SAFETY NOTICE
          </span>
          If your commercial vehicle breakdown is positioned in an active traffic lane or presents an immediate safety hazard, move to safety behind the guardrail and contact emergency services (<strong>911</strong>) immediately.
        </div>
      </div>

      {/* Immediate Call Notice */}
      <div className="bg-brand-navy p-6 rounded-2xl border border-brand-navyBorder text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-wide">
            EMERGENCY ROADSIDE ASSISTANCE
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
            Within 30 miles of Parker, TX? Call or text dispatch directly for immediate assistance.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-black text-base tracking-wide uppercase shadow-lg glow-red transition-all"
          >
            <Phone className="w-5 h-5 animate-pulse" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <a href={`sms:${BUSINESS_INFO.smsRaw}`} className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-amber-400 text-amber-300 font-bold"><MessageSquare className="w-5 h-5" /> Text</a>
        </div>
      </div>

      {/* Success Confirmation Card */}
      {submittedId ? (
        <div className="bg-white border-2 border-emerald-500 p-8 rounded-2xl shadow-xl space-y-6 text-center text-slate-900 animate-fade-in">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-500">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 uppercase tracking-wide">
              ROAD ASSISTANCE REQUEST RECEIVED
            </h2>
            <p className="text-sm font-mono font-bold text-brand-red">
              Reference ID: <span className="font-mono text-slate-900">{submittedId}</span>
            </p>
            <p className="text-sm text-slate-700 max-w-xl mx-auto pt-2 leading-relaxed font-medium">
              Your request was saved. Call dispatch to confirm that a technician is available. We may contact you at{' '}
              <strong className="text-slate-900">{formData.phone_number}</strong> to confirm service and arrival details.
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 max-w-lg mx-auto font-medium">
            <span className="text-amber-700 font-bold block mb-1">
              Notice: Dispatch Confirmation
            </span>
            {notificationAccepted ? 'Your request was saved and a dispatch notification was submitted. This does not confirm technician availability or dispatch.' : 'Your request was saved, but we could not confirm that the email notification was accepted. Please call or text dispatch with your reference ID.'} For urgent breakdowns, call dispatch now.
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-sm uppercase tracking-wide shadow-md"
            >
              <Phone className="w-4 h-4" />
              <span>Call Dispatch Now for Urgent Update</span>
            </a>
            <a href={`sms:${BUSINESS_INFO.smsRaw}`} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 text-slate-900 font-bold text-sm"><MessageSquare className="w-4 h-4" /> Text Dispatch</a>
            <a href={`/contact?reference=${encodeURIComponent(submittedId)}`} className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-brand-red text-brand-red font-bold text-sm">Change This Request</a>
            <button
              onClick={() => {
                setSubmittedId(null);
                setFormData({
                  customer_name: '',
                  phone_number: '',
                  company_name: '',
                  truck_trailer_type: 'Semi-Truck & 53ft Trailer',
                  truck_make_model: '',
                  unit_number: '',
                  breakdown_location: '',
                  highway: '',
                  mile_marker: '',
                  repair_type: SERVICE_OPTIONS[0],
                  description: '',
                  photo_url: '',
                  preferred_contact_method: 'phone',
                  latitude: null,
                  longitude: null,
                });
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-sm font-bold transition-colors"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      ) : (
        /* Roadside Assistance Request Form (High Contrast White) */
        <form
          onSubmit={handleSubmit}
          className="bg-white border-2 border-slate-200 p-6 sm:p-10 rounded-2xl shadow-card space-y-8 text-slate-900"
        >
          {submitError && (
            <div className="p-4 bg-red-50 border-2 border-red-500 text-red-800 rounded-xl text-sm flex items-center gap-2 font-bold">
              <AlertTriangle className="w-5 h-5 shrink-0 text-brand-red" />
              <span>{submitError}</span>
            </div>
          )}

          {/* SECTION 1: CONTACT DETAILS */}
          <div className="space-y-4">
            <h2 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wider border-b-2 border-slate-100 pb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-brand-red text-white text-xs flex items-center justify-center font-bold">1</span>
              Contact &amp; Driver Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Customer / Driver Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={formData.customer_name}
                  onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Phone Number (Active Mobile) *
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
                  Company Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Swift Logistics / Owner-Operator"
                  value={formData.company_name}
                  onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Preferred Contact Method
                </label>
                <select
                  value={formData.preferred_contact_method}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      preferred_contact_method: e.target.value as 'phone' | 'text' | 'either',
                    })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-bold outline-none transition-all"
                >
                  <option value="phone">Direct Phone Call (Recommended)</option>
                  <option value="text">SMS Text Message</option>
                  <option value="either">Either Call or Text</option>
                </select>
              </div>
            </div>
          </div>

          {/* SECTION 2: BREAKDOWN LOCATION & GPS */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-slate-100 pb-2 gap-2">
              <h2 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-brand-red text-white text-xs flex items-center justify-center font-bold">2</span>
                Breakdown Location
              </h2>

              <button
                type="button"
                onClick={handleGetLocation}
                disabled={gpsLoading}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50 shadow-sm"
              >
                {gpsLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                    <span>Locating GPS...</span>
                  </>
                ) : (
                  <>
                    <Compass className="w-4 h-4 text-amber-400" />
                    <span>Use My Current Location</span>
                  </>
                )}
              </button>
            </div>

            {gpsError && (
              <div className="p-3 bg-red-50 border border-red-300 text-red-700 rounded-lg text-xs flex items-center gap-2 font-medium">
                <Info className="w-4 h-4 shrink-0 text-red-600" />
                <span>{gpsError}</span>
              </div>
            )}

            {gpsSuccess && (
              <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-lg text-xs flex items-center gap-2 font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{gpsSuccess}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-3">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Current Location / Physical Landmarks *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Shoulder of I-35E Southbound near Exit 422, or Flying J Hutchins"
                  value={formData.breakdown_location}
                  onChange={(e) => setFormData({ ...formData, breakdown_location: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Highway / Interstate
                </label>
                <input
                  type="text"
                  placeholder="e.g. I-35E, I-20, I-45"
                  value={formData.highway}
                  onChange={(e) => setFormData({ ...formData, highway: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Mile Marker or Nearest Exit
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mile Marker 418 / Exit 12"
                  value={formData.mile_marker}
                  onChange={(e) => setFormData({ ...formData, mile_marker: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Direction of Travel
                </label>
                <select
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-semibold outline-none transition-all"
                  onChange={(e) => {
                    if (e.target.value) {
                      setFormData((prev) => ({
                        ...prev,
                        breakdown_location: `${prev.breakdown_location} (${e.target.value})`,
                      }));
                    }
                  }}
                >
                  <option value="">Select Direction</option>
                  <option value="Northbound">Northbound</option>
                  <option value="Southbound">Southbound</option>
                  <option value="Eastbound">Eastbound</option>
                  <option value="Westbound">Westbound</option>
                  <option value="Rest Area / Travel Center">Rest Area / Travel Center</option>
                  <option value="Customer Warehouse / Dock">Customer Warehouse / Dock</option>
                </select>
              </div>
            </div>
          </div>

          {/* SECTION 3: VEHICLE & REPAIR INFORMATION */}
          <div className="space-y-4">
            <h2 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wider border-b-2 border-slate-100 pb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-brand-red text-white text-xs flex items-center justify-center font-bold">3</span>
              Vehicle &amp; Repair Requirements
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Vehicle / Equipment Type *
                </label>
                <select
                  value={formData.truck_trailer_type}
                  onChange={(e) => setFormData({ ...formData, truck_trailer_type: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-bold outline-none transition-all"
                >
                  <option value="Semi-Truck & 53ft Trailer">Semi-Truck &amp; 53ft Trailer</option>
                  <option value="Tractor Only (Bobtail)">Tractor Only (Bobtail)</option>
                  <option value="Commercial Semi-Trailer Only">Commercial Semi-Trailer Only</option>
                  <option value="Class 7/8 Box Truck">Class 7/8 Heavy Box Truck</option>
                  <option value="Flatbed / Lowboy Trailer">Flatbed / Lowboy Trailer</option>
                  <option value="Refrigerated (Reefer) Trailer">Refrigerated (Reefer) Trailer</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Truck Make &amp; Model *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2022 Freightliner Cascadia"
                  value={formData.truck_make_model}
                  onChange={(e) => setFormData({ ...formData, truck_make_model: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Unit Number (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Truck #104 / Trailer #5022"
                  value={formData.unit_number}
                  onChange={(e) => setFormData({ ...formData, unit_number: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Primary Repair Required *
                </label>
                <select
                  value={formData.repair_type}
                  onChange={(e) => setFormData({ ...formData, repair_type: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-black outline-none transition-all text-brand-red"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="text-slate-900 font-semibold">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-3">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Description of Issue &amp; Symptoms *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe symptoms: tire size if known (e.g. 295/75R22.5), low air alarm sounding, locked trailer brakes, alternator failure, etc."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Photo URL (Optional)
                </label>
                <input
                  type="url"
                  placeholder="Optional image link of tire damage, dashboard alert, or air leak"
                  value={formData.photo_url}
                  onChange={(e) => setFormData({ ...formData, photo_url: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-brand-navy focus:bg-white text-slate-900 text-sm font-mono outline-none transition-all placeholder:text-slate-400"
                />
              </div>
            </div>
          </div>

          {/* Submission notice & Button */}
          <div className="pt-4 border-t-2 border-slate-100 space-y-4">
            <div className="text-xs text-slate-500 leading-relaxed font-medium">
              By submitting this form, you authorize Singh Truck &amp; Trailer Repair to use your request details for dispatch notifications and contact you by call or SMS about this inquiry. No dispatch is finalized until confirmed with dispatch.
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-black text-lg uppercase tracking-wider shadow-lg glow-red transition-all disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Sending Request...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>SUBMIT ROADSIDE REQUEST</span>
                  </>
                )}
              </button>

              <div className="text-xs text-slate-600 text-center sm:text-right font-medium">
                Or call directly:{' '}
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="text-brand-red font-black underline text-sm"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

export default function RoadsideAssistancePage() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="p-12 text-center text-slate-500 flex flex-col items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-brand-red mb-3" />
              <p>Loading roadside assistance dispatch form...</p>
            </div>
          }
        >
          <RoadsideAssistanceForm />
        </Suspense>
      </div>
    </div>
  );
}
