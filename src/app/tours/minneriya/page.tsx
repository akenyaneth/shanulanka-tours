import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TourCard from "@/components/TourCard";
import { tours } from "@/data/tours";

export const metadata = {
  title: "Minneriya Elephant Safari Tours | Shanulanka Tours",
  description: "Witness The Gathering - hundreds of wild elephants at Minneriya National Park. Expert-guided safari tours from Negombo and Colombo.",
};

const minneriyaTours = tours.filter((t) => t.category === "minneriya");

const facts = [
  { icon: "🐘", title: "The Gathering", desc: "Between June and October, 200-300 wild elephants converge at Minneriya tank - one of Asia greatest wildlife spectacles." },
  { icon: "🏞️", title: "Ancient Reservoir", desc: "Built by King Mahasena in the 3rd century BC, the Minneriya tank provides water and food that draws hundreds of elephants." },
  { icon: "📍", title: "Cultural Triangle Heart", desc: "Located centrally in the Cultural Triangle, easily combined with Sigiriya, Polonnaruwa and Dambulla in one trip." },
  { icon: "🦜", title: "Rich Birdlife", desc: "Over 160 bird species recorded including painted storks, spot-billed pelicans, and many rare migratory birds." },
];

export default function MinneriyaToursPage() {
  return (
    <>
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=1920&q=90"
          alt="Minneriya elephant gathering"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f0d] via-[#0d1f0d]/50 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#c9902a]/50 rounded-full text-[#c9902a] text-xs font-body tracking-widest uppercase mb-4">
            🐘 Minneriya National Park
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            Minneriya<br /><span className="text-[#c9902a] italic">The Gathering</span>
          </h1>
          <p className="text-white/70 font-body text-lg max-w-2xl">
            Witness one of Asia most extraordinary wildlife events. Hundreds of wild elephants converge on the ancient Minneriya reservoir in the most spectacular elephant gathering on Earth.
          </p>
        </div>
      </section>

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

      <section className="py-8 bg-[#1a3d1a]">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-6 justify-center">
          {["Best Season: June to October", "200-300 Elephants Daily", "45 Min from Sigiriya", "Private Jeep Safari", "Expert Naturalist Guide"].map((item) => (
            <span key={item} className="text-white/80 font-body text-sm font-medium">✓ {item}</span>
          ))}
        </div>
      </section>

      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[#c9902a] font-accent italic text-lg mb-2">Choose Your Safari</p>
            <h2 className="font-display text-4xl font-bold text-[#0d1f0d] mb-4">Minneriya Safari Packages</h2>
            <p className="text-gray-500 font-body max-w-xl mx-auto">
              From single-day elephant safaris to multi-day cultural triangle packages. All led by expert guides who know exactly where the elephants gather.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {minneriyaTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} basePath="/tours/minneriya" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#c9902a]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl font-bold text-[#0d1f0d] mb-4">Plan a Custom Minneriya Tour</h2>
          <p className="text-[#0d1f0d]/80 font-body mb-8">
            Want to combine Minneriya with Wilpattu, Trincomalee or a full round tour? We build custom itineraries for every group and budget.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-[#0d1f0d] text-white font-body font-bold rounded-full hover:bg-[#1a3d1a] transition-all">
            Request Custom Tour <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
