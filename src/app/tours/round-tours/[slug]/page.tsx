import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, Star, Check, Phone } from 'lucide-react';
import { tours } from '@/data/tours';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return tours
    .filter((t) => t.category === 'round-tour')
    .map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: PageProps) {
  const tour = tours.find((t) => t.slug === params.slug && t.category === 'round-tour');
  if (!tour) return {};
  return {
    title: `${tour.title} | Shanulanka Tours`,
    description: tour.description,
  };
}

export default function RoundTourDetailPage({ params }: PageProps) {
  const tour = tours.find((t) => t.slug === params.slug && t.category === 'round-tour');
  if (!tour) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <Image src={tour.image} alt={tour.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f0d] via-[#0d1f0d]/40 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 w-full">
          {tour.badge && (
            <span className="inline-block badge-pill bg-[#c9902a] text-[#0d1f0d] mb-4">
              {tour.badge}
            </span>
          )}
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
            {tour.title}
          </h1>
          <div className="flex items-center gap-4 text-white/70 font-body text-sm">
            <span className="flex items-center gap-1">
              <Clock size={14} className="text-[#c9902a]" />
              {tour.days} Days / {tour.nights} Nights
            </span>
            <span className="flex items-center gap-1">
              <Star size={14} className="text-[#c9902a] fill-[#c9902a]" />
              4.9 Rating
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-3xl font-bold text-[#0d1f0d] mb-5">Tour Overview</h2>
            <p className="text-gray-600 font-body leading-relaxed text-base mb-10">{tour.description}</p>

            {/* Highlights */}
            <h3 className="font-display text-2xl font-bold text-[#0d1f0d] mb-5">What&apos;s Included</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-12">
              {tour.highlights.map((h) => (
                <div key={h} className="flex items-center gap-3 p-3 bg-[#f5f0e8] rounded-lg">
                  <div className="w-6 h-6 rounded-full bg-[#0d1f0d] flex items-center justify-center shrink-0">
                    <Check size={12} className="text-[#c9902a]" />
                  </div>
                  <span className="text-gray-700 font-body text-sm">{h}</span>
                </div>
              ))}
            </div>

            {/* Itinerary */}
            <h3 className="font-display text-2xl font-bold text-[#0d1f0d] mb-6">Day-by-Day Itinerary</h3>
            <div className="space-y-4">
              {tour.itinerary.map((item, idx) => (
                <div key={item.day} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-[#0d1f0d] flex items-center justify-center text-[#c9902a] font-display font-bold text-sm shrink-0">
                      {item.day}
                    </div>
                    {idx < tour.itinerary.length - 1 && (
                      <div className="w-0.5 flex-1 bg-gray-200 mt-2" />
                    )}
                  </div>
                  <div className="pb-6">
                    <h4 className="font-display font-bold text-[#0d1f0d] text-lg mb-1">{item.title}</h4>
                    <p className="text-gray-500 font-body text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="sticky top-24 bg-[#0d1f0d] rounded-2xl p-6 text-white">
              <div className="mb-5">
                <div className="text-[#f5b520] font-body text-xs font-semibold uppercase tracking-wider mb-1">Starting from</div>
                <div className="font-display text-4xl font-bold text-white leading-none">{tour.price}</div>
                <div className="text-white/40 text-xs font-body mt-1">{tour.priceNote}</div>
              </div>
              <Link href="/contact"
                className="block text-center py-3.5 bg-gradient-to-r from-[#f5b520] to-[#e8870c] text-[#050f1a] font-body font-bold rounded-full hover:opacity-90 transition-all mb-3">
                Book This Tour
              </Link>

              <div className="space-y-3 mb-6 border-t border-white/10 pt-6">
                <div className="flex justify-between text-sm font-body">
                  <span className="text-white/60">Duration</span>
                  <span className="text-white font-bold">{tour.days} Days / {tour.nights} Nights</span>
                </div>
                <div className="flex justify-between text-sm font-body">
                  <span className="text-white/60">Vehicle</span>
                  <span className="text-white font-bold">Private AC Car</span>
                </div>
                <div className="flex justify-between text-sm font-body">
                  <span className="text-white/60">Guide</span>
                  <span className="text-white font-bold">English Speaking</span>
                </div>
                <div className="flex justify-between text-sm font-body">
                  <span className="text-white/60">Accommodation</span>
                  <span className="text-white font-bold">Included</span>
                </div>
                <div className="flex justify-between text-sm font-body">
                  <span className="text-white/60">Entrance Fees</span>
                  <span className="text-white font-bold">Included</span>
                </div>
              </div>

              <Link
                href="/contact"
                className="block text-center py-4 bg-[#c9902a] text-[#0d1f0d] font-body font-bold rounded-full hover:bg-[#e4b55a] transition-all mb-3"
              >
                Book This Tour
              </Link>
              <a
                href="https://wa.me/94768026891"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 border border-white/20 text-white font-body font-bold rounded-full hover:border-[#c9902a] hover:text-[#c9902a] transition-all text-sm"
              >
                💬 WhatsApp Inquiry
              </a>

              <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3">
                <Phone size={16} className="text-[#c9902a]" />
                <div>
                  <div className="text-white/50 text-xs font-body">Call us directly</div>
                  <a href="tel:+94768026891" className="text-white font-body font-bold text-sm hover:text-[#c9902a]">
                    +94 76 802 6891
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back */}
      <section className="py-10 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            href="/tours/round-tours"
            className="inline-flex items-center gap-2 text-[#0d1f0d] font-body font-bold hover:text-[#c9902a] transition-colors"
          >
            ← Back to Round Tours
          </Link>
        </div>
      </section>
    </>
  );
}
