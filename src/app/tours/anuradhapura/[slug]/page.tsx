import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Star, Check, Phone, Mail, MapPin } from "lucide-react";
import { tours } from "@/data/tours";

interface PageProps { params: { slug: string } }

export function generateStaticParams() {
  return tours.filter((t) => t.category === "anuradhapura").map((t) => ({ slug: t.slug }));
}
export function generateMetadata({ params }: PageProps) {
  const tour = tours.find((t) => t.slug === params.slug && t.category === "anuradhapura");
  if (!tour) return {};
  return { title: `${tour.title} | Shanu Lanka Tours`, description: tour.description };
}

export default function TourDetailPage({ params }: PageProps) {
  const tour = tours.find((t) => t.slug === params.slug && t.category === "anuradhapura");
  if (!tour) notFound();
  return (
    <>
      <section className="relative h-[55vh] flex items-end overflow-hidden">
        <Image src={tour.image} alt={tour.title} fill className="object-cover hero-kenburns" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a] via-[#050f1a]/40 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 w-full">
          {tour.badge && <span className="badge bg-gradient-to-r from-[#f5b520] to-[#e8870c] text-[#050f1a] mb-4 inline-block">{tour.badge}</span>}
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">{tour.title}</h1>
          <div className="flex items-center gap-5 text-white/65 font-body text-sm">
            <span className="flex items-center gap-1.5"><Clock size={14} className="text-[#f5b520]" />{tour.days} {tour.days === 1 ? "Day" : "Days"} / {tour.nights} {tour.nights === 1 ? "Night" : "Nights"}</span>
            <span className="flex items-center gap-1">{[1,2,3,4,5].map(s => (<Star key={s} size={11} className="text-yellow-400 fill-yellow-400" />))}<span className="ml-1">4.9 Rating</span></span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="font-display text-3xl font-bold text-[#050f1a] mb-5">Tour Overview</h2>
            <p className="text-gray-600 font-body leading-relaxed text-base mb-10">{tour.description}</p>

            <h3 className="font-body text-2xl font-bold text-[#050f1a] mb-5">Tour Highlights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-12">
              {tour.highlights.map((h) => (
                <div key={h} className="flex items-center gap-3 p-3 bg-[#f4eddf] rounded-xl">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#f5b520] to-[#e8870c] flex items-center justify-center shrink-0">
                    <Check size={12} className="text-white" />
                  </div>
                  <span className="text-gray-700 font-body text-sm">{h}</span>
                </div>
              ))}
            </div>

            <h3 className="font-body text-2xl font-bold text-[#050f1a] mb-6">Day-by-Day Itinerary</h3>
            <div className="space-y-4">
              {tour.itinerary.map((item, idx) => (
                <div key={item.day} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#050f1a] to-[#082d1c] flex items-center justify-center text-[#f5b520] font-body font-bold text-sm shrink-0">{item.day}</div>
                    {idx < tour.itinerary.length - 1 && <div className="w-0.5 flex-1 bg-gradient-to-b from-[#f5b520]/30 to-transparent mt-2" />}
                  </div>
                  <div className="pb-6">
                    <h4 className="font-body font-bold text-[#050f1a] text-lg mb-1">{item.title}</h4>
                    <p className="text-gray-500 font-body text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="sticky top-24 bg-[#050f1a] rounded-2xl p-6 text-white overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#f5b520] via-[#00a86b] to-[#f5b520]" />

              <div className="text-[#f5b520] font-body text-xs uppercase tracking-wider mb-1 font-semibold">Duration</div>
              <div className="font-display text-3xl font-bold text-white mb-1">{tour.days} {tour.days === 1 ? "Day" : "Days"}</div>
              <div className="text-white/40 text-xs font-body mb-6">{tour.nights} {tour.nights === 1 ? "night" : "nights"} included</div>

              <div className="space-y-3 mb-6 border-t border-white/8 pt-6 text-sm font-body">
                <div className="flex justify-between"><span className="text-white/50">Vehicle</span><span className="text-white font-semibold">Private AC</span></div>
                <div className="flex justify-between"><span className="text-white/50">Guide</span><span className="text-white font-semibold">English Speaking</span></div>
                <div className="flex justify-between"><span className="text-white/50">Park / Entry Fees</span><span className="text-white font-semibold">Included</span></div>
                <div className="flex justify-between"><span className="text-white/50">Hotel Pickup</span><span className="text-white font-semibold">Available</span></div>
              </div>

              <div className="mb-5">
                <div className="text-[#f5b520] font-body text-xs font-semibold uppercase tracking-wider mb-1">Starting from</div>
                <div className="font-display text-4xl font-bold text-white leading-none">{tour.price}</div>
                <div className="text-white/40 text-xs font-body mt-1">{tour.priceNote}</div>
              </div>
              <Link href="/contact"
                className="block text-center py-3.5 bg-gradient-to-r from-[#f5b520] to-[#e8870c] text-[#050f1a] font-body font-bold rounded-full hover:opacity-90 transition-all mb-3">
                Book This Tour
              </Link>
              <a href="https://wa.me/94768026891?text=Hello!%20I%20am%20interested%20in%20booking%20the%20anuradhapura%20tour."
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 bg-[#25d366] text-white font-body font-bold rounded-full hover:bg-[#1da855] transition-all mb-3 text-sm">
                <svg width="16" height="16" fill="white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp +94 76 802 6891
              </a>
              <Link href="/contact"
                className="flex items-center justify-center gap-2 py-3 border border-white/15 text-white/70 font-body font-bold rounded-full hover:border-[#f5b520] hover:text-[#f5b520] transition-all text-sm">
                Send Enquiry Form
              </Link>

              <div className="mt-5 pt-5 border-t border-white/8 space-y-2">
                <a href="tel:+94768026891" className="flex items-center gap-2 text-white/55 hover:text-[#f5b520] text-xs font-body transition-colors"><Phone size={12} className="text-[#f5b520]" />+94 76 802 6891</a>
                <a href="mailto:psirisena1@gmail.com" className="flex items-center gap-2 text-white/55 hover:text-[#f5b520] text-xs font-body transition-colors"><Mail size={12} className="text-[#f5b520]" />psirisena1@gmail.com</a>
                <div className="flex items-start gap-2 text-white/55 text-xs font-body"><MapPin size={12} className="text-[#f5b520] mt-0.5 shrink-0" />No 63 Jayasiripura, Anuradhapura</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 bg-[#f4eddf]">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/tours/anuradhapura" className="inline-flex items-center gap-2 text-[#050f1a] font-body font-semibold hover:text-[#e8870c] transition-colors text-sm">
            ← Back to Anuradhapura Tours
          </Link>
        </div>
      </section>
    </>
  );
}
