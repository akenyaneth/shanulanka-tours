import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, Heart, Globe, Leaf, Shield, CheckCircle, Users, Star, Camera } from 'lucide-react';

export const metadata = {
  title: 'About Us | Shanulanka Tours',
  description:
    "Learn about Shanulanka Tours — Sri Lanka's Wilpattu safari specialists based in Anuradhapura. 10+ years experience, expert guides, trusted by 500+ travellers.",
};

/* ─── Data ─────────────────────────────────────────────────── */

const stats = [
  { value: '500+', label: 'Happy Travellers', icon: Users },
  { value: '10+',  label: 'Years Experience', icon: Award },
  { value: '4.9★', label: 'Google Rating',    icon: Star },
  { value: '100%', label: 'Licensed & Insured', icon: Shield },
];

const values = [
  {
    num: '01',
    icon: Heart,
    title: 'Passion for Wildlife',
    desc: 'We genuinely love what we do. Every safari is as exciting for our guides as it is for our guests — that energy is contagious.',
    color: 'from-[#d4521a] to-[#e8870c]',
    glow: 'rgba(212,82,26,0.15)',
  },
  {
    num: '02',
    icon: Leaf,
    title: 'Conservation First',
    desc: 'We follow strict wildlife codes, support anti-poaching initiatives, and actively promote responsible eco-tourism practices.',
    color: 'from-[#00a86b] to-[#0ab5a0]',
    glow: 'rgba(0,168,107,0.15)',
  },
  {
    num: '03',
    icon: Globe,
    title: 'Authentic Experiences',
    desc: 'No tourist traps. We take you to the real Sri Lanka — wild, cultural, and genuinely unforgettable.',
    color: 'from-[#f5b520] to-[#e8870c]',
    glow: 'rgba(245,181,32,0.15)',
  },
  {
    num: '04',
    icon: Award,
    title: 'Trusted & Licensed',
    desc: 'Fully licensed Sri Lanka Tourism Board registered operator with a decade of consecutive 5-star reviews.',
    color: 'from-[#0ab5a0] to-[#00a86b]',
    glow: 'rgba(10,181,160,0.15)',
  },
];

const timeline = [
  {
    year: '2012',
    title: 'Founded in Anuradhapura',
    desc: "Shanu Perera launched Shanulanka Tours with a single jeep and an unrivalled knowledge of Wilpattu's wildlife corridors.",
  },
  {
    year: '2015',
    title: 'First Multi-Day Packages',
    desc: 'Demand for longer experiences led us to craft 3–7 day itineraries combining Wilpattu with Anuradhapura ancient city tours.',
  },
  {
    year: '2019',
    title: '100+ Guests Milestone',
    desc: 'Word of mouth took us global. Guests from Europe, USA, and Australia joined our safaris, earning our first international press features.',
  },
  {
    year: '2024',
    title: 'Island-Wide Tour Operator',
    desc: "Now offering full Sri Lanka grand tours — from Wilpattu to Yala, Sigiriya to Galle — we're a one-stop island travel partner.",
  },
];

const team = [
  {
    name: 'Shanu Perera',
    role: 'Founder & Lead Guide',
    bio: "Born and raised near Wilpattu, Shanu has been exploring the park since childhood. His knowledge of the park's wildlife and terrain is unmatched.",
    image: '/images/guest-jeep-ready.jpeg',
    tag: '🐆 Wilpattu Expert',
    wa: 'https://wa.me/94768026891',
  },
  {
    name: 'Nimal Jayasinghe',
    role: 'Senior Naturalist Guide',
    bio: "With 15 years in wildlife guiding across Wilpattu, Yala and Minneriya, Nimal's leopard-spotting instincts are legendary among our guests.",
    image: '/images/guest-safari-jeep.jpeg',
    tag: '🦅 Naturalist',
    wa: 'https://wa.me/94768026891',
  },
  {
    name: 'Kumari Silva',
    role: 'Tour Operations Manager',
    bio: 'Kumari ensures every booking runs like clockwork — from airport transfers to hotel reservations and custom itinerary planning.',
    image: '/images/guest-group-tour.jpeg',
    tag: '🗓️ Operations',
    wa: 'https://wa.me/94768026891',
  },
];

