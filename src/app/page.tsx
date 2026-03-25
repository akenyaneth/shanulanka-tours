'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Shield, Clock, Star, Users, Leaf, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import TourCard from '@/components/TourCard';
import { tours } from '@/data/tours';
import WelcomeSection from '@/components/WelcomeSection';


const wilpattuTours = tours.filter((t) => t.category === 'wilpattu');
const roundTours    = tours.filter((t) => t.category === 'round-tour').slice(0, 3);

const stats = [
  { value: '500+', label: 'Happy Travellers' },
  { value: '10+',  label: 'Years Experience'  },
  { value: '4.9★', label: 'Google Rating'      },
  { value: '50+',  label: 'Tour Packages'      },
];

const features = [
  { icon: Shield, title: 'Licensed & Trusted',  desc: 'SLTDA registered with 10+ years of 5-star reviews from guests worldwide.',          color: 'from-[#00a86b] to-[#0ab5a0]' },
  { icon: Leaf,   title: 'Eco Responsible',     desc: 'We respect wildlife, minimise our footprint and support Wilpattu conservation.',     color: 'from-[#f5b520] to-[#e8870c]' },
  { icon: Users,  title: 'Expert Guides',       desc: 'Naturalist guides with unmatched knowledge of Wilpattu and Sri Lanka wildlife.',     color: 'from-[#d4521a] to-[#e8870c]' },
  { icon: Clock,  title: '24/7 Support',        desc: 'Instant WhatsApp response, seamless logistics — stress-free from arrival to departure.', color: 'from-[#0ab5a0] to-[#00a86b]' },
];

const googleReviews = [
  { name: 'Sarah M.',  country: 'United Kingdom', rating: 5, date: 'March 2025',    text: 'Absolutely phenomenal! We saw 2 leopards and a sloth bear on our first morning. Cannot recommend highly enough!',              photo: '/images/gallery/review-01.jpeg', tourType: 'Wilpattu Safari'    },
  { name: 'Klaus W.',  country: 'Germany',         rating: 5, date: 'February 2025', text: 'The 7-day round tour was perfectly organised from start to finish. Every hotel and transfer was exactly as promised.',           photo: '/images/gallery/review-02.jpeg', tourType: '7 Days Round Tour'  },
  { name: 'Marie D.',  country: 'France',          rating: 5, date: 'January 2025',  text: 'Notre guide était excellent et très professionnel. Léopards, éléphants, des centaines d\'oiseaux. Inoubliable!',              photo: '/images/gallery/review-03.jpeg', tourType: 'Wilpattu + Cultural' },
  { name: 'James R.',  country: 'Australia',       rating: 5, date: 'November 2024', text: 'Booked the 10-day grand round tour — exceeded every expectation. Wilpattu leopards to Ella to Galle — absolutely flawless!', photo: '/images/gallery/review-04.jpeg', tourType: '10 Days Grand Tour'  },
];

const destinations = [
  { icon: '🐆', name: 'Wilpattu',     sub: 'Leopard Safari',    href: '/tours/wilpattu',    price: 'From $85'  },
  { icon: '🐘', name: 'Minneriya',    sub: 'Elephant Gathering',href: '/tours/minneriya',   price: 'From $75'  },
  { icon: '🌊', name: 'Trincomalee',  sub: 'East Coast Beaches', href: '/tours/trincomalee', price: 'From $90'  },
  { icon: '🏛️', name: 'Habarana',    sub: 'Cultural Triangle',  href: '/tours/habarana',    price: 'From $95'  },
  { icon: '🗺️', name: 'Round Tours',  sub: 'Full Island',        href: '/tours/round-tours', price: 'From $320' },
];

const heroImages = [
  { src: '/images/MinneriyaSafari.jpg', alt: 'Minneriya safari' },
  { src: '/images/leopard-hero.jpg.jpg', alt: 'Wilpattu leopard' },
  { src: '/images/Yala-National-Park.jpg', alt: 'Yala National Park' },
];

