'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Wrench, Filter, Eye, Loader2, PlusCircle } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/constants';
import { fetchGalleryImages } from '@/lib/supabase';
import type { GalleryItem } from '@/types';

const CATEGORIES = [
  'All',
  'Roadside repairs',
  'Mobile service vehicles',
  'Truck and trailer repairs',
  'Tire replacement',
  'Brake repairs',
  'Air system repairs',
  'Tools and equipment',
];

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  useEffect(() => {
    async function load() {
      const data = await fetchGalleryImages();
      setItems(data);
      setLoading(false);
    }
    load();
  }, []);

  const filtered =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900">
      {/* Header */}
      <section className="py-16 bg-brand-navy border-b border-brand-navyBorder text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-amber-400 tracking-widest uppercase">
              FIELD CAPABILITIES &amp; EQUIPMENT
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight">
              ROADSIDE REPAIR &amp; SERVICE GALLERY
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Explore our mobile service vehicles, heavy-duty commercial truck and trailer repair work, and roadside capabilities within our 30-mile Parker service area. Illustrative service photos are shown alongside any uploaded business photographs.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/admin#gallery"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-navyLight border border-amber-400/50 text-amber-300 hover:text-white text-xs font-bold uppercase tracking-wider transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Update Gallery Photos</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <Filter className="w-4 h-4 text-slate-500 shrink-0 ml-1 mr-2" />
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-brand-red text-white shadow-md'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-300'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="p-16 text-center flex flex-col items-center justify-center text-slate-500">
            <Loader2 className="w-8 h-8 animate-spin text-brand-red mb-3" />
            <p className="text-sm font-semibold">Loading gallery photos from database...</p>
          </div>
        ) : (
          /* Image Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="group cursor-pointer bg-white border-2 border-slate-200 hover:border-brand-navy rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-60 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 p-2 rounded-lg bg-black/60 text-white backdrop-blur-sm">
                    <Eye className="w-4 h-4" />
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="px-2.5 py-1 rounded bg-brand-navy text-[10px] font-mono font-bold text-amber-400 uppercase shadow">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-heading font-black text-base text-slate-900 uppercase tracking-wider group-hover:text-brand-red transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 font-medium">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="bg-white border-2 border-slate-200 max-w-3xl w-full rounded-2xl overflow-hidden shadow-2xl space-y-4 p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-80 sm:h-96 w-full rounded-xl overflow-hidden bg-slate-100">
                <Image
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-brand-red uppercase tracking-wider">
                  {selectedImage.category}
                </span>
                <h3 className="font-heading font-black text-2xl text-slate-900 uppercase tracking-wider">
                  {selectedImage.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  {selectedImage.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-xs uppercase tracking-wider shadow"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <Link
                    href="/roadside-assistance"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-bold uppercase tracking-wider hover:bg-slate-800"
                  >
                    <Wrench className="w-4 h-4 text-amber-400" />
                    <span>Request Roadside</span>
                  </Link>
                </div>

                <button
                  onClick={() => setSelectedImage(null)}
                  className="text-xs text-slate-500 hover:text-slate-900 uppercase font-bold"
                >
                  Close [ESC]
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
