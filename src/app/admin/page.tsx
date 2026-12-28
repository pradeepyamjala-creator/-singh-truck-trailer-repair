'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Lock,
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
  ImageIcon,
  Plus,
  Trash2,
  ExternalLink,
  Edit2,
  Save,
  X,
} from 'lucide-react';
import type { RoadsideRequest, FleetInquiry, RoadsideStatus, GalleryItem, ContactMessage } from '@/types';
import {
  isSupabaseConfigured,
  supabase,
  fetchContactMessages,
  updateContactMessage,
  fetchRoadsideRequests,
  updateRoadsideRequest,
  fetchFleetInquiries,
  fetchGalleryImages,
  createGalleryImage,
  updateGalleryImage,
  deleteGalleryImage,
} from '@/lib/supabase';
import { BUSINESS_INFO } from '@/lib/constants';

const STATUS_COLORS: Record<RoadsideStatus, string> = {
  'New Request': 'bg-red-600 text-white border-red-600',
  'Contacted': 'bg-amber-500 text-slate-900 border-amber-500',
  'Service Confirmed': 'bg-blue-600 text-white border-blue-600',
  'In Progress': 'bg-indigo-600 text-white border-indigo-600',
  'Completed': 'bg-emerald-600 text-white border-emerald-600',
  'Cancelled': 'bg-slate-400 text-white border-slate-400',
};

const STATUS_LIST: RoadsideStatus[] = [
  'New Request',
  'Contacted',
  'Service Confirmed',
  'In Progress',
  'Completed',
  'Cancelled',
];

