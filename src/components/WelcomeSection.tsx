import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WelcomeSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Subtle decorative background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#f4eddf]/60 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#00a86b]/4 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — text content */}
          <div>
            {/* Label */}
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-gradient-to-r from-[#f5b520] to-[#00a86b]" />
              <span className="text-[#00a86b] font-body text-xs font-bold uppercase tracking-[0.18em]">
                Welcome to Shanu Lanka Tours
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#050f1a] leading-tight mb-6">
              Shanu Lanka Tours (Pvt) Ltd {" "}
              
            </h2>

            {/* Body paragraphs */}
            <div className="space-y-4 text-gray-500 font-body text-[0.96rem] leading-[1.85]">
              <p>
                Your trusted partner for unforgettable journeys across the beautiful island of Sri Lanka. We are dedicated to providing unique travel experiences that blend <span className="text-[#050f1a] font-semibold">adventure, comfort, and cultural discovery</span> — whether you&apos;re looking for a relaxing beach holiday, an exciting wildlife safari, or a historical city tour.
              </p>
              <p>
                Our experienced guides ensure you explore the hidden gems of Sri Lanka, from ancient cities and sacred temples to breathtaking national parks and scenic landscapes. We focus on <span className="text-[#050f1a] font-semibold">safety, comfort, and customer satisfaction</span>, making every journey smooth and enjoyable.
              </p>
              <p>
                We offer a range of tour packages including Wilpattu safaris, cultural tours, city excursions, and customized travel plans for <span className="text-[#050f1a] font-semibold">couples, families, and groups</span>. With affordable prices and reliable service, we aim to create lasting memories for every traveller.
              </p>
            </div>

            {/* Tagline */}
            <p className="mt-5 text-[#e8870c] font-accent italic text-lg">
              &ldquo;Choose Shanu Lanka Tours and discover the true beauty, warmth, and hospitality of Sri Lanka. Your adventure begins here!&rdquo;
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mt-8">
              <Link href="/about"
                className="btn-gold inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-body font-bold text-sm">
                Learn More About Us <ArrowRight size={15} />
              </Link>
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-[#050f1a]/15 text-[#050f1a] font-body font-bold text-sm hover:border-[#f5b520] hover:text-[#e8870c] transition-all duration-300">
                Plan My Trip
              </Link>
            </div>
          </div>

          {/* Right — stat highlights + trust badges */}
          <div className="flex flex-col gap-5">

            {/* Big highlight cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "🐆", value: "Wilpattu", sub: "Leopard Safari Specialists", color: "from-[#f5b520]/12 to-[#e8870c]/8", border: "border-[#f5b520]/20" },
                { icon: "🗺️", value: "50+ Tours", sub: "Packages for every traveller", color: "from-[#00a86b]/10 to-[#0ab5a0]/6", border: "border-[#00a86b]/20" },
                { icon: "👨‍👩‍👧‍👦", value: "Families", sub: "Couples & group travel experts", color: "from-[#0ab5a0]/10 to-[#00a86b]/6", border: "border-[#0ab5a0]/20" },
                { icon: "🛡️", value: "Licensed", sub: "SLTDA registered & insured", color: "from-[#d4521a]/10 to-[#e8870c]/6", border: "border-[#d4521a]/20" },
              ].map((item) => (
                <div key={item.value}
                  className={`p-5 rounded-2xl bg-gradient-to-br ${item.color} border ${item.border} hover:-translate-y-1 transition-transform duration-300`}>
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="font-display font-bold text-[#050f1a] text-base leading-tight">{item.value}</div>
                  <div className="text-gray-400 font-body text-xs mt-1 leading-snug">{item.sub}</div>
                </div>
              ))}
            </div>

            {/* Trust strip */}
            <div className="bg-[#050f1a] rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#f5b520] via-[#00a86b] to-[#f5b520]" />
              <p className="text-[#f5b520] font-accent italic text-base mb-4">Why travellers choose us</p>
              <div className="space-y-3">
                {[
                  "Personalised itineraries tailored to your needs",
                  "Expert local guides with deep knowledge of Sri Lanka",
                  "Affordable prices with no hidden fees",
                  "Available 24/7 via WhatsApp for instant support",
                  "Trusted by 500+ happy guests from around the world",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#f5b520] to-[#e8870c] flex items-center justify-center shrink-0 mt-0.5">
                      <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2.5 2.5L8 2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-white/65 font-body text-sm leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
