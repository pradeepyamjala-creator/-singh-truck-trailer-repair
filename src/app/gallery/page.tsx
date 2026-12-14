'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Wrench, Filter, Eye } from 'lucide-react';
import { GALLERY_ITEMS, BUSINESS_INFO } from '@/lib/constants';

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
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<(typeof GALLERY_ITEMS)[0] | null>(null);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-brand-black min-h-screen text-white">
      {/* Header */}
      <section className="py-16 bg-gradient-to-b from-brand-navy to-brand-black border-b border-brand-borderDark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-brand-amber tracking-widest uppercase">
              FIELD CAPABILITIES &amp; EQUIPMENT
            </span>
            <h1 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight">
              ROADSIDE REPAIR &amp; SERVICE GALLERY
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Explore our mobile service equipment, heavy-duty commercial truck and trailer repair work, and roadside capabilities across North Texas.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <Filter className="w-4 h-4 text-brand-amber shrink-0 ml-1 mr-2" />
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-brand-red text-white shadow-md'
                    : 'bg-brand-navy/60 hover:bg-brand-navy text-gray-300 border border-brand-borderDark'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group cursor-pointer bg-brand-navy/60 border border-brand-borderDark hover:border-brand-silver/50 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-60 w-full overflow-hidden bg-brand-black">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                <div className="absolute top-3 right-3 p-2 rounded-lg bg-brand-black/75 backdrop-blur-sm text-brand-amber">
                  <Eye className="w-4 h-4" />
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="px-2.5 py-1 rounded bg-brand-black/85 text-[10px] font-mono text-brand-amber border border-brand-borderDark uppercase">
                    {item.category}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-2">
                <h3 className="font-heading font-bold text-base text-white uppercase tracking-wider group-hover:text-brand-amber transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="bg-brand-navy border border-brand-borderDark max-w-3xl w-full rounded-2xl overflow-hidden shadow-2xl space-y-4 p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-80 sm:h-96 w-full rounded-xl overflow-hidden">
                <Image
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-brand-amber uppercase tracking-wider">
                  {selectedImage.category}
                </span>
                <h3 className="font-heading font-black text-2xl text-white uppercase tracking-wider">
                  {selectedImage.title}
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {selectedImage.description}
                </p>
              </div>

              <div className="pt-4 border-t border-brand-borderDark flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-bold text-xs uppercase tracking-wider"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <Link
                    href="/roadside-assistance"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-black border border-brand-amber text-brand-amber text-xs font-bold uppercase tracking-wider"
                  >
                    <Wrench className="w-4 h-4" />
                    <span>Request Roadside</span>
                  </Link>
                </div>

                <button
                  onClick={() => setSelectedImage(null)}
                  className="text-xs text-gray-400 hover:text-white uppercase font-semibold"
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
