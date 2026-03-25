import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import TourCard from '@/components/TourCard';
import { tours } from '@/data/tours';

export const metadata = {
  title: 'Wilpattu Safari Tours | Shanulanka Tours',
  description: "Expert-guided Wilpattu National Park safari packages. Spot leopards, elephants, sloth bears and more in Sri Lanka's largest national park.",
};

const wilpattuTours = tours.filter((t) => t.category === 'wilpattu');

const facts = [
  { icon: '🐆', title: 'Highest Leopard Density', desc: 'Wilpattu has the highest leopard density in South Asia — your best chance to spot the elusive big cat.' },
  { icon: '🏞️', title: 'Unique Villus Ecosystem', desc: "Natural lake-like basins (villus) filled with rainwater create Wilpattu's distinctive landscape found nowhere else." },
  { icon: '🦁', title: 'Big 5 Wildlife', desc: 'Leopard, elephant, sloth bear, crocodile, and buffalo — all resident in Wilpattu.' },
  { icon: '🌿', title: 'Pristine Wilderness', desc: "Sri Lanka's oldest national park (1938). Minimal tourism infrastructure keeps it raw and authentic." },
];

export default function WilpattuToursPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1549366021-9f761d450615?w=1920&q=90"
          alt="Wilpattu National Park"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f0d] via-[#0d1f0d]/50 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#c9902a]/50 rounded-full text-[#c9902a] text-xs font-body tracking-widest uppercase mb-4">
            🐆 Wilpattu Safari
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            Wilpattu National Park<br />
            <span className="text-[#c9902a] italic">Safari Tours</span>
          </h1>
          <p className="text-white/70 font-body text-lg max-w-2xl">
            Sri Lanka&apos;s largest national park. Legendary leopard territory. Shanulanka Tours — your expert guide to the wild heart of Wilpattu.
          </p>
        </div>
      </section>

      {/* About Wilpattu */}
      <section className="py-16 bg-[#0d1f0d]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facts.map((f) => (
              <div key={f.title} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-display text-white text-lg font-bold mb-2">{f.title}</h3>
                <p className="text-white/60 font-body text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tours */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[#c9902a] font-accent italic text-lg mb-2">Choose Your Safari</p>
            <h2 className="font-display text-4xl font-bold text-[#0d1f0d] mb-4">
              Wilpattu Safari Packages
            </h2>
            <p className="text-gray-500 font-body max-w-xl mx-auto">
              From exciting day safaris to multi-day wilderness immersions — all led by expert naturalist guides with deep knowledge of Wilpattu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wilpattuTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} basePath="/tours/wilpattu" />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#c9902a]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl font-bold text-[#0d1f0d] mb-4">
            Can&apos;t Find What You&apos;re Looking For?
          </h2>
          <p className="text-[#0d1f0d]/80 font-body mb-8">
            We also offer fully custom Wilpattu safari packages. Tell us your dates, group size and budget and we&apos;ll build your perfect itinerary.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#0d1f0d] text-white font-body font-bold rounded-full hover:bg-[#1a3d1a] transition-all"
          >
            Request Custom Safari <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