export default function HomePage() {
  const revealRefs = useRef<HTMLElement[]>([]);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [countUp, setCountUp]       = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);

  const addRef = (el: HTMLElement | null) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el);
  };

  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 100);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); setCountUp(true); } }),
      { threshold: 0.08 }
    );
    revealRefs.current.forEach((el) => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroIndex((i) => (i + 1) % heroImages.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
<section className="relative h-screen flex items-center justify-center overflow-hidden">
  
  {/* Background Image */}
  {heroImages.map((img, idx) => (
    <Image
      key={img.src}
      src={img.src}
      alt={img.alt}
      fill
      className={`object-cover transition-opacity duration-1000 ${idx === heroIndex ? 'opacity-100' : 'opacity-0'}`}
      priority={idx === 0}
    />
  ))}

  {/* Simple dark overlay */}
  <div className="absolute inset-0 bg-black/50" />

 
</section>

      <WelcomeSection />

      {/* ═══════════════════════════════════════════════════════
          DESTINATION QUICK-NAV
      ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#050f1a] py-6 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-3">
          {destinations.map((d) => (
            <Link key={d.href} href={d.href}
              className="dest-card flex items-center gap-3 px-5 py-3 rounded-full bg-white/5 border border-white/8 group">
              <span className="text-xl">{d.icon}</span>
              <div>
                <div className="text-white/90 font-body font-semibold text-sm group-hover:text-[#f5b520] transition-colors leading-none">{d.name}</div>
                <div className="text-white/30 text-[10px] font-body mt-0.5">{d.sub} · <span className="text-[#f5b520]/70">{d.price}</span></div>
              </div>
              <ArrowRight size={11} className="text-white/15 group-hover:text-[#f5b520] group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          CONTACT STRIP
      ═══════════════════════════════════════════════════════ */}
      <section className="py-3 bg-gradient-to-r from-[#082d1c] via-[#0c3a25] to-[#082d1c] border-b border-[#f5b520]/8">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2 text-white/60 font-body"><MapPin size={12} className="text-[#f5b520]" /> No 63 Jayasiripura, Anuradhapura</div>
          <span className="text-white/15 hidden md:block">|</span>
          <a href="tel:+94768026891" className="flex items-center gap-2 text-[#f5b520] font-body font-semibold hover:text-white transition-colors"><Phone size={12} /> +94 76 802 6891</a>
          <span className="text-white/15 hidden md:block">|</span>
          <a href="mailto:psirisena1@gmail.com" className="flex items-center gap-2 text-white/40 font-body hover:text-[#f5b520] transition-colors"><Mail size={12} /> psirisena1@gmail.com</a>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          WHY US — FEATURE CARDS
      ═══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={addRef} className="reveal text-center mb-16">
            <div className="section-stripe" />
            <p className="text-[#00a86b] font-accent italic text-lg mb-2">Why Choose Us</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#050f1a] heading-underline">
              Your Journey, Our Passion
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 stagger">
            {features.map((f) => (
              <div key={f.title} ref={addRef} className="reveal-scale text-center group">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 group-hover:shadow-xl transition-all duration-400`}>
                  <f.icon size={27} className="text-white" />
                </div>
                <h3 className="font-body text-[1.05rem] font-bold text-[#050f1a] mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm font-body leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          WILPATTU SHOWCASE — EDITORIAL SPLIT
      ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#050f1a] relative overflow-hidden">
        <div className="texture-overlay absolute inset-0" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#00a86b]/6 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#f5b520]/5 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[600px]">
          {/* Left — text */}
          <div ref={addRef} className="reveal-left flex flex-col justify-center py-24 pr-0 lg:pr-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#f5b520]/15 mb-8 w-fit">
              <div className="w-2 h-2 rounded-full bg-[#f5b520] animate-pulse" />
              <span className="text-[#f5b520] text-xs font-body tracking-widest uppercase font-semibold">Signature Experience</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-bold text-white leading-[1.04] mb-6">
              Wilpattu<br /><span className="gradient-text italic">National Park</span>
            </h2>
            <p className="text-white/55 font-body text-base leading-relaxed mb-4">
              Sri Lanka&apos;s largest and oldest national park. Wilpattu is famous for its unique <em className="text-white/75 not-italic font-semibold">villus</em> — natural lake-like basins creating one of Asia&apos;s most extraordinary wildlife ecosystems.
            </p>
            <p className="text-white/55 font-body text-base leading-relaxed mb-8">
              Home to the highest density of leopards in South Asia — plus sloth bears, elephants, crocodiles, and over 200 bird species in pristine untouched jungle.
            </p>

            {/* Wildlife counters */}
            <div className="grid grid-cols-3 gap-3 mb-10">
              {[['🐆','Leopards','Highest density in South Asia'],['🐘','Elephants','Wild herds roaming freely'],['🦅','200+','Bird species recorded']].map(([icon, val, label]) => (
                <div key={val} className="text-center p-4 rounded-2xl glass border border-white/8 hover:border-[#f5b520]/30 transition-all group cursor-default">
                  <div className="text-2xl mb-2">{icon}</div>
                  <div className="font-body text-white font-bold text-sm">{val}</div>
                  <div className="text-white/30 text-[9px] font-body leading-tight mt-1">{label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/tours/wilpattu" className="btn-gold px-8 py-4 rounded-full inline-flex items-center gap-2 font-body font-bold">
                View Safari Packages <ArrowRight size={16} />
              </Link>
              <a href="https://wa.me/94768026891?text=Hello!%20I%20want%20to%20book%20a%20Wilpattu%20safari."
                target="_blank" rel="noopener noreferrer"
                className="px-6 py-4 rounded-full border border-[#25d366]/40 text-[#25d366] font-body font-bold text-sm hover:bg-[#25d366]/10 transition-all flex items-center gap-2">
                <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Quick Inquiry
              </a>
            </div>
          </div>

          {/* Right — stacked photos */}
          <div ref={addRef} className="reveal-right flex flex-col gap-4 justify-center py-12 pl-0 lg:pl-8">
            <div className="relative rounded-3xl overflow-hidden h-80 group shadow-2xl shadow-black/50">
              <Image src="/images/leopard-walking.jpeg" alt="Wilpattu leopard" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5">
                <span className="badge bg-[#f5b520]/20 border border-[#f5b520]/40 text-[#f5b520]">🐆 Wilpattu Leopard · Wild & Free</span>
              </div>
              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/10">
                <span className="text-white font-body text-xs font-bold">From $85 / person</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-2xl overflow-hidden h-48 group shadow-xl shadow-black/40">
                <Image src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80" alt="Wild elephant" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3"><span className="badge glass border border-white/20 text-white text-[9px]">🐘 Wild Elephants</span></div>
              </div>
              <div className="relative rounded-2xl overflow-hidden h-48 group shadow-xl shadow-black/40">
                <Image src="/images/Yala-National-Park.jpg" alt="Minneriya gathering" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3"><span className="badge glass border border-white/20 text-white text-[9px]">🐘 The Gathering</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          WILPATTU TOUR CARDS
      ═══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#f4eddf]">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={addRef} className="reveal text-center mb-14">
            <div className="section-stripe" />
            <p className="text-[#e8870c] font-accent italic text-lg mb-2">Safari Packages</p>
            <h2 className="font-display text-4xl font-bold text-[#050f1a] mb-3">Wilpattu Safari Tours</h2>
            <p className="text-gray-400 font-body max-w-lg mx-auto text-sm leading-relaxed">Expertly curated packages with private jeep and expert naturalist guide. All entrance fees included.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 stagger">
            {wilpattuTours.map((tour) => (<TourCard key={tour.id} tour={tour} basePath="/tours/wilpattu" />))}
          </div>
          <div className="text-center">
            <Link href="/tours/wilpattu" className="btn-emerald inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-body font-bold text-sm">
              All Wilpattu Tours <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          ROUND TOURS — DARK SECTION
      ═══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#050f1a] relative overflow-hidden">
        <div className="texture-overlay absolute inset-0" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-[#f5b520]/5 blur-[80px]" />
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-[#00a86b]/5 blur-[60px]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div ref={addRef} className="reveal text-center mb-14">
            <div className="section-stripe" />
            <p className="text-[#e8870c] font-accent italic text-lg mb-2">Explore More</p>
            <h2 className="font-display text-4xl font-bold text-white mb-3">Sri Lanka Round Tours</h2>
            <p className="text-white/40 font-body max-w-lg mx-auto text-sm leading-relaxed">Island-wide tours combining Wilpattu with cultural sites, hill country and southern beaches.</p>
          </div>

          {/* Featured tour highlight */}
          <div ref={addRef} className="reveal mb-10 relative rounded-3xl overflow-hidden group">
            <div className="relative h-72 md:h-80">
              <Image src="/images/Yala-National-Park.jpg" alt="Sri Lanka round tour — Yala National Park" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#050f1a]/95 via-[#050f1a]/60 to-transparent" />
            </div>
            <div className="absolute inset-0 flex items-center px-10 md:px-16">
              <div className="max-w-lg">
                <span className="badge bg-gradient-to-r from-[#f5b520] to-[#e8870c] text-[#050f1a] mb-4 inline-block">⭐ Best Seller</span>
                <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">
                  7 Days Classic<br />Sri Lanka Round Tour
                </h3>
                <p className="text-white/60 font-body text-sm mb-5 leading-relaxed">Wilpattu leopards → Cultural Triangle → Tea Country → Yala → Galle Fort. The perfect 7-day island experience.</p>
                <div className="flex items-center gap-4">
                  <div>
                    <div className="text-[#f5b520] text-xs font-body uppercase tracking-wider mb-0.5">Starting from</div>
                    <div className="font-display text-3xl font-bold text-white">$695 <span className="text-white/40 text-sm font-body">/ person</span></div>
                  </div>
                  <Link href="/tours/round-tours/7-day-classic-round-tour"
                    className="btn-gold px-6 py-3 rounded-full inline-flex items-center gap-2 font-body font-bold text-sm ml-6">
                    View Tour <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 stagger">
            {roundTours.map((tour) => (<TourCard key={tour.id} tour={tour} basePath="/tours/round-tours" />))}
          </div>
          <div className="text-center">
            <Link href="/tours/round-tours" className="btn-emerald inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-body font-bold text-sm">
              All Round Tours <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          GOOGLE REVIEWS — PHOTO CARDS
      ═══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={addRef} className="reveal text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span className="text-[#e8870c] font-accent italic text-xl">Google Reviews</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#050f1a] mb-3">Happy Guests, Real Moments</h2>
            <div className="flex items-center justify-center gap-1 mb-1">
              {[1,2,3,4,5].map((s) => <Star key={s} size={20} className="text-yellow-400 fill-yellow-400" />)}
              <span className="text-[#050f1a] font-body font-bold text-xl ml-2">4.9</span>
              <span className="text-gray-300 text-sm font-body ml-1">/ 5.0 · 500+ reviews</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 stagger">
            {googleReviews.map((r) => (
              <div key={r.name} ref={addRef} className="review-card rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-400 group">
                <div className="relative h-56">
                  <Image src={r.photo} alt={r.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a] via-[#050f1a]/20 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <span className="badge glass border border-white/15 text-white text-[9px]">{r.tourType}</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex gap-0.5 mb-1">
                      {[1,2,3,4,5].map((s) => <Star key={s} size={10} className="text-yellow-400 fill-yellow-400" />)}
                    </div>
                    <div className="text-white font-body font-bold text-sm">{r.name}</div>
                    <div className="text-white/45 text-[10px] font-body">{r.country} · {r.date}</div>
                  </div>
                </div>
                <div className="p-4 bg-white">
                  <p className="text-gray-500 font-body text-sm leading-relaxed italic">&ldquo;{r.text}&rdquo;</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a href="https://share.google/toG3iLivopnjbHE2P" target="_blank" rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-body font-bold text-sm">
              View All Google Reviews <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          MAP + CONTACT
      ═══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#f4eddf]">
        <div className="max-w-7xl mx-auto px-6">
          <div ref={addRef} className="reveal text-center mb-12">
            <div className="section-stripe" />
            <p className="text-[#00a86b] font-accent italic text-lg mb-2">Find Us</p>
            <h2 className="font-display text-4xl font-bold text-[#050f1a] mb-2">Based in Anuradhapura</h2>
            <p className="text-gray-400 font-body text-sm max-w-md mx-auto">Perfectly positioned near Wilpattu National Park — 30 min to the park gate.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 map-wrap h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63392.14!2d80.3!3d8.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afca36b88b46a5b%3A0x9f2b3f3cba8e5d8!2sAnuradhapura%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="space-y-4">
              <div className="bg-[#050f1a] rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#f5b520] via-[#00a86b] to-[#f5b520]" />
                <h3 className="font-body text-lg font-bold text-white mb-5">Contact Details</h3>
                <div className="space-y-4">
                  {[
                    { icon: '📍', label: 'Address', value: 'No 63 Jayasiripura, Anuradhapura' },
                    { icon: '📞', label: 'Phone / WhatsApp', value: '+94 76 802 6891', href: 'tel:+94768026891' },
                    { icon: '✉️', label: 'Email', value: 'psirisena1@gmail.com', href: 'mailto:psirisena1@gmail.com' },
                    { icon: '🕐', label: 'Open Hours', value: 'Mon–Sun: 6:00 AM – 9:00 PM' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <span className="text-base mt-0.5">{item.icon}</span>
                      <div>
                        <div className="text-[#f5b520] font-body text-[10px] font-bold uppercase tracking-[0.12em] mb-0.5">{item.label}</div>
                        {item.href ? (
                          <a href={item.href} className="text-white/70 font-body text-sm hover:text-[#f5b520] transition-colors">{item.value}</a>
                        ) : (
                          <div className="text-white/70 font-body text-sm">{item.value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <a href="https://wa.me/94768026891?text=Hello!%20I%20want%20to%20book%20a%20tour."
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 py-4 px-6 bg-gradient-to-r from-[#25d366] to-[#128C7E] text-white font-body font-bold rounded-2xl hover:opacity-90 transition-all shadow-lg shadow-green-900/20">
                <svg width="20" height="20" fill="white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp +94 76 802 6891
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FINAL CTA — CINEMATIC BANNER
      ═══════════════════════════════════════════════════════ */}
      <section className="relative py-32 overflow-hidden">
        <Image src="/images/Yala-National-Park.jpg" alt="Sri Lanka landscape — Yala National Park" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050f1a]/97 via-[#082d1c]/88 to-[#050f1a]/97" />
        <div className="texture-overlay absolute inset-0" />

        {/* Decorative lines */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f5b520]/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00a86b]/50 to-transparent" />

        <div className="relative z-10 max-w-3xl mx-auto text-center px-6">
          <div className="inline-block mb-6" style={{ animation: 'floatBadge 3s ease-in-out infinite' }}>
            <span className="badge glass border border-[#f5b520]/30 text-[#f5b520] text-xs">🐆 Wilpattu Safari Specialists</span>
          </div>
          <h2 className="font-display font-bold text-white mb-6 leading-tight" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
            Ready to Meet the<br /><span className="gradient-text italic">Wilpattu Leopard?</span>
          </h2>
          <p className="text-white/55 font-body text-lg mb-10 leading-relaxed">
            Tailor-made itineraries, expert naturalist guides, and memories that last a lifetime. Let&apos;s plan your dream Sri Lanka adventure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-gold px-10 py-4 rounded-full font-body font-bold text-base inline-flex items-center justify-center gap-2">
              Get a Free Quote <ArrowRight size={16} />
            </Link>
            <a href="https://wa.me/94768026891" target="_blank" rel="noopener noreferrer"
              className="btn-outline px-10 py-4 rounded-full font-body font-bold text-base flex items-center justify-center gap-2">
              WhatsApp Us Now
            </a>
          </div>

          {/* Trust micro-badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            {['✓ Free Cancellation','✓ No Hidden Fees','✓ SLTDA Licensed','✓ Instant WhatsApp Response'].map((t) => (
              <span key={t} className="text-white/35 font-body text-xs">{t}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
