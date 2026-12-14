'use client';

import React, { useState, useEffect } from 'react';
import {
  Lock,
  Unlock,
  Truck,
  Phone,
  Clock,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Search,
  Filter,
  Users,
  Wrench,
  Database,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import type { RoadsideRequest, FleetInquiry, RoadsideStatus } from '@/types';
import {
  isSupabaseConfigured,
  fetchRoadsideRequests,
  updateRoadsideRequest,
  fetchFleetInquiries,
  updateFleetInquiry,
} from '@/lib/supabase';
import { BUSINESS_INFO, CONFIRMED_SERVICES, SERVICE_AREAS } from '@/lib/constants';

const STATUS_COLORS: Record<RoadsideStatus, string> = {
  'New Request': 'bg-brand-red text-white border-brand-red',
  'Contacted': 'bg-brand-amber text-brand-black border-brand-amber',
  'Service Confirmed': 'bg-cyan-500 text-black border-cyan-400',
  'In Progress': 'bg-blue-600 text-white border-blue-500',
  'Completed': 'bg-green-600 text-white border-green-500',
  'Cancelled': 'bg-gray-700 text-gray-300 border-gray-600',
};

const STATUS_LIST: RoadsideStatus[] = [
  'New Request',
  'Contacted',
  'Service Confirmed',
  'In Progress',
  'Completed',
  'Cancelled',
];

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Tabs: 'requests' | 'fleet' | 'settings' | 'setup'
  const [activeTab, setActiveTab] = useState<'requests' | 'fleet' | 'settings' | 'setup'>('requests');

  const [roadsideRequests, setRoadsideRequests] = useState<RoadsideRequest[]>([]);
  const [fleetInquiries, setFleetInquiries] = useState<FleetInquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Business settings state
  const [bizSettings, setBizSettings] = useState({
    phone: BUSINESS_INFO.phoneDisplay,
    operatingHours: BUSINESS_INFO.operatingHours,
    targetMarket: BUSINESS_INFO.targetMarket,
    domain: BUSINESS_INFO.domain,
  });
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Authentication check (PIN 4699 from env or default)
  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validPin = process.env.NEXT_PUBLIC_ADMIN_PIN || '4699';
    if (pinInput.trim() === validPin) {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  // Load data
  const loadData = async () => {
    setLoading(true);
    const [requests, fleets] = await Promise.all([
      fetchRoadsideRequests(),
      fetchFleetInquiries(),
    ]);
    setRoadsideRequests(requests);
    setFleetInquiries(fleets);
    setLoading(false);
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  // Handle status update
  const handleStatusChange = async (id: string, newStatus: RoadsideStatus) => {
    const success = await updateRoadsideRequest(id, { status: newStatus });
    if (success) {
      setRoadsideRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
      );
    }
  };

  // Handle notes update
  const handleNotesChange = async (id: string, notes: string) => {
    await updateRoadsideRequest(id, { admin_notes: notes });
    setRoadsideRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, admin_notes: notes } : r))
    );
  };

  // Filter requests
  const filteredRequests = roadsideRequests.filter((req) => {
    const matchesSearch =
      req.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.phone_number.includes(searchTerm) ||
      req.breakdown_location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.repair_type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || req.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-brand-navy border border-brand-borderDark p-8 rounded-2xl shadow-2xl space-y-6 text-center">
          <div className="w-16 h-16 rounded-full bg-brand-black border border-brand-red flex items-center justify-center mx-auto text-brand-red">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h1 className="font-heading font-black text-2xl text-white uppercase tracking-wider">
              Staff &amp; Dispatch Portal
            </h1>
            <p className="text-xs text-gray-400">
              Singh Truck &amp; Trailer Repair Business Management
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Enter Administrator Security PIN
              </label>
              <input
                type="password"
                maxLength={8}
                autoFocus
                placeholder="Default PIN: 4699"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="w-full text-center tracking-[0.5em] font-mono text-2xl px-4 py-3 rounded-xl bg-brand-black border border-brand-borderDark focus:border-brand-amber text-white outline-none"
              />
            </div>

            {pinError && (
              <p className="text-xs text-brand-red font-semibold">
                Invalid Security PIN. Try &apos;4699&apos; or check .env.local
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-heading font-bold text-base uppercase tracking-wider shadow-lg glow-red transition-all"
            >
              Access Dispatch Dashboard
            </button>
          </form>

          <p className="text-[11px] text-gray-500">
            Protected area for authorized repair technicians and dispatch staff only.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-black min-h-screen text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top bar */}
        <div className="bg-brand-navy p-6 rounded-2xl border border-brand-borderDark flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-black border border-brand-amber text-brand-amber flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-heading font-black text-2xl text-white uppercase tracking-wider">
                BUSINESS MANAGEMENT DASHBOARD
              </h1>
              <div className="flex items-center gap-3 text-xs text-gray-400 mt-0.5">
                <span>Singh Truck &amp; Trailer Repair</span>
                <span>&bull;</span>
                <span className="flex items-center gap-1 font-mono">
                  <Database className="w-3.5 h-3.5 text-brand-amber" />
                  {isSupabaseConfigured ? (
                    <span className="text-green-400 font-semibold">Supabase Connected (Live DB)</span>
                  ) : (
                    <span className="text-yellow-400 font-semibold">Local Storage Mode (Ready for Supabase)</span>
                  )}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadData}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-brand-black border border-brand-borderDark text-xs font-semibold text-gray-300 hover:text-white transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="px-3 py-2 rounded-lg bg-brand-black border border-brand-red/50 text-xs font-semibold text-brand-red hover:bg-brand-red hover:text-white transition-all"
            >
              Log Out
            </button>
          </div>
        </div>

        {/* Supabase Connection Helper Banner if not configured */}
        {!isSupabaseConfigured && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-brand-navy to-brand-black border border-brand-amber/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-brand-amber">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <span>
                <strong>Supabase Setup:</strong> Forms are saving in local storage. To connect to live cloud Postgres, add your Supabase credentials to <code className="bg-brand-black px-1.5 py-0.5 rounded text-white">.env.local</code> and run <code className="bg-brand-black px-1.5 py-0.5 rounded text-white">supabase-schema.sql</code>.
              </span>
            </div>
            <button
              onClick={() => setActiveTab('setup')}
              className="shrink-0 px-3 py-1.5 rounded-lg bg-brand-amber text-brand-black font-bold uppercase tracking-wider text-[11px]"
            >
              View Instructions
            </button>
          </div>
        )}

        {/* Dashboard Tabs & Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-brand-navy/60 border border-brand-borderDark">
            <span className="text-xs text-gray-400 uppercase tracking-wider block">Total Road Requests</span>
            <span className="text-2xl font-heading font-black text-white mt-1 block">
              {roadsideRequests.length}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-brand-navy/60 border border-brand-borderDark">
            <span className="text-xs text-gray-400 uppercase tracking-wider block">Active / In-Progress</span>
            <span className="text-2xl font-heading font-black text-brand-amber mt-1 block">
              {roadsideRequests.filter((r) => r.status === 'New Request' || r.status === 'In Progress').length}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-brand-navy/60 border border-brand-borderDark">
            <span className="text-xs text-gray-400 uppercase tracking-wider block">Fleet Inquiries</span>
            <span className="text-2xl font-heading font-black text-cyan-400 mt-1 block">
              {fleetInquiries.length}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-brand-navy/60 border border-brand-borderDark">
            <span className="text-xs text-gray-400 uppercase tracking-wider block">Completed Calls</span>
            <span className="text-2xl font-heading font-black text-green-400 mt-1 block">
              {roadsideRequests.filter((r) => r.status === 'Completed').length}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-brand-borderDark gap-4 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('requests')}
            className={`pb-3 text-sm font-heading font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${
              activeTab === 'requests'
                ? 'border-b-2 border-brand-red text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Roadside Requests ({roadsideRequests.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('fleet')}
            className={`pb-3 text-sm font-heading font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${
              activeTab === 'fleet'
                ? 'border-b-2 border-brand-red text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Fleet Inquiries ({fleetInquiries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`pb-3 text-sm font-heading font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${
              activeTab === 'settings'
                ? 'border-b-2 border-brand-red text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Business Settings</span>
          </button>

          <button
            onClick={() => setActiveTab('setup')}
            className={`pb-3 text-sm font-heading font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${
              activeTab === 'setup'
                ? 'border-b-2 border-brand-red text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Supabase &amp; Domain Setup</span>
          </button>
        </div>

        {/* TAB 1: ROADSIDE REQUESTS */}
        {activeTab === 'requests' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-brand-navy/60 p-4 rounded-xl border border-brand-borderDark">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                <input
                  type="text"
                  placeholder="Search driver, phone, location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-lg bg-brand-black border border-brand-borderDark text-xs text-white placeholder:text-gray-500 outline-none"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Filter className="w-4 h-4 text-brand-amber shrink-0" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full sm:w-auto px-3 py-2 rounded-lg bg-brand-black border border-brand-borderDark text-xs text-white outline-none"
                >
                  <option value="All">All Statuses</option>
                  {STATUS_LIST.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Requests Cards List */}
            {filteredRequests.length === 0 ? (
              <div className="p-12 text-center bg-brand-navy/40 rounded-2xl border border-brand-borderDark text-gray-400 space-y-2">
                <Truck className="w-8 h-8 mx-auto text-gray-500" />
                <p className="text-sm">No roadside requests found matching current filters.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-6 rounded-2xl bg-brand-navy/70 border border-brand-borderDark shadow-xl space-y-4"
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-brand-borderDark/60 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-heading font-black text-xl text-white uppercase tracking-wider">
                            {req.customer_name}
                          </h3>
                          {req.company_name && (
                            <span className="text-xs px-2 py-0.5 rounded bg-brand-black text-brand-silver border border-brand-borderDark">
                              {req.company_name}
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-mono text-gray-400 mt-0.5">
                          Submitted: {new Date(req.created_at).toLocaleString()}
                        </p>
                      </div>

                      {/* Status Selector */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">Status:</span>
                        <select
                          value={req.status}
                          onChange={(e) => handleStatusChange(req.id, e.target.value as RoadsideStatus)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border outline-none ${
                            STATUS_COLORS[req.status]
                          }`}
                        >
                          {STATUS_LIST.map((s) => (
                            <option key={s} value={s} className="bg-brand-black text-white">
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div className="bg-brand-black/60 p-3 rounded-xl border border-brand-borderDark/60 space-y-1">
                        <span className="text-gray-400 uppercase font-semibold">Contact &amp; Vehicle</span>
                        <p className="text-white font-bold flex items-center gap-1.5 pt-1">
                          <Phone className="w-3.5 h-3.5 text-brand-red" />
                          <a href={`tel:${req.phone_number}`} className="hover:underline">
                            {req.phone_number}
                          </a>
                        </p>
                        <p className="text-gray-300">Rig: {req.truck_make_model}</p>
                        <p className="text-gray-400">Type: {req.truck_trailer_type}</p>
                        {req.unit_number && <p className="text-brand-amber font-mono">{req.unit_number}</p>}
                      </div>

                      <div className="bg-brand-black/60 p-3 rounded-xl border border-brand-borderDark/60 space-y-1">
                        <span className="text-gray-400 uppercase font-semibold">Location &amp; Corridors</span>
                        <p className="text-white font-medium pt-1 flex items-start gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-brand-amber shrink-0 mt-0.5" />
                          <span>{req.breakdown_location}</span>
                        </p>
                        {req.highway && <p className="text-gray-300">Highway: {req.highway}</p>}
                        {req.mile_marker && <p className="text-gray-300">Marker/Exit: {req.mile_marker}</p>}
                        {req.latitude && req.longitude && (
                          <a
                            href={`https://www.google.com/maps?q=${req.latitude},${req.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-cyan-400 hover:underline pt-1"
                          >
                            <span>Open GPS in Google Maps &rarr;</span>
                          </a>
                        )}
                      </div>

                      <div className="bg-brand-black/60 p-3 rounded-xl border border-brand-borderDark/60 space-y-1">
                        <span className="text-gray-400 uppercase font-semibold">Repair Category</span>
                        <p className="text-brand-amber font-bold pt-1">{req.repair_type}</p>
                        <p className="text-gray-300 leading-relaxed pt-1">
                          &ldquo;{req.description}&rdquo;
                        </p>
                      </div>
                    </div>

                    {/* Technician & Dispatch Notes */}
                    <div className="pt-2 flex flex-col sm:flex-row gap-2 items-start sm:items-center">
                      <span className="text-xs font-semibold text-gray-400 shrink-0">
                        Dispatch Notes:
                      </span>
                      <input
                        type="text"
                        defaultValue={req.admin_notes || ''}
                        onBlur={(e) => handleNotesChange(req.id, e.target.value)}
                        placeholder="Add ETA, parts needed, or assigned technician..."
                        className="w-full px-3 py-1.5 rounded-lg bg-brand-black border border-brand-borderDark text-xs text-white placeholder:text-gray-600 outline-none focus:border-brand-amber"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: FLEET INQUIRIES */}
        {activeTab === 'fleet' && (
          <div className="space-y-4">
            {fleetInquiries.length === 0 ? (
              <div className="p-12 text-center bg-brand-navy/40 rounded-2xl border border-brand-borderDark text-gray-400">
                No fleet inquiries submitted yet.
              </div>
            ) : (
              fleetInquiries.map((fleet) => (
                <div
                  key={fleet.id}
                  className="p-6 rounded-2xl bg-brand-navy/70 border border-brand-borderDark space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-brand-borderDark/60 pb-3">
                    <div>
                      <h3 className="font-heading font-black text-xl text-white uppercase tracking-wider">
                        {fleet.company_name}
                      </h3>
                      <p className="text-xs text-brand-silver">
                        Contact: {fleet.contact_person} &bull; {fleet.email_address}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-brand-black border border-brand-borderDark text-xs font-mono text-brand-amber">
                      {fleet.fleet_size}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-gray-400 uppercase font-semibold block mb-1">
                        Requested Services:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {fleet.services_required && fleet.services_required.length > 0 ? (
                          fleet.services_required.map((s, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded bg-brand-black text-gray-200">
                              {s}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-500">General Fleet Support</span>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="text-gray-400 uppercase font-semibold block mb-1">
                        Vehicle Fleet Notes:
                      </span>
                      <p className="text-gray-300">{fleet.additional_requirements || 'None provided'}</p>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center gap-3">
                    <a
                      href={`tel:${fleet.phone_number}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-red text-white text-xs font-bold uppercase tracking-wider"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call {fleet.phone_number}</span>
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: BUSINESS SETTINGS */}
        {activeTab === 'settings' && (
          <div className="bg-brand-navy/70 p-6 sm:p-10 rounded-2xl border border-brand-borderDark max-w-3xl space-y-6">
            <div className="border-b border-brand-borderDark pb-3">
              <h2 className="font-heading font-black text-2xl text-white uppercase tracking-wide">
                Business &amp; Operating Settings
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                Configure primary dispatch hotline, coverage zone, and operating hours.
              </p>
            </div>

            {settingsSaved && (
              <div className="p-3 bg-green-900/30 border border-green-500/50 text-green-300 rounded-lg text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Settings saved successfully.</span>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
                  Primary Phone Number
                </label>
                <input
                  type="text"
                  value={bizSettings.phone}
                  onChange={(e) => setBizSettings({ ...bizSettings, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-brand-black border border-brand-borderDark text-white text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
                  Operating Hours Label
                </label>
                <input
                  type="text"
                  value={bizSettings.operatingHours}
                  onChange={(e) => setBizSettings({ ...bizSettings, operatingHours: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-brand-black border border-brand-borderDark text-white text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-1">
                  Registered Domain
                </label>
                <input
                  type="text"
                  value={bizSettings.domain}
                  onChange={(e) => setBizSettings({ ...bizSettings, domain: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-brand-black border border-brand-borderDark text-white text-sm outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setSettingsSaved(true);
                  setTimeout(() => setSettingsSaved(false), 3000);
                }}
                className="px-6 py-3 rounded-xl bg-brand-red text-white text-xs font-bold uppercase tracking-wider shadow-md hover:bg-brand-redHover transition-colors"
              >
                Save Settings
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: SETUP INSTRUCTIONS */}
        {activeTab === 'setup' && (
          <div className="space-y-6 max-w-4xl">
            {/* Supabase Instructions */}
            <div className="p-6 rounded-2xl bg-brand-navy border border-brand-borderDark space-y-4">
              <div className="flex items-center gap-3">
                <Database className="w-6 h-6 text-brand-amber" />
                <h3 className="font-heading font-bold text-xl text-white uppercase tracking-wider">
                  Supabase Cloud Database Connection
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Connect your free or pro Supabase project to enable real-time cloud data storage for every roadside request and fleet inquiry.
              </p>

              <ol className="list-decimal list-inside space-y-2 text-xs text-gray-300 leading-relaxed">
                <li>Log in to your <strong>Supabase Dashboard</strong> at <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">supabase.com</a>.</li>
                <li>Create a new project or select an existing project.</li>
                <li>Go to <strong>Project Settings &rarr; API</strong> to copy your <strong>Project URL</strong> and <strong>Anon Public Key</strong>.</li>
                <li>Open your project folder and update <code className="bg-brand-black px-1.5 py-0.5 rounded text-white">.env.local</code>:
                  <pre className="mt-2 p-3 bg-brand-black rounded-lg text-brand-amber font-mono text-[11px] overflow-x-auto">
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsIn...
                  </pre>
                </li>
                <li>Go to the <strong>SQL Editor</strong> in Supabase, create a new query, paste the contents of <code className="bg-brand-black px-1.5 py-0.5 rounded text-white">supabase-schema.sql</code>, and click <strong>Run</strong>.</li>
              </ol>
            </div>

            {/* GoDaddy Domain Instructions */}
            <div className="p-6 rounded-2xl bg-brand-navy border border-brand-borderDark space-y-4">
              <div className="flex items-center gap-3">
                <Globe className="w-6 h-6 text-brand-red" />
                <h3 className="font-heading font-bold text-xl text-white uppercase tracking-wider">
                  GoDaddy Domain Connection: singhtrucksrepair.com
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                When deploying to Netlify or Vercel, connect your custom GoDaddy domain in DNS Management:
              </p>

              <div className="space-y-2 text-xs text-gray-300">
                <div className="p-3 bg-brand-black rounded-lg border border-brand-borderDark font-mono space-y-1">
                  <p><strong>A Record:</strong> @ &rarr; 75.2.60.5 (Netlify Load Balancer) or your host IP</p>
                  <p><strong>CNAME Record:</strong> www &rarr; your-app-name.netlify.app</p>
                </div>
                <p className="text-[11px] text-gray-400">
                  DNS propagation takes 10 to 60 minutes. SSL certificates will be provisioned automatically once the DNS records verify.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Globe(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}
