import Link from "next/link";
import Image from "next/image";
import { Clock, Star, ArrowRight, Users } from "lucide-react";
import type { Tour } from "@/data/tours";

interface Props { tour: Tour; basePath: string; }

export default function TourCard({ tour, basePath }: Props) {
  return (
    <div className="tour-card group flex flex-col rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-[0_2px_20px_rgba(5,15,26,0.07)]">
      {/* Image */}
      <div className="relative h-56 overflow-hidden shrink-0">
        <Image
          src={tour.image}
          alt={tour.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a]/80 via-[#050f1a]/10 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#f5b520]/0 to-[#050f1a]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badge */}
        {tour.badge && (
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#f5b520] to-[#e8870c] text-[#050f1a] text-[9px] font-body font-extrabold tracking-[0.1em] uppercase shadow-lg shadow-amber-500/30">
              ✦ {tour.badge}
            </span>
          </div>
        )}

        {/* Bottom info bar */}
        <div className="absolute bottom-0 left-0 right-0 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/10">
            <Clock size={10} className="text-[#f5b520]" />
            <span className="text-white text-[10px] font-body font-semibold">
              {tour.days} {tour.days === 1 ? "Day" : "Days"}
              {tour.nights > 0 ? ` · ${tour.nights}N` : ""}
            </span>
          </div>
          <div className="flex items-center gap-0.5 px-2 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/10">
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={8} className="text-yellow-400 fill-yellow-400" />
            ))}
            <span className="text-white/80 text-[9px] font-body ml-1">4.9</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Title */}
        <h3 className="font-display font-bold text-[#050f1a] text-[1rem] leading-snug mb-2 group-hover:text-[#e8870c] transition-colors duration-300">
          {tour.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-[0.76rem] font-body leading-relaxed mb-4 line-clamp-2 flex-1">
          {tour.description}
        </p>

        {/* Highlights */}
        <ul className="space-y-1.5 mb-5">
          {tour.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex items-start gap-2 text-[11px] text-gray-500 font-body">
              <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#f5b520] to-[#00a86b] flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-white text-[7px] font-bold">✓</span>
              </span>
              <span className="line-clamp-1">{h}</span>
            </li>
          ))}
        </ul>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-100 to-transparent mb-4" />

        {/* Price + CTA */}
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="text-[9px] text-gray-400 font-body uppercase tracking-widest mb-0.5">Starting from</div>
            <div className="font-display font-bold text-[#e8870c] text-2xl leading-none">{tour.price}</div>
            {tour.priceNote && (
              <div className="text-[9px] text-gray-400 font-body mt-0.5">{tour.priceNote}</div>
            )}
          </div>

          <Link
            href={`${basePath}/${tour.slug}`}
            className="group/btn flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#050f1a] text-white text-[11px] font-body font-bold hover:bg-gradient-to-r hover:from-[#f5b520] hover:to-[#e8870c] hover:text-[#050f1a] transition-all duration-300 shadow-md hover:shadow-amber-400/30 hover:shadow-lg shrink-0"
          >
            View Tour
            <ArrowRight size={11} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
