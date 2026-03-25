'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const categories = ['All', 'Safaris', 'Wildlife', 'Cultural', 'Beaches'];

const guestPhotos = [
  { src: '/images/guest-safari-jeep.jpeg',    alt: 'Guests with safari jeep at Wilpattu', caption: 'Ready for Wilpattu Safari!', cat: 'Safaris',  tall: true  },
  { src: '/images/guest-wilpattu-park.jpeg',  alt: 'Guests at Wilpattu National Park',    caption: 'Wilpattu NP',               cat: 'Safaris',  tall: false },
  { src: '/images/guest-cultural-site.jpeg',  alt: 'Guests at cultural site',             caption: 'Cultural Triangle',          cat: 'Cultural', tall: false },
  { src: '/images/guest-jeep-ready.jpeg',     alt: 'Safari jeep and guests',              caption: 'Jeep Safari Ready',          cat: 'Safaris',  tall: false },
  { src: '/images/guest-safari-group.jpeg',   alt: 'Happy safari group',                  caption: 'Happy Guests, Wilpattu',     cat: 'Safaris',  tall: false },
  { src: '/images/guest-wilpattu-jeep2.jpeg', alt: 'Jeep safari selfie',                  caption: 'Pre-safari Excitement!',     cat: 'Safaris',  tall: true  },
  { src: '/images/guest-anuradhapura.jpeg',   alt: 'Guests at Anuradhapura',              caption: 'Anuradhapura Ancient City',  cat: 'Cultural', tall: false },
  { src: '/images/guest-group-tour.jpeg',     alt: 'Group tour with guide',               caption: 'Group Safari Experience',    cat: 'Safaris',  tall: false },
];

const scenicPhotos = [
  { src: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=80', alt: 'Leopard in Wilpattu',          caption: 'Leopard sighting, Wilpattu NP',     cat: 'Wildlife', tall: true  },
  { src: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80', alt: 'Wild elephant',             caption: 'Wild Elephant Encounter',           cat: 'Wildlife', tall: false },
  { src: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80', alt: 'Sigiriya Rock',               caption: 'Sigiriya Rock Fortress',            cat: 'Cultural', tall: false },
  { src: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600&q=80', alt: 'Tea estate',               caption: 'Nuwara Eliya Tea Country',          cat: 'Cultural', tall: false },
  { src: 'https://images.unsplash.com/photo-1574068468667-ac0b56f9b6ce?w=600&q=80', alt: 'Minneriya gathering',      caption: 'The Gathering, Minneriya',          cat: 'Wildlife', tall: false },
  { src: 'https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=600&q=80', alt: 'Trincomalee beach',           caption: 'Nilaveli Beach, Trincomalee',       cat: 'Beaches',  tall: true  },
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80', alt: 'Sri Lanka hills',           caption: 'Hill Country, Ella',               cat: 'Cultural', tall: false },
];

const allPhotos = [...guestPhotos, ...scenicPhotos];

export default function GalleryPage() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? allPhotos : allPhotos.filter((p) => p.cat === active);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[45vh] flex items-end overflow-hidden">
        <Image src="/images/Yala-National-Park.jpg" alt="Yala National Park — Shanulanka Tours Gallery" fill className="object-cover object-center hero-kenburns" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a] via-[#050f1a]/50 to-transparent" />
        <div className="texture-overlay absolute inset-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-[#f5b520]/30 text-[#f5b520] text-xs font-body tracking-widest uppercase mb-5">
            📷 Real Guest Photos
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-3 leading-tight">
            Photo <span className="gradient-text italic">Gallery</span>
          </h1>
          <p className="text-white/65 font-body text-lg">Real guests, real adventures — memories made with Shanulanka Tours.</p>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-gradient-to-r from-[#f5b520] via-[#e8870c] to-[#f5b520] py-3">
        <p className="text-center text-[#050f1a] font-body font-bold text-sm">
          ✦ All photos featuring our guide are real guests from actual Shanulanka Tours trips ✦
        </p>
      </section>

      {/* Filter tabs */}
      <section className="bg-[#050f1a] pt-10 pb-2 sticky top-0 z-30 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-3 flex-wrap justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full font-body text-sm font-bold transition-all duration-300 ${
                active === cat
                  ? 'bg-gradient-to-r from-[#f5b520] to-[#e8870c] text-[#050f1a] shadow-lg shadow-amber-500/30'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:border-[#f5b520]/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-white/25 text-xs font-body">{filtered.length} photos</span>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-[#050f1a] py-10 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {filtered.map((photo, i) => (
              <div
                key={photo.src + i}
                className={`relative rounded-2xl overflow-hidden group break-inside-avoid ${photo.tall ? 'h-72 md:h-80' : 'h-48 md:h-56'}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-white font-body text-xs font-bold">{photo.caption}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#f5b520]/20 border border-[#f5b520]/30 text-[#f5b520] text-[9px] font-body font-bold uppercase tracking-wider">
                    {photo.cat}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-white/30 font-body">
              No photos in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#f5b520] via-[#e8870c] to-[#f5b520] relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle, #050f1a 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#050f1a] mb-4">
            Ready to Create Your Own Memories?
          </h2>
          <p className="text-[#050f1a]/70 font-body mb-8 leading-relaxed">
            Join hundreds of happy travellers who have experienced Sri Lanka with Shanulanka Tours.
          </p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 px-10 py-4 bg-[#050f1a] text-white font-body font-bold rounded-full hover:bg-[#082d1c] transition-all shadow-xl shadow-black/30">
            Book Your Tour Now →
          </Link>
        </div>
      </section>
    </>
  );
}
