import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TourCard from "@/components/TourCard";
import { tours } from "@/data/tours";

export const metadata = {
  title: "Trincomalee Tours | Shanulanka Tours",
  description: "Explore Trincomalee - crystal clear beaches, whale watching, Pigeon Island snorkelling, and the ancient Koneswaram Temple. Tours by Shanulanka.",
};

const trincoTours = tours.filter((t) => t.category === "trincomalee");

const facts = [
  { icon: "🐋", title: "Whale Watching", desc: "Blue whales and sperm whales pass close to Trincomalee May through October. One of the best whale watching spots in the world." },
  { icon: "🐠", title: "Pigeon Island", desc: "Crystal-clear coral reefs just offshore - world-class snorkelling and diving in warm Indian Ocean waters." },
  { icon: "🏖️", title: "Nilaveli Beach", desc: "One of Sri Lanka finest beaches - powder white sand, turquoise water, and far fewer tourists than the south coast." },
  { icon: "🛕", title: "Koneswaram Temple", desc: "Ancient Hindu temple on Swami Rock cliff - stunning views over the bay and a fascinating blend of history and faith." },
];

export default function TrincomaleeToursPage() {
  return (
    <>
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <Image
          src="/images/beach-trincomalee.jpg"
          alt="Trincomalee beach"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f0d] via-[#0d1f0d]/50 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#c9902a]/50 rounded-full text-[#c9902a] text-xs font-body tracking-widest uppercase mb-4">
            🌊 East Coast Paradise
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            Trincomalee<br /><span className="text-[#c9902a] italic">East Coast Paradise</span>
          </h1>
          <p className="text-white/70 font-body text-lg max-w-2xl">
            Crystal waters, whale watching, ancient temples and Sri Lanka most pristine beaches. Trincomalee is the east coast gem that rewards those who make the journey.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#0d1f0d]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facts.map((f) => (
            <div key={f.title} className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-display text-white text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-white/60 font-body text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-8 bg-[#1a4a6a]">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-6 justify-center">
          {["Whale Season: May to October", "Year-Round Beach Season", "4 Hours from Colombo", "Pigeon Island Snorkeling", "Ancient Koneswaram Temple"].map((item) => (
            <span key={item} className="text-white/80 font-body text-sm font-medium">✓ {item}</span>
          ))}
        </div>
      </section>

      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[#c9902a] font-accent italic text-lg mb-2">East Coast Escapes</p>
            <h2 className="font-display text-4xl font-bold text-[#0d1f0d] mb-4">Trincomalee Tour Packages</h2>
            <p className="text-gray-500 font-body max-w-xl mx-auto">
              From beach day trips to multi-day ocean adventures with whale watching and coral reef snorkelling.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trincoTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} basePath="/tours/trincomalee" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0d1f0d]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Combine Trincomalee with <span className="text-[#c9902a] italic">Wilpattu or Habarana</span>
          </h2>
          <p className="text-white/60 font-body mb-8">
            Ask us about combining your Trincomalee beach trip with a Wilpattu leopard safari or Habarana cultural tour for the ultimate Sri Lanka adventure.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9902a] text-[#0d1f0d] font-body font-bold rounded-full hover:bg-[#e4b55a] transition-all">
            Plan My Trip <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
