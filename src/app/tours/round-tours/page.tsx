import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import TourCard from '@/components/TourCard';
import { tours } from '@/data/tours';

export const metadata = {
  title: 'Sri Lanka Round Tours | Shanulanka Tours',
  description: 'Explore all of Sri Lanka on our expertly crafted round tours. From 4-day highlights to 10-day grand adventures including Wilpattu safari.',
};

const roundTours = tours.filter((t) => t.category === 'round-tour');

export default function RoundToursPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1920&q=90"
          alt="Sri Lanka round tour"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f0d] via-[#0d1f0d]/40 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#c9902a]/50 rounded-full text-[#c9902a] text-xs font-body tracking-widest uppercase mb-4">
            🗺️ Round Tours
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            Sri Lanka<br />
            <span className="text-[#c9902a] italic">Round Tours</span>
          </h1>
          <p className="text-white/70 font-body text-lg max-w-2xl">
            See the very best of Sri Lanka. Every round tour includes Wilpattu or Yala safari, the cultural triangle, hill country and the beautiful southern coast.
          </p>
        </div>
      </section>

      {/* What's included strip */}
      <section className="bg-[#1a3d1a] py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-6 justify-center">
          {['🐆 Safari Included', '🏛️ Cultural Sites', '🍵 Tea Country', '🏖️ Beach Time', '🚗 Private Vehicle', '🏨 Hotels Included'].map((item) => (
            <span key={item} className="text-white/80 font-body text-sm font-medium">{item}</span>
          ))}
        </div>
      </section>

      {/* Tours */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[#c9902a] font-accent italic text-lg mb-2">Explore Sri Lanka</p>
            <h2 className="font-display text-4xl font-bold text-[#0d1f0d] mb-4">
              All Round Tour Packages
            </h2>
            <p className="text-gray-500 font-body max-w-xl mx-auto">
              From 4-day highlights to the ultimate 10-day grand tour. All packages include a private chauffeur-guide, accommodation, and entrance fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
            {roundTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} basePath="/tours/round-tours" />
            ))}
          </div>
        </div>
      </section>

      {/* Tailor made */}
      <section className="py-16 bg-[#0d1f0d]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Want a <span className="text-[#c9902a] italic">Tailor-Made</span> Tour?
          </h2>
          <p className="text-white/60 font-body mb-8">
            Tell us your dates, interests and budget. We&apos;ll design a custom Sri Lanka itinerary just for you — any number of days, any combination of activities.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9902a] text-[#0d1f0d] font-body font-bold rounded-full hover:bg-[#e4b55a] transition-all"
          >
            Plan My Custom Tour <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
