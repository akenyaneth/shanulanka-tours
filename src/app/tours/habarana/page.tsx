import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TourCard from "@/components/TourCard";
import { tours } from "@/data/tours";

export const metadata = {
  title: "Habarana Village and Safari Tours | Shanu Lanka Tours",
  description: "Habarana village experiences, elephant safaris at Kaudulla, Sigiriya rock fortress, and the full cultural triangle. Tours from Colombo by Shanu Lanka Tours.",
};

const habaranaTours = tours.filter((t) => t.category === "habarana");

const facts = [
  { icon: "🚲", title: "Village Cycling", desc: "Cycle through traditional Sri Lankan villages, paddy fields, temples and jungle paths. The most authentic rural experience you can have." },
  { icon: "🐘", title: "Kaudulla Elephants", desc: "Kaudulla National Park is just 15 minutes from Habarana and hosts 200+ wild elephants especially from May to December." },
  { icon: "🏛️", title: "Cultural Triangle Hub", desc: "Perfectly positioned between Sigiriya, Dambulla, Polonnaruwa and Minneriya — the ideal base for the cultural triangle." },
  { icon: "🍛", title: "Cooking Classes", desc: "Learn to cook authentic Sri Lankan rice and curry with local village families. An unforgettable hands-on cultural experience." },
];

export default function HabaranaPage() {
  return (
    <>
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <Image
          src="/images/habarana-srilanka.jpg"
          alt="Habarana Sri Lanka"
          fill
          className="object-cover hero-kenburns"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0f3d2e]/60 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#f0a832]/50 rounded-full text-[#f0a832] text-xs font-body tracking-widest uppercase mb-4">
            🏛️ Cultural Triangle
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            Habarana<br />
            <span className="gradient-text italic">Village and Safari</span>
          </h1>
          <p className="text-white/75 font-body text-lg max-w-2xl">
            The gateway to Sri Lanka cultural triangle. Authentic village life, elephant safaris, ancient rock fortresses and UNESCO cities all within easy reach.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facts.map((f) => (
            <div key={f.title} className="glass-card rounded-2xl p-6 hover:border-[#f0a832]/30 transition-all group">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-display text-white text-lg font-bold mb-2 group-hover:text-[#f0a832] transition-colors">{f.title}</h3>
              <p className="text-white/60 font-body text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#d4820a] to-[#e8651a] py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-6 justify-center text-white font-body font-bold text-sm">
          <span>Sigiriya: 20 min</span>
          <span className="hidden md:inline opacity-40">|</span>
          <span>Dambulla: 25 min</span>
          <span className="hidden md:inline opacity-40">|</span>
          <span>Polonnaruwa: 40 min</span>
          <span className="hidden md:inline opacity-40">|</span>
          <span>Minneriya: 20 min</span>
          <span className="hidden md:inline opacity-40">|</span>
          <span>Colombo: 3.5 hrs</span>
        </div>
      </section>

      <section className="py-20 bg-[#fdf6ec]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="section-stripe" />
            <p className="text-[#d4820a] font-accent italic text-lg mb-2">Cultural Packages</p>
            <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-4">Habarana Tour Packages</h2>
            <p className="text-gray-500 font-body max-w-xl mx-auto">
              Village cycling, cooking classes, elephant safaris, and cultural UNESCO sites. Experience the real Sri Lanka.
            </p>
          </div>
          {habaranaTours.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {habaranaTours.map((tour) => (
                <TourCard key={tour.id} tour={tour} basePath="/tours/habarana" />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 font-body">Tours coming soon. Please contact us for availability.</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="section-stripe" />
            <p className="text-[#d4820a] font-accent italic text-lg mb-2">Real Guests, Real Smiles</p>
            <h2 className="font-display text-3xl font-bold text-[#0a1628]">Memories from the Field</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="photo-review-card relative h-52">
              <Image src="/images/gallery/review-01.jpeg" alt="Guests at Wilpattu safari" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white text-xs font-body font-bold">Wilpattu Safari</div>
            </div>
            <div className="photo-review-card relative h-52">
              <Image src="/images/gallery/review-02.jpeg" alt="Guests at cultural site" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white text-xs font-body font-bold">Cultural Tour</div>
            </div>
            <div className="photo-review-card relative h-52">
              <Image src="/images/gallery/review-03.jpeg" alt="Safari jeep guests" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white text-xs font-body font-bold">Safari Jeep</div>
            </div>
            <div className="photo-review-card relative h-52">
              <Image src="/images/gallery/review-04.jpeg" alt="Group tour" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white text-xs font-body font-bold">Group Tour</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0a1628]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Discover the <span className="gradient-text italic">Real Sri Lanka</span>
          </h2>
          <p className="text-white/60 font-body mb-8">
            Habarana village tours offer the most authentic cultural experience in Sri Lanka. Book with Shanu Lanka Tours for a genuinely unforgettable visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-gradient inline-flex items-center gap-2 px-8 py-4 rounded-full">
              Book Habarana Tour <ArrowRight size={16} />
            </Link>
            <a href="https://wa.me/94768026891" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-body font-bold rounded-full hover:border-[#f0a832] hover:text-[#f0a832] transition-all">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
