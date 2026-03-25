import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TourCard from "@/components/TourCard";
import { tours } from "@/data/tours";

export const metadata = {
  title: "Anuradhapura Ancient City Tours | Shanu Lanka Tours",
  description: "Explore Anuradhapura, Sri Lanka first ancient capital and UNESCO World Heritage Site. Sacred Buddhist monuments, the oldest living tree, and breathtaking sunset stupas.",
};

const anuradhapuraTours = tours.filter((t) => t.category === "anuradhapura");

const facts = [
  { icon: "🪔", title: "UNESCO World Heritage", desc: "One of the oldest and best-preserved cities in Asia. Declared a UNESCO World Heritage Site in 1982 for its extraordinary collection of ancient Buddhist monuments." },
  { icon: "🌳", title: "Sri Maha Bodhi", desc: "The oldest living human-planted tree in recorded history - a sacred fig tree grown from a cutting of the tree under which the Buddha attained enlightenment." },
  { icon: "🏛️", title: "Giant Stupas", desc: "Ruwanwelisaya, Jetavanarama and Abhayagiri are among the tallest ancient monuments in the world, rivaling the Egyptian pyramids in scale." },
  { icon: "🌅", title: "Magical Sunsets", desc: "The glow of the ancient stupas reflected in the Basawakkulama tank at sunset is one of the most spiritual and photogenic scenes in all of Sri Lanka." },
];

export default function AnuradhapuraPage() {
  return (
    <>
      <section className="relative h-[65vh] flex items-end overflow-hidden">
        <Image src="/images/anuradhapura-sunset.jpeg" alt="Anuradhapura at sunset" fill className="object-cover hero-kenburns" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a] via-[#050f1a]/50 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-[#f5b520]/30 text-[#f5b520] text-xs font-body tracking-widest uppercase mb-5">
            🪔 UNESCO World Heritage Site
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Anuradhapura<br /><span className="gradient-text italic">Ancient Sacred City</span>
          </h1>
          <p className="text-white/70 font-body text-lg max-w-2xl">
            Walk through 2,500 years of Buddhist civilization. Sri Lanka first ancient capital rises from the jungle with colossal stupas, moonstone carvings, and the world oldest living tree.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#050f1a]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facts.map((f) => (
            <div key={f.title} className="glass border border-white/8 rounded-2xl p-6 hover:border-[#f5b520]/30 transition-all group">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-body font-bold text-white text-lg mb-2 group-hover:text-[#f5b520] transition-colors">{f.title}</h3>
              <p className="text-white/55 font-body text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-5 bg-gradient-to-r from-[#d4521a] via-[#e8870c] to-[#d4521a]">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-6 justify-center text-white font-body font-semibold text-sm">
          {["2,500+ Year History", "UNESCO Heritage Site", "Sri Maha Bodhi Sacred Tree", "Giant Ancient Stupas", "3.5 hrs from Colombo"].map((item) => (
            <span key={item} className="flex items-center gap-1.5"><span className="text-white/60">✦</span>{item}</span>
          ))}
        </div>
      </section>

      <section className="py-24 bg-[#f4eddf]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="section-stripe" />
            <p className="text-[#e8870c] font-accent italic text-lg mb-2">Heritage Tours</p>
            <h2 className="font-display text-4xl font-bold text-[#050f1a] mb-4">Anuradhapura Tour Packages</h2>
            <p className="text-gray-500 font-body max-w-xl mx-auto text-sm">
              From single-day city tours to multi-day cultural and safari combinations. Contact us for current pricing and availability.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {anuradhapuraTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} basePath="/tours/anuradhapura" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#050f1a]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-4xl font-bold text-white mb-5">
              Stay in <span className="gradient-text italic">Anuradhapura</span>
            </h2>
            <p className="text-white/60 font-body leading-relaxed mb-5">
              Shanu Lanka Tours is based at No 63 Jayasiripura, Anuradhapura — right in the heart of the ancient city. We offer the most knowledgeable local guided tours of Anuradhapura available, drawing on years of experience showing this extraordinary place to visitors from around the world.
            </p>
            <p className="text-white/60 font-body leading-relaxed mb-8">
              Our Anuradhapura tours can be combined with Wilpattu safari, Mihintale, Yapahuwa, or form part of a larger round island tour.
            </p>
            <Link href="/contact" className="btn-gold px-8 py-4 rounded-full inline-flex items-center gap-2">
              Enquire About Anuradhapura <ArrowRight size={16} />
            </Link>
          </div>
          <div className="relative rounded-3xl overflow-hidden h-72">
            <Image src="/images/anuradhapura-sunset.jpeg" alt="Anuradhapura stupa sunset" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a]/60 to-transparent" />
            <div className="absolute bottom-5 left-5">
              <span className="badge glass border border-[#f5b520]/30 text-[#f5b520] text-xs">📍 Our Home City</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