const certs = [
  { icon: Shield,       label: 'Sri Lanka Tourism Board', sub: 'Licensed Operator' },
  { icon: Leaf,         label: 'Eco-Friendly Certified',  sub: 'Responsible Tourism' },
  { icon: Star,         label: 'Google 4.9★',             sub: '150+ Reviews' },
  { icon: CheckCircle,  label: 'Fully Insured',            sub: 'Guest Protection' },
];

const galleryImages = [
  { src: '/images/gallery/tour-01.jpeg', label: 'Wilpattu Safari', tall: true },
  { src: '/images/gallery/tour-02.jpeg', label: 'Ancient Ruins',   tall: false },
  { src: '/images/gallery/tour-03.jpeg', label: 'Jungle Roads',    tall: false },
  { src: '/images/gallery/tour-04.jpeg', label: 'Wildlife Watch',  tall: true },
  { src: '/images/gallery/tour-05.jpeg', label: 'Safari Sunrise',  tall: false },
  { src: '/images/gallery/tour-06.jpeg', label: 'Golden Hour',     tall: false },
];

/* ─── Page ─────────────────────────────────────────────────── */

export default function AboutPage() {
  return (
    <>
      {/* ═══════════ HERO ═══════════ */}
      <section className="relative h-[62vh] flex items-end overflow-hidden">
        <Image
          src="/images/leopard-hero.jpg.jpg"
          alt="Sri Lanka leopard — About Shanulanka Tours"
          fill
          className="object-cover hero-kenburns"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a] via-[#050f1a]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050f1a]/70 via-[#050f1a]/20 to-transparent" />
        <div className="texture-overlay absolute inset-0" />

        {/* Orbs */}
        <div className="absolute top-16 right-24 w-80 h-80 rounded-full bg-[#f5b520]/8 blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-96 h-40 rounded-full bg-[#00a86b]/8 blur-[70px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-[#f5b520]/30 text-[#f5b520] text-xs font-body tracking-widest uppercase mb-5">
            🌿 Our Story
          </div>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
            About{' '}
            <span className="gradient-text italic">Shanulanka Tours</span>
          </h1>
          <p className="text-white/65 font-body text-lg max-w-xl mb-8">
            Sri Lanka&apos;s Wilpattu safari specialists — born from a love of wild nature and two decades of jungle wisdom.
          </p>
          <div className="flex flex-wrap gap-3">
            {['🐆 Wilpattu Experts', '🌿 Eco-Certified', '🏆 10+ Years', '⭐ 4.9 Rated'].map((t) => (
              <span key={t} className="inline-flex items-center px-3 py-1 rounded-full glass border border-white/15 text-white/75 font-body text-xs">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-35">
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-[#f5b520]" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#f5b520] animate-bounce" />
        </div>
      </section>

      {/* ═══════════ STATS BAR ═══════════ */}
      <section className="bg-gradient-to-r from-[#f5b520] via-[#e8870c] to-[#f5b520] py-8 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle, #050f1a 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center relative z-10">
          {stats.map(({ value, label, icon: Icon }) => (
            <div key={label} className="group">
              <div className="w-10 h-10 rounded-full bg-[#050f1a]/15 flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform duration-300">
                <Icon size={18} className="text-[#050f1a]" />
              </div>
              <div className="font-display text-3xl md:text-4xl font-bold text-[#050f1a] leading-none">{value}</div>
              <div className="text-[#050f1a]/70 font-body text-xs font-semibold mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ OUR STORY ═══════════ */}
      <section className="py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <div>
            <div className="section-stripe !mx-0 mb-4" />
            <p className="text-[#00a86b] font-accent italic text-lg mb-2">Our Story</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#050f1a] mb-8 leading-tight">
              Rooted in the<br />Wilderness of Wilpattu
            </h2>

            {/* Pull quote */}
            <blockquote className="border-l-4 border-[#f5b520] pl-5 mb-6 italic text-[#050f1a] font-accent text-xl leading-snug">
              &ldquo;Every time I enter Wilpattu, I feel like I am home.&rdquo;
              <footer className="text-sm text-gray-400 font-body not-italic mt-1">— Shanu Perera, Founder</footer>
            </blockquote>

            <p className="text-gray-500 font-body leading-relaxed mb-4">
              Shanulanka Tours was founded with a single mission: to share the extraordinary wildlife of Wilpattu National Park with the world. Our founder Shanu grew up in the villages bordering the park, developing an intimate understanding of its leopards, elephants, and unique ecosystem.
            </p>
            <p className="text-gray-500 font-body leading-relaxed mb-4">
              Over more than a decade, we have grown from a single jeep operation to a full-service Sri Lanka tour company — but Wilpattu remains our heart and soul. We believe every visitor deserves to experience the raw, unfiltered magic of Sri Lanka&apos;s greatest wilderness.
            </p>
            <p className="text-gray-500 font-body leading-relaxed mb-8">
              Today, Shanulanka Tours serves guests from across the globe, offering Wilpattu safaris, round island tours, and custom itineraries built around each traveller&apos;s unique interests and timeline.
            </p>

            <Link
              href="/contact"
              className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-full font-body font-bold"
            >
              Plan Your Journey <ArrowRight size={16} />
            </Link>
          </div>

          {/* Image mosaic */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative rounded-3xl overflow-hidden h-56 shadow-xl group">
                <Image src="/images/guest-wilpattu-jeep2.jpeg" alt="Wilpattu jeep safari" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a]/50 to-transparent" />
                <span className="absolute bottom-3 left-3 badge glass border border-white/20 text-white text-[9px]">🚙 Safari Jeep</span>
              </div>
              <div className="relative rounded-3xl overflow-hidden h-44 shadow-xl group">
                <Image src="/images/MinneriyaSafari.jpg" alt="Minneriya safari" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a]/50 to-transparent" />
                <span className="absolute bottom-3 left-3 badge glass border border-white/20 text-white text-[9px]">🐘 Minneriya</span>
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-xl mt-10 group" style={{ height: '26rem' }}>
              <Image src="/images/guest-safari-group.jpeg" alt="Safari group" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a]/60 to-transparent" />
              <span className="absolute bottom-3 left-3 badge glass border border-white/20 text-white text-[9px]">👥 Happy Guests</span>
              {/* Floating stat card */}
              <div className="absolute top-4 right-4 glass border border-white/20 rounded-2xl p-3 text-center">
                <div className="font-display text-2xl font-bold text-[#f5b520]">500+</div>
                <div className="text-white/80 font-body text-[9px] uppercase tracking-wider">Travellers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ TIMELINE ═══════════ */}
      <section className="py-24 bg-[#050f1a] relative overflow-hidden">
        <div className="texture-overlay absolute inset-0" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f5b520] to-transparent" />
        <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-[#f5b520]/5 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-20 left-0 w-72 h-72 rounded-full bg-[#00a86b]/5 blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="section-stripe" />
            <p className="text-[#f5b520] font-accent italic text-lg mb-2">Our Journey</p>
            <h2 className="font-display text-4xl font-bold text-white">A Decade of Adventure</h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#f5b520] via-[#f5b520]/40 to-transparent" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`flex items-start gap-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  {/* Card */}
                  <div className="flex-1">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#f5b520]/30 hover:bg-white/8 transition-all duration-300 group">
                      <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-[#f5b520] transition-colors">{item.title}</h3>
                      <p className="text-white/50 font-body text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>

                  {/* Year badge (centre) */}
                  <div className="shrink-0 flex flex-col items-center gap-2 relative z-10">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#f5b520] to-[#e8870c] flex items-center justify-center shadow-lg shadow-amber-500/25">
                      <span className="font-display text-[#050f1a] font-bold text-xs leading-none text-center">{item.year}</span>
                    </div>
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ VALUES ═══════════ */}
      <section className="py-24 bg-[#f4eddf]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="section-stripe" />
            <p className="text-[#e8870c] font-accent italic text-lg mb-2">What We Stand For</p>
            <h2 className="font-display text-4xl font-bold text-[#050f1a]">Our Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden"
              >
                {/* Faded background number */}
                <div className="absolute -top-3 -right-2 font-display text-8xl font-bold text-gray-100 select-none pointer-events-none leading-none group-hover:text-[#f5b520]/10 transition-colors duration-300">
                  {v.num}
                </div>
                {/* Gold top accent on hover */}
                <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-[#f5b520] to-[#e8870c] scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left rounded-b-full" />

                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${v.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg relative z-10`}>
                  <v.icon size={24} className="text-white" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#050f1a] mb-2 relative z-10">{v.title}</h3>
                <p className="text-gray-500 font-body text-sm leading-relaxed relative z-10">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CERTIFICATIONS ═══════════ */}
      <section className="py-14 bg-white border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center text-gray-400 font-body text-xs uppercase tracking-widest mb-8">Certified & Trusted By</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {certs.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex flex-col items-center gap-3 group">
                <div className="w-14 h-14 rounded-2xl bg-[#f4eddf] flex items-center justify-center group-hover:bg-[#f5b520]/15 transition-colors duration-300">
                  <Icon size={24} className="text-[#00a86b] group-hover:text-[#e8870c] transition-colors duration-300" />
                </div>
                <div className="text-center">
                  <div className="font-body font-bold text-[#050f1a] text-sm">{label}</div>
                  <div className="text-gray-400 font-body text-xs">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TEAM ═══════════ */}
      <section className="py-24 bg-[#050f1a] relative overflow-hidden">
        <div className="texture-overlay absolute inset-0" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f5b520] to-transparent" />
        <div className="absolute top-24 right-0 w-96 h-96 rounded-full bg-[#00a86b]/6 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-14">
            <div className="section-stripe" />
            <p className="text-[#f5b520] font-accent italic text-lg mb-2">The People Behind the Magic</p>
            <h2 className="font-display text-4xl font-bold text-white">Meet Our Team</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-[#f5b520]/40 transition-all duration-300 group hover:-translate-y-2 relative"
              >
                {/* Gold top accent */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#f5b520] to-[#e8870c] scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left z-10" />

                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a]/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="badge glass border border-white/20 text-white text-[9px]">{member.tag}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-[#f5b520] font-body text-sm font-bold mb-3">{member.role}</p>
                  <p className="text-white/55 font-body text-sm leading-relaxed mb-5">{member.bio}</p>

                  {/* Contact row */}
                  <a
                    href={member.wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25d366]/15 border border-[#25d366]/30 text-[#25d366] font-body text-xs font-bold hover:bg-[#25d366]/25 transition-colors"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ GALLERY MOSAIC ═══════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="section-stripe" />
            <p className="text-[#00a86b] font-accent italic text-lg mb-2">Moments in the Wild</p>
            <h2 className="font-display text-4xl font-bold text-[#050f1a]">Our Gallery</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <div
                key={img.src}
                className={`relative rounded-2xl overflow-hidden shadow-md group ${i === 0 || i === 3 ? 'row-span-2' : ''}`}
                style={{ height: i === 0 || i === 3 ? '400px' : '190px' }}
              >
                <Image
                  src={img.src}
                  alt={img.label}
                  fill
                  className="object-cover group-hover:scale-108 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 text-white font-body text-sm font-bold">
                    <Camera size={14} className="text-[#f5b520]" />
                    {img.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ BOTTOM CTA ═══════════ */}
      <section className="py-24 bg-[#050f1a] relative overflow-hidden text-center">
        <div className="texture-overlay absolute inset-0" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f5b520] to-transparent" />
        <div className="absolute top-16 left-1/4 w-80 h-80 rounded-full bg-[#f5b520]/5 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-16 right-1/4 w-72 h-72 rounded-full bg-[#00a86b]/5 blur-[100px] pointer-events-none" />

        <div className="max-w-2xl mx-auto px-6 relative z-10">
          <div className="section-stripe" />
          <p className="text-[#f5b520] font-accent italic text-xl mb-3">Let&apos;s Make it Happen</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
            Ready for Your{' '}
            <span className="gradient-text italic">Sri Lanka Adventure?</span>
          </h2>
          <p className="text-white/50 font-body mb-10 max-w-md mx-auto leading-relaxed">
            Let us craft the perfect itinerary — whether it&apos;s a Wilpattu day safari or a 10-day grand island tour.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="btn-gold inline-flex items-center gap-2 px-10 py-4 rounded-full font-body font-bold text-base"
            >
              Start Planning <ArrowRight size={16} />
            </Link>
            <a
              href="https://wa.me/94768026891?text=Hello%20Shanulanka%20Tours!%20I%27m%20interested%20in%20a%20tour."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-[#25d366]/50 text-[#25d366] font-body font-bold text-base hover:bg-[#25d366]/10 transition-all"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}