const GALLERY_CATEGORIES: GalleryItem['category'][] = [
  'Roadside repairs',
  'Mobile service vehicles',
  'Truck and trailer repairs',
  'Tire replacement',
  'Brake repairs',
  'Air system repairs',
  'Tools and equipment',
];

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [dataError, setDataError] = useState('');
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);

  // Tabs: 'requests' | 'fleet' | 'gallery' | 'settings' | 'setup' | 'contact'
  const [activeTab, setActiveTab] = useState<'requests' | 'fleet' | 'gallery' | 'settings' | 'setup' | 'contact'>('requests');

  const [roadsideRequests, setRoadsideRequests] = useState<RoadsideRequest[]>([]);
  const [fleetInquiries, setFleetInquiries] = useState<FleetInquiry[]>([]);
  const [galleryImages, setGalleryImages] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Image management state
  const [showAddImage, setShowAddImage] = useState(false);
  const [newImage, setNewImage] = useState({
    title: '',
    category: 'Roadside repairs' as GalleryItem['category'],
    image: '',
    description: '',
  });
  const [editingImageId, setEditingImageId] = useState<string | null>(null);
  const [gallerySuccessMsg, setGallerySuccessMsg] = useState<string | null>(null);

  // Business settings state
  const [bizSettings] = useState({
    phone: BUSINESS_INFO.phoneDisplay,
    operatingHours: BUSINESS_INFO.operatingHours,
    targetMarket: BUSINESS_INFO.targetMarket,
    domain: BUSINESS_INFO.domain,
  });

  // Check URL hash for direct tab switching
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '');
      if (['requests', 'fleet', 'gallery', 'settings', 'setup', 'contact'].includes(hash)) {
        setActiveTab(hash as any);
      }
    }
  }, []);

  useEffect(() => {
    if (!supabase) return;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const allowed = session?.user.app_metadata?.singh_staff === true;
      setIsAuthenticated(allowed);
      if (!allowed) {
        setRoadsideRequests([]); setFleetInquiries([]); setContactMessages([]); setGalleryImages([]);
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) { setAuthError('Staff login is unavailable.'); return; }
    setAuthBusy(true);
    setAuthError('');
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error || data.user?.app_metadata?.singh_staff !== true) {
        await supabase.auth.signOut();
        setAuthError('Sign-in failed or this account is not authorized for staff access.');
      }
    } catch {
      setAuthError('Unable to sign in. Please try again.');
    } finally {
      setPassword('');
      setAuthBusy(false);
    }
  };

  const logout = async () => {
    if (supabase) await supabase.auth.signOut();
    setIsAuthenticated(false);
    setRoadsideRequests([]); setFleetInquiries([]); setContactMessages([]); setGalleryImages([]);
  };

  const loadData = async () => {
    setLoading(true);
    setDataError('');
    try {
      const [requests, fleets, images, contacts] = await Promise.all([
        fetchRoadsideRequests(), fetchFleetInquiries(), fetchGalleryImages(true), fetchContactMessages(),
      ]);
      setRoadsideRequests(requests); setFleetInquiries(fleets); setGalleryImages(images); setContactMessages(contacts);
    } catch {
      setDataError('Could not load dashboard data. Check your connection and permissions, then refresh.');
    } finally { setLoading(false); }
  };

  useEffect(() => {
    if (isAuthenticated) loadData();
  }, [isAuthenticated]);

  const handleStatusChange = async (id: string, newStatus: RoadsideStatus) => {
    const success = await updateRoadsideRequest(id, { status: newStatus });
    if (success) {
      setRoadsideRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
      );
    } else setDataError('Request status could not be saved.');
  };

  const handleNotesChange = async (id: string, notes: string) => {
    if (!await updateRoadsideRequest(id, { admin_notes: notes })) { setDataError('Notes could not be saved.'); return; }
    setRoadsideRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, admin_notes: notes } : r))
    );
  };

  // Gallery CRUD
  const handleCreateImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImage.title.trim() || !newImage.image.trim()) return;

    const res = await createGalleryImage(newImage);
    if (res.success) {
      setGallerySuccessMsg('Image added successfully to cloud database!');
      setNewImage({ title: '', category: 'Roadside repairs', image: '', description: '' });
      setShowAddImage(false);
      await loadData();
      setTimeout(() => setGallerySuccessMsg(null), 3000);
    } else { setDataError('Photo could not be added.'); }
  };

  const handleDeleteImage = async (id: string) => {
    if (confirm('Are you sure you want to delete this photo from the gallery?')) {
      if (!await deleteGalleryImage(id)) { setDataError('Photo could not be deleted.'); return; }
      setGalleryImages((prev) => prev.filter((img) => img.id !== id));
      setGallerySuccessMsg('Photo removed.');
      setTimeout(() => setGallerySuccessMsg(null), 3000);
    }
  };

  const handleSaveEditImage = async (id: string, updates: Partial<GalleryItem>) => {
    if (!await updateGalleryImage(id, updates)) { setDataError('Photo could not be updated.'); return; }
    setEditingImageId(null);
    await loadData();
    setGallerySuccessMsg('Image updated successfully.');
    setTimeout(() => setGallerySuccessMsg(null), 3000);
  };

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
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border-2 border-slate-200 p-8 rounded-2xl shadow-2xl space-y-6 text-center text-slate-900">
          <div className="w-16 h-16 rounded-full bg-brand-navy border-2 border-amber-400 flex items-center justify-center mx-auto text-amber-400">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h1 className="font-heading font-black text-2xl text-slate-900 uppercase tracking-wider">
              Staff &amp; Dispatch Portal
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              Singh Truck &amp; Trailer Repair Business Management
            </p>
          </div>

          <form onSubmit={handleSignIn} className="space-y-4 text-left">
            <label className="block text-sm font-bold text-slate-700">Staff email
              <input type="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} className="w-full mt-2 p-3 border rounded-xl" />
            </label>
            <label className="block text-sm font-bold text-slate-700">Password
              <input type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full mt-2 p-3 border rounded-xl" />
            </label>
            {authError && <p role="alert" className="text-sm text-brand-red">{authError}</p>}
            <button disabled={authBusy || !isSupabaseConfigured} type="submit" className="w-full py-3 rounded-xl bg-brand-red text-white font-bold disabled:opacity-50">{authBusy ? 'Signing in…' : 'Sign in'}</button>
            {!isSupabaseConfigured && <p role="alert">Staff login is not configured.</p>}
          </form>

          <p className="text-[11px] text-slate-400">
            Protected area for authorized repair technicians and dispatch staff only.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-100 min-h-screen text-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top bar */}
        <div className="bg-brand-navy p-6 rounded-2xl border border-brand-navyBorder text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white border border-amber-400 text-brand-red flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-heading font-black text-2xl text-white uppercase tracking-wider">
                BUSINESS MANAGEMENT DASHBOARD
              </h1>
              <div className="flex items-center gap-3 text-xs text-slate-300 mt-0.5">
                <span>Singh Truck &amp; Trailer Repair</span>
                <span>&bull;</span>
                <span className="flex items-center gap-1 font-mono">
                  <Database className="w-3.5 h-3.5 text-amber-400" />
                  {isSupabaseConfigured ? (
                    <span className="text-emerald-400 font-bold">Supabase Connected (Live DB)</span>
                  ) : (
                    <span className="text-amber-400 font-bold">Database unavailable</span>
                  )}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadData}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-brand-navyLight border border-brand-navyBorder text-xs font-bold text-white hover:bg-slate-800 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Data</span>
            </button>
            <button
              onClick={logout}
              className="px-3.5 py-2 rounded-lg bg-red-600/20 border border-red-500 text-xs font-bold text-red-300 hover:bg-red-600 hover:text-white transition-all"
            >
              Log Out
            </button>
          </div>
        </div>

        {dataError && <div role="alert" className="p-4 rounded-xl bg-red-50 text-red-800">{dataError}</div>}
        {/* Global Success Banner */}
        {gallerySuccessMsg && (
          <div className="p-4 bg-emerald-50 border-2 border-emerald-500 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2 shadow">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{gallerySuccessMsg}</span>
          </div>
        )}

        {/* Dashboard Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-white border-2 border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">Roadside Calls</span>
            <span className="text-2xl font-heading font-black text-slate-900 mt-1 block">
              {roadsideRequests.length}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-white border-2 border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">Active / Urgent</span>
            <span className="text-2xl font-heading font-black text-brand-red mt-1 block">
              {roadsideRequests.filter((r) => r.status === 'New Request' || r.status === 'In Progress').length}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-white border-2 border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">Fleet Inquiries</span>
            <span className="text-2xl font-heading font-black text-blue-600 mt-1 block">
              {fleetInquiries.length}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-white border-2 border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">Gallery Photos</span>
            <span className="text-2xl font-heading font-black text-amber-600 mt-1 block">
              {galleryImages.length}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b-2 border-slate-200 gap-3 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('requests')}
            className={`pb-3 px-3 text-sm font-heading font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${
              activeTab === 'requests'
                ? 'border-b-4 border-brand-red text-brand-red'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Roadside Requests ({roadsideRequests.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('gallery')}
            className={`pb-3 px-3 text-sm font-heading font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${
              activeTab === 'gallery'
                ? 'border-b-4 border-brand-red text-brand-red'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Image &amp; Gallery Manager ({galleryImages.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('fleet')}
            className={`pb-3 px-3 text-sm font-heading font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${
              activeTab === 'fleet'
                ? 'border-b-4 border-brand-red text-brand-red'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Fleet Inquiries ({fleetInquiries.length})</span>
          </button>

          <button onClick={() => setActiveTab('contact')} className={`pb-3 px-3 text-sm font-bold ${activeTab === 'contact' ? 'border-b-4 border-brand-red text-brand-red' : 'text-slate-500'}`}>Contact inbox ({contactMessages.length})</button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`pb-3 px-3 text-sm font-heading font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${
              activeTab === 'settings'
                ? 'border-b-4 border-brand-red text-brand-red'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Business Settings</span>
          </button>

          <button
            onClick={() => setActiveTab('setup')}
            className={`pb-3 px-3 text-sm font-heading font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${
              activeTab === 'setup'
                ? 'border-b-4 border-brand-red text-brand-red'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Setup &amp; DNS</span>
          </button>
        </div>

        {/* TAB 1: ROADSIDE REQUESTS */}
        {activeTab === 'requests' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-white p-4 rounded-xl border-2 border-slate-200 shadow-sm">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <input
                  type="text"
                  placeholder="Search driver, phone, location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-brand-navy"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Filter className="w-4 h-4 text-slate-500 shrink-0" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full sm:w-auto px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 font-bold outline-none"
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

            {filteredRequests.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-2xl border-2 border-slate-200 text-slate-500 space-y-2">
                <Truck className="w-8 h-8 mx-auto text-slate-400" />
                <p className="text-sm font-semibold">No roadside requests found.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-6 rounded-2xl bg-white border-2 border-slate-200 shadow-card space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
                            {req.customer_name}
                          </h3>
                          {req.company_name && (
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold border border-slate-200">
                              {req.company_name}
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-mono text-slate-500 mt-0.5">
                          Submitted: {new Date(req.created_at).toLocaleString()}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-600">Status:</span>
                        <select
                          value={req.status}
                          onChange={(e) => handleStatusChange(req.id, e.target.value as RoadsideStatus)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border shadow-sm outline-none ${
                            STATUS_COLORS[req.status]
                          }`}
                        >
                          {STATUS_LIST.map((s) => (
                            <option key={s} value={s} className="bg-white text-slate-900 font-semibold">
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
                        <span className="text-slate-500 uppercase font-bold">Contact &amp; Equipment</span>
                        <p className="text-slate-900 font-black flex items-center gap-1.5 pt-1 text-sm">
                          <Phone className="w-3.5 h-3.5 text-brand-red" />
                          <a href={`tel:${req.phone_number}`} className="hover:underline text-brand-red">
                            {req.phone_number}
                          </a>
                        </p>
                        <p className="text-slate-700 font-medium">Rig: {req.truck_make_model}</p>
                        <p className="text-slate-600">Type: {req.truck_trailer_type}</p>
                        {req.unit_number && <p className="text-amber-700 font-mono font-bold">{req.unit_number}</p>}
                      </div>

                      <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
                        <span className="text-slate-500 uppercase font-bold">Location &amp; Corridors</span>
                        <p className="text-slate-900 font-semibold pt-1 flex items-start gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-brand-red shrink-0 mt-0.5" />
                          <span>{req.breakdown_location}</span>
                        </p>
                        {req.highway && <p className="text-slate-700 font-medium">Highway: {req.highway}</p>}
                        {req.mile_marker && <p className="text-slate-700 font-medium">Marker/Exit: {req.mile_marker}</p>}
                        {req.latitude && req.longitude && (
                          <a
                            href={`https://www.google.com/maps?q=${req.latitude},${req.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-blue-600 font-bold hover:underline pt-1"
                          >
                            <span>Open GPS in Google Maps &rarr;</span>
                          </a>
                        )}
                      </div>

                      <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
                        <span className="text-slate-500 uppercase font-bold">Repair Category</span>
                        <p className="text-brand-red font-black pt-1 text-sm">{req.repair_type}</p>
                        <p className="text-slate-700 leading-relaxed pt-1 font-medium">
                          &ldquo;{req.description}&rdquo;
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-2 items-start sm:items-center">
                      <span className="text-xs font-bold text-slate-600 shrink-0">
                        Dispatch Notes:
                      </span>
                      <input
                        type="text"
                        defaultValue={req.admin_notes || ''}
                        onBlur={(e) => handleNotesChange(req.id, e.target.value)}
                        placeholder="Add ETA, parts needed, or assigned technician..."
                        className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-brand-navy"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: IMAGE & GALLERY MANAGER (NEW) */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border-2 border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div>
                <h2 className="font-heading font-black text-2xl text-slate-900 uppercase tracking-wide flex items-center gap-2">
                  <ImageIcon className="w-6 h-6 text-brand-red" />
                  Website Image &amp; Gallery Manager
                </h2>
                <p className="text-xs text-slate-600 mt-1 font-medium">
                  Add, update, or remove repair photos displayed across your website and public gallery.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowAddImage(!showAddImage)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-heading font-black uppercase tracking-wider shadow-md transition-all"
              >
                {showAddImage ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{showAddImage ? 'Cancel' : 'Add New Photo'}</span>
              </button>
            </div>

            {/* Add Image Form */}
            {showAddImage && (
              <form
                onSubmit={handleCreateImage}
                className="bg-white p-6 sm:p-8 rounded-2xl border-2 border-brand-navy shadow-lg space-y-4"
              >
                <h3 className="font-heading font-black text-lg text-slate-900 uppercase tracking-wider border-b pb-2">
                  Add New Photo to Website Gallery
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Photo Title *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Highway Drive Axle Commercial Tire Swap"
                      value={newImage.title}
                      onChange={(e) => setNewImage({ ...newImage, title: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 outline-none focus:border-brand-navy font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Category *
                    </label>
                    <select
                      value={newImage.category}
                      onChange={(e) => setNewImage({ ...newImage, category: e.target.value as any })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 outline-none focus:border-brand-navy font-bold"
                    >
                      {GALLERY_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Image URL * (Unsplash, Supabase Storage, or direct image link)
                    </label>
                    <input
                      type="url"
                      required
                      placeholder="https://images.unsplash.com/... or https://your-domain.com/photo.jpg"
                      value={newImage.image}
                      onChange={(e) => setNewImage({ ...newImage, image: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 outline-none focus:border-brand-navy font-mono"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Description / Caption
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Describe what repair was performed or what equipment is shown..."
                      value={newImage.description}
                      onChange={(e) => setNewImage({ ...newImage, description: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 outline-none focus:border-brand-navy font-medium"
                    />
                  </div>
                </div>

                {newImage.image && (
                  <div className="mt-2 p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
                    <div className="relative w-20 h-16 rounded-lg overflow-hidden border border-slate-300 shrink-0">
                      <Image src={newImage.image} alt="Preview" fill className="object-cover" />
                    </div>
                    <span className="text-xs text-slate-600 font-medium">Image Preview Ready</span>
                  </div>
                )}

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-heading font-black uppercase tracking-wider shadow-md transition-all"
                  >
                    Save Photo to Gallery
                  </button>
                </div>
              </form>
            )}

            {/* Gallery Images Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden shadow-card flex flex-col justify-between"
                >
                  <div className="relative h-48 w-full bg-slate-100">
                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                    <span className="absolute top-2 left-2 px-2.5 py-1 rounded-md bg-brand-navy text-white text-[10px] font-mono font-bold uppercase shadow">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-4 space-y-2 flex-grow">
                    {editingImageId === item.id ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          defaultValue={item.title}
                          id={`edit-title-${item.id}`}
                          className="w-full px-2 py-1 text-xs border rounded font-bold"
                        />
                        <textarea
                          defaultValue={item.description}
                          id={`edit-desc-${item.id}`}
                          rows={2}
                          className="w-full px-2 py-1 text-xs border rounded"
                        />
                        <input
                          type="url"
                          defaultValue={item.image}
                          id={`edit-img-${item.id}`}
                          className="w-full px-2 py-1 text-xs border rounded font-mono"
                        />
                        <div className="flex gap-2 pt-1">
                          <button
                            onClick={() => {
                              const title = (document.getElementById(`edit-title-${item.id}`) as HTMLInputElement)?.value;
                              const description = (document.getElementById(`edit-desc-${item.id}`) as HTMLTextAreaElement)?.value;
                              const image = (document.getElementById(`edit-img-${item.id}`) as HTMLInputElement)?.value;
                              handleSaveEditImage(item.id, { title, description, image });
                            }}
                            className="px-3 py-1 bg-emerald-600 text-white rounded text-xs font-bold flex items-center gap-1"
                          >
                            <Save className="w-3 h-3" /> Save
                          </button>
                          <button
                            onClick={() => setEditingImageId(null)}
                            className="px-3 py-1 bg-slate-200 text-slate-700 rounded text-xs"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h4 className="font-heading font-black text-sm text-slate-900 uppercase">
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-600 line-clamp-2 font-medium">
                          {item.description}
                        </p>
                      </>
                    )}
                  </div>

                  <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                    <button
                      onClick={() => setEditingImageId(item.id)}
                      className="text-slate-600 hover:text-brand-navy font-bold flex items-center gap-1"
                    >
                      <Edit2 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => handleDeleteImage(item.id)}
                      className="text-red-600 hover:text-red-800 font-bold flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: FLEET INQUIRIES */}
        {activeTab === 'fleet' && (
          <div className="space-y-4">
            {fleetInquiries.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-2xl border-2 border-slate-200 text-slate-500 font-medium">
                No fleet inquiries submitted yet.
              </div>
            ) : (
              fleetInquiries.map((fleet) => (
                <div
                  key={fleet.id}
                  className="p-6 rounded-2xl bg-white border-2 border-slate-200 shadow-card space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
                        {fleet.company_name}
                      </h3>
                      <p className="text-xs text-slate-600 font-medium">
                        Contact: {fleet.contact_person} &bull; {fleet.email_address}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-300 text-xs font-mono font-bold text-amber-700">
                      {fleet.fleet_size}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-slate-500 uppercase font-bold block mb-1">
                        Requested Services:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {fleet.services_required && fleet.services_required.length > 0 ? (
                          fleet.services_required.map((s, idx) => (
                            <span key={idx} className="px-2.5 py-1 rounded bg-slate-100 text-slate-800 font-semibold border border-slate-200">
                              {s}
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-400">General Fleet Support</span>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="text-slate-500 uppercase font-bold block mb-1">
                        Vehicle Fleet Notes:
                      </span>
                      <p className="text-slate-700 font-medium">{fleet.additional_requirements || 'None provided'}</p>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center gap-3">
                    <a
                      href={`tel:${fleet.phone_number}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-red text-white text-xs font-bold uppercase tracking-wider shadow"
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

        {activeTab === 'contact' && (
          <section className="space-y-4">
            <h2 className="text-xl font-bold">Contact messages</h2>
            {contactMessages.length === 0 && <p>No contact messages yet.</p>}
            {contactMessages.map(message => (
              <article key={message.id} className="bg-white p-5 rounded-xl border space-y-2">
                <h3 className="font-bold">{message.name} — {message.subject || 'General inquiry'}</h3>
                <p className="text-xs text-slate-600">{new Date(message.created_at).toLocaleString()}</p>
                <p><a href={'tel:' + message.phone}>{message.phone}</a>{message.email && <> · <a href={'mailto:' + message.email}>{message.email}</a></>}</p>
                <p className="whitespace-pre-wrap">{message.message}</p>
                <label className="text-sm font-bold">Status <select className="border rounded p-2" value={message.status} onChange={async e => {
                  const status = e.target.value as ContactMessage['status'];
                  if (await updateContactMessage(message.id, status)) setContactMessages(prev => prev.map(m => m.id === message.id ? { ...m, status } : m));
                  else setDataError('Message status could not be saved.');
                }}><option>New</option><option>Replied</option><option>Archived</option></select></label>
              </article>
            ))}
          </section>
        )}
        {activeTab === 'settings' && (
          <section className="bg-white p-6 rounded-xl border space-y-3 max-w-3xl">
            <h2 className="text-xl font-bold">Business settings</h2>
            <p>These details are read-only until a persistent settings feature is configured.</p>
            <p>Phone: {bizSettings.phone}</p><p>Hours: {bizSettings.operatingHours}</p><p>Domain: {bizSettings.domain}</p>
          </section>
        )}

        {/* TAB 5: SETUP INSTRUCTIONS */}
        {activeTab === 'setup' && (
          <div className="space-y-6 max-w-4xl">
            <div className="p-6 rounded-2xl bg-white border-2 border-slate-200 space-y-4 shadow-card">
              <div className="flex items-center gap-3">
                <Database className="w-6 h-6 text-emerald-600" />
                <h3 className="font-heading font-black text-xl text-slate-900 uppercase tracking-wider">
                  Supabase Cloud Database Status
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                Connected to project <strong>Singhtruckrepairs (rkwjsivyjkrrgnwgxmhh)</strong>.
              </p>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1">
                <p><strong>URL:</strong> https://rkwjsivyjkrrgnwgxmhh.supabase.co</p>
                <p><strong>Tables:</strong> roadside_requests, fleet_inquiries, contact_messages, gallery_images</p>
                <p><strong>Security:</strong> Row Level Security (RLS) active</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
