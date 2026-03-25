import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TourCard from "@/components/TourCard";
import { tours } from "@/data/tours";

export const metadata = {
  title: "Day Tours Sri Lanka | Galle, Kandy, Sigiriya, Yala | Shanu Lanka Tours",
  description: "Full-day tours from Colombo to Galle Fort, Kandy Temple, Sigiriya Rock, and Yala safari. Expert guided day excursions across Sri Lanka.",
};

const dayTours = tours.filter((t) => t.category === "day-tour");

const tourCards = [
  { title: "Day Tour to Galle",    image: "/images/galle-fort.jpeg",     desc: "UNESCO Dutch Fort, lighthouse ramparts, Jungle Beach and colonial streets.", href: "/tours/day-tours/day-tour-galle",    color: "from-amber-900" },
  { title: "Day Tour to Kandy",    image: "/images/kandy-temple.jpeg",   desc: "Temple of the Tooth Relic, Peradeniya Gardens and Kandyan cultural show.",   href: "/tours/day-tours/day-tour-kandy",    color: "from-purple-900" },
  { title: "Day Tour to Sigiriya", image: "/images/sigiriya-sunrise.jpeg",desc: "Ancient Lion Rock fortress, 5th century frescoes and panoramic jungle views.", href: "/tours/day-tours/day-tour-sigiriya", color: "from-rose-900" },
  { title: "Day Tour to Yala",     image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80", desc: "Sri Lanka most famous wildlife reserve - leopards, elephants and exotic birds.", href: "/tours/day-tours/day-tour-yala", color: "from-green-900" },
];

export default function DayToursPage() {
  return (
    <>
      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <Image src="/images/ella.jpg" alt="Sri Lanka day tours" fill className="object-cover hero-kenburns" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a] via-[#050f1a]/45 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-[#f5b520]/30 text-[#f5b520] text-xs font-body tracking-widest uppercase mb-5">
            ☀️ Day Tours from Colombo
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Sri Lanka<br /><span className="gradient-text italic">Day Excursions</span>
          </h1>
          <p className="text-white/70 font-body text-lg max-w-2xl">
            Four iconic day tours covering the very best of Sri Lanka. Galle Fort, Kandy Temple, Sigiriya Rock and Yala safari — each an unforgettable experience with expert guide.
          </p>
        </div>
      </section>

      {/* Visual showcase */}
      <section className="py-16 bg-[#050f1a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {tourCards.map((card) => (
              <Link key={card.title} href={card.href} className="group relative rounded-2xl overflow-hidden h-72 block">
                <Image src={card.image} alt={card.title} fill className="object-cover group-hover:scale-108 transition-transform duration-700" />
                <div className={`absolute inset-0 bg-gradient-to-t ${card.color}/60 to-transparent`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-display text-white font-bold text-lg mb-1">{card.title}</h3>
                  <p className="text-white/65 text-xs font-body leading-relaxed mb-3">{card.desc}</p>
                  <span className="inline-flex items-center gap-1 text-[#f5b520] text-xs font-body font-semibold group-hover:gap-2 transition-all">
                    View Tour <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-gradient-to-r from-[#082d1c] to-[#0c3a25]">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-5 justify-center text-white/75 font-body text-sm">
          {["Hotel Pickup Included", "Private AC Vehicle", "English Speaking Guide", "All Entry Fees Included", "Flexible Departure Times"].map((item) => (
            <span key={item} className="flex items-center gap-1.5"><span className="text-[#f5b520]">✓</span>{item}</span>
          ))}
        </div>
      </section>

      <section className="py-24 bg-[#f4eddf]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="section-stripe" />
            <p className="text-[#e8870c] font-accent italic text-lg mb-2">Full Day Excursions</p>
            <h2 className="font-display text-4xl font-bold text-[#050f1a] mb-4">Choose Your Day Tour</h2>
            <p className="text-gray-500 font-body max-w-xl mx-auto text-sm">
              Contact us on WhatsApp or visit shanulankatours.com for current pricing and availability.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {dayTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} basePath="/tours/day-tours" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#050f1a]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Want a <span className="gradient-text italic">Custom Day Trip?</span>
          </h2>
          <p className="text-white/55 font-body mb-8">
            We also offer custom day tours to Ella, Nuwara Eliya, Mirissa, Negombo, Polonnaruwa and more. Tell us where you want to go!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-gold px-8 py-4 rounded-full inline-flex items-center gap-2">
              Request Custom Day Tour <ArrowRight size={16} />
            </Link>
            <a href="https://wa.me/94768026891" target="_blank" rel="noopener noreferrer"
              className="btn-outline px-8 py-4 rounded-full inline-flex items-center gap-2">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
