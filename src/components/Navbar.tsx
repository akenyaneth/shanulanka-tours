"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, ChevronDown, ArrowRight } from "lucide-react";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: any;
      };
    };
  }
}

const tourCategories = [
  {
    image: "/images/MinneriyaSafari.jpg", label: "Wilpattu Safari", href: "/tours/wilpattu",
    icon: "🐆",
    color: "from-[#e8870c] to-[#f5b520]", price: "From $85",
    desc: "Leopard & wildlife safaris",
    links: [
      { label: "1 Day Safari", href: "/tours/wilpattu/wilpattu-1-day-safari" },
      { label: "2 Days Safari", href: "/tours/wilpattu/wilpattu-2-day-safari" },
      { label: "3 Days Wilpattu + Anuradhapura", href: "/tours/wilpattu/wilpattu-3-day-safari-package" },
    ],
  },
  {
    image: "/images/Yala-National-Park.jpg", label: "Minneriya", href: "/tours/minneriya",
    icon: "🐘",
    color: "from-[#00a86b] to-[#0ab5a0]", price: "From $75",
    desc: "Elephant gathering safaris",
    links: [
      { label: "1 Day Safari", href: "/tours/minneriya/minneriya-1-day-safari" },
      { label: "2 Days + Sigiriya", href: "/tours/minneriya/minneriya-2-day-cultural" },
      { label: "3 Days Wildlife Tour", href: "/tours/minneriya/minneriya-3-day-wildlife" },
    ],
  },
  {
    image: "/images/MinneriyaSafari.jpg", label: "Trincomalee", href: "/tours/trincomalee",
    icon: "🌊",
    color: "from-[#0ab5a0] to-[#3b82f6]", price: "From $90",
    desc: "East coast & whale watching",
    links: [
      { label: "1 Day Beach Tour", href: "/tours/trincomalee/trincomalee-day-tour" },
      { label: "2 Days Whale Watching", href: "/tours/trincomalee/trincomalee-whale-watching" },
      { label: "3 Days East Coast", href: "/tours/trincomalee/trincomalee-3-day-east-coast" },
    ],
  },
  {
    image: "/images/MinneriyaSafari.jpg", label: "Habarana", href: "/tours/habarana",
    icon: "🏞️",
    color: "from-[#d4521a] to-[#e8870c]", price: "From $95",
    desc: "Village & cultural triangle",
    links: [
      { label: "1 Day Village Experience", href: "/tours/habarana/habarana-elephant-safari" },
      { label: "2 Days Cultural Triangle", href: "/tours/habarana/habarana-cultural-triangle" },
      { label: "3 Days Complete", href: "/tours/habarana/habarana-3-day-complete" },
    ],
  },
  {
    image: "/images/MinneriyaSafari.jpg", label: "Anuradhapura", href: "/tours/anuradhapura",
    icon: "🛕",
    color: "from-[#f5b520] to-[#d4521a]", price: "From $65",
    desc: "UNESCO ancient city tours",
    links: [
      { label: "1 Day Ancient City", href: "/tours/anuradhapura/anuradhapura-1-day-tour" },
      { label: "2 Days + Wilpattu", href: "/tours/anuradhapura/anuradhapura-2-day-wilpattu" },
      { label: "3 Days Cultural Heritage", href: "/tours/anuradhapura/anuradhapura-3-day-cultural" },
    ],
  },
  {
    image: "/images/MinneriyaSafari.jpg", label: "Day Tours", href: "/tours/day-tours",
    icon: "🚌",
    color: "from-[#f5b520] to-[#00a86b]", price: "From $70",
    desc: "Galle, Kandy, Sigiriya, Yala",
    links: [
      { label: "Day Tour to Galle", href: "/tours/day-tours/day-tour-galle" },
      { label: "Day Tour to Kandy", href: "/tours/day-tours/day-tour-kandy" },
      { label: "Day Tour to Sigiriya", href: "/tours/day-tours/day-tour-sigiriya" },
      { label: "Day Tour to Yala", href: "/tours/day-tours/day-tour-yala" },
    ],
  },
  {
    image: "/images/MinneriyaSafari.jpg", label: "Round Tours", href: "/tours/round-tours",
    icon: "🗺️",
    color: "from-[#00a86b] to-[#f5b520]", price: "From $320",
    desc: "4-10 day island adventures",
    links: [
      { label: "4 Days Highlights", href: "/tours/round-tours/4-day-round-tour" },
      { label: "5 Days Wilpattu + Culture", href: "/tours/round-tours/5-day-wilpattu-cultural" },
      { label: "7 Days Classic Tour", href: "/tours/round-tours/7-day-classic-round-tour" },
      { label: "10 Days Grand Tour", href: "/tours/round-tours/10-day-grand-round-tour" },
    ],
  },
];

const languages = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "de", label: "DE", flag: "🇩🇪" },
  { code: "fr", label: "FR", flag: "🇫🇷" },
  { code: "it", label: "IT", flag: "🇮🇹" },
  { code: "nl", label: "NL", flag: "🇳🇱" },
  { code: "zh-CN", label: "中文", flag: "🇨🇳" },
  { code: "ja", label: "JP", flag: "🇯🇵" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(languages[0]);
  const megaRef = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
      if (langOpen) setLangOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [langOpen]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };

  const closeMega = () => {
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 150);
  };

  const translatePage = (code: string) => {
    const l = languages.find((x) => x.code === code);
    if (l) setCurrentLang(l);

    if (!window.googleTranslateElementInit) {
      window.googleTranslateElementInit = () => {
        window.google?.translate?.TranslateElement && new window.google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "gte_hidden");
      };
      const s = document.createElement("script");
      s.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      document.body.appendChild(s);
    }

    document.cookie = `googtrans=/en/${code === "en" ? "" : code}; path=/`;
    setTimeout(() => {
      const sel = document.querySelector<HTMLSelectElement>(".goog-te-combo");
      if (sel) { sel.value = code; sel.dispatchEvent(new Event("change")); }
    }, 800);

    setLangOpen(false);
  };
  return (
    <>
      <div id="gte_hidden" style={{ display: "none", position: "absolute" }} />

      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] hidden md:flex items-center justify-between bg-[#050f1a]/98 backdrop-blur-xl border-b border-white/5 px-6 py-1.5">
        <div className="flex items-center gap-5 text-xs font-body">
          <span className="text-white/35">✈️ Free Airport Pickup</span>
          <span className="text-white/10">|</span>
          <a href="tel:+94768026891" className="flex items-center gap-1.5 text-[#f5b520] hover:text-white transition-colors font-semibold">
            <Phone size={11} /> +94 76 802 6891
          </a>
          <span className="text-white/10">|</span>
          <a href="mailto:psirisena1@gmail.com" className="text-white/35 hover:text-[#f5b520] transition-colors">psirisena1@gmail.com</a>
        </div>
        <div className="relative">
          <button onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg glass border border-white/8 text-[#f5b520] text-xs font-body font-semibold hover:border-[#f5b520]/30 transition-all">
            <span>{currentLang.flag}</span><span>{currentLang.label}</span>
            <ChevronDown size={9} className={`transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`} />
          </button>
          {langOpen && (
            <div className="absolute right-0 top-full mt-2 w-36 bg-[#050f1a]/98 border border-[#f5b520]/20 rounded-xl shadow-2xl py-2 z-[70] backdrop-blur-xl">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f5b520] to-transparent" />
              {languages.map((lang) => (
                <button key={lang.code} onClick={() => translatePage(lang.code)}
                  className={`w-full text-left px-4 py-2 text-xs font-body hover:bg-white/5 transition-all flex items-center gap-2.5 ${currentLang.code === lang.code ? "text-[#f5b520]" : "text-white/55 hover:text-white"}`}>
                  <span>{lang.flag}</span><span>{lang.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main nav */}
      <nav ref={megaRef}
        className={`fixed left-0 right-0 z-50 transition-all duration-400 ${scrolled ? "top-0 bg-[#050f1a]/98 backdrop-blur-xl shadow-2xl shadow-black/60 py-2" : "md:top-[33px] top-0 bg-transparent py-4"}`}>
        <div className="max-w-7xl mx-auto px-5 flex items-center justify-between gap-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0" onClick={() => { setMegaOpen(false); setMobileOpen(false); }}>
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#f5b520]/50 shadow-[0_0_12px_rgba(245,181,32,0.2)] group-hover:border-[#f5b520] group-hover:shadow-[0_0_20px_rgba(245,181,32,0.4)] transition-all duration-300">
              <Image src="/images/logo/logo.jpeg" alt="Shanu Lanka Tours" fill className="object-cover" />
            </div>
            <div className="leading-tight">
              <div className="font-display font-bold text-white text-[0.95rem] group-hover:text-[#f5b520] transition-colors">Shanu Lanka</div>
              <div className="text-[7.5px] font-body tracking-[0.22em] uppercase bg-gradient-to-r from-[#f5b520] to-[#00a86b] bg-clip-text text-transparent">Tours · Sri Lanka</div>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            <button
              onMouseEnter={openMega} onMouseLeave={closeMega}
              onClick={() => setMegaOpen(!megaOpen)}
              className={`nav-link flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-body text-sm font-semibold transition-all duration-200 ${megaOpen ? "bg-[#f5b520]/10 text-[#f5b520]" : "text-white/80 hover:text-[#f5b520] hover:bg-white/5"}`}>
              All Tours
              <ChevronDown size={13} className={`transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`} />
            </button>
            {[{ label: "Gallery", href: "/gallery" }, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }].map((link) => (
              <Link key={link.href} href={link.href}
                className="nav-link text-white/75 hover:text-[#f5b520] font-body text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-white/5 transition-all duration-200">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a href="tel:+94768026891"
              className="hidden xl:flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-white/60 hover:text-[#f5b520] hover:border-[#f5b520]/30 font-body text-xs font-semibold transition-all">
              <Phone size={12} /> +94 76 802 6891
            </a>
            <Link href="/contact" className="btn-gold hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-body font-bold whitespace-nowrap">
              Book Now
            </Link>
            <a href="https://wa.me/94768026891?text=Hello!%20I%20want%20to%20book%20a%20tour."
              target="_blank" rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#25d366]/10 border border-[#25d366]/30 text-[#25d366] hover:bg-[#25d366]/20 hover:border-[#25d366]/60 transition-all font-body text-xs font-bold">
              <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp
            </a>
            <button onClick={() => { setMobileOpen(!mobileOpen); setMegaOpen(false); }}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-white/8 hover:bg-white/14 text-white transition-colors" aria-label="Menu">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* MEGA MENU */}
        <div
          onMouseEnter={openMega} onMouseLeave={closeMega}
          className={`absolute left-0 right-0 top-full transition-all duration-350 origin-top ${megaOpen ? "opacity-100 scale-y-100 pointer-events-auto" : "opacity-0 scale-y-95 pointer-events-none"}`}>
          <div className="bg-[#050f1a]/98 backdrop-blur-2xl border-t border-white/6 shadow-2xl shadow-black/60">
            <div className="h-0.5 bg-gradient-to-r from-[#f5b520] via-[#00a86b] to-[#f5b520]" />
            <div className="max-w-7xl mx-auto px-6 py-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-[#f5b520] font-accent italic text-base mb-0.5">Explore Sri Lanka</p>
                  <h3 className="font-display text-xl font-bold text-white">Choose Your Adventure</h3>
                </div>
                <Link href="/contact" onClick={() => setMegaOpen(false)}
                  className="btn-gold px-5 py-2.5 rounded-full font-body font-bold text-sm flex items-center gap-2">
                  Get a Custom Quote <ArrowRight size={13} />
                </Link>
              </div>

              {/* Icon grid */}
              <div className="grid grid-cols-7 gap-3 mb-5">
                {tourCategories.map((cat) => (
                  <Link key={cat.href} href={cat.href} onClick={() => setMegaOpen(false)}
                    className="group relative rounded-2xl bg-white/4 border border-white/8 hover:border-[#f5b520]/35 hover:bg-white/8 transition-all duration-300 p-4 text-center">
                    <div className="w-10 h-10 relative mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
  {cat.image ? (
    <Image
      src={cat.image}
      alt={cat.label}
      fill
      className="object-cover rounded-xl"
    />
  ) : (
    <div className={`w-full h-full rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-xl shadow-lg`}>
      {cat.icon}
    </div>
  )}
</div>
                    <div className="font-body font-bold text-white text-xs mb-0.5 group-hover:text-[#f5b520] transition-colors leading-tight">{cat.label}</div>
                    <div className="text-white/30 text-[9px] font-body mb-1.5">{cat.desc}</div>
                    <div className="text-[#f5b520] text-[9px] font-body font-bold">{cat.price}</div>
                  </Link>
                ))}
              </div>

              {/* Sub-links */}
              <div className="grid grid-cols-7 gap-3">
                {tourCategories.map((cat) => (
                  <div key={cat.href + "-links"} className="space-y-1">
                    {cat.links.map((link) => (
                      <Link key={link.href} href={link.href} onClick={() => setMegaOpen(false)}
                        className="flex items-center gap-1.5 text-white/40 hover:text-[#f5b520] font-body text-[10px] transition-colors group/link py-0.5">
                        <span className="w-1 h-1 rounded-full bg-[#f5b520]/20 group-hover/link:bg-[#f5b520] transition-colors shrink-0" />
                        {link.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>

              {/* Bottom */}
              <div className="mt-6 pt-5 border-t border-white/6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-5">
                  {[{ label: "📷 Gallery", href: "/gallery" }, { label: "ℹ️ About Us", href: "/about" }, { label: "📞 Contact", href: "/contact" }].map((l) => (
                    <Link key={l.href} href={l.href} onClick={() => setMegaOpen(false)}
                      className="text-white/40 hover:text-[#f5b520] font-body text-xs transition-colors">{l.label}</Link>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-white/25 text-xs font-body">
                  <span className="text-yellow-400">★★★★★</span> 4.9 · 500+ happy travellers
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      <div className={`fixed inset-0 z-[49] lg:hidden transition-all duration-400 ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="absolute inset-0 bg-[#050f1a]/70 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
        <div className={`absolute top-0 right-0 bottom-0 w-[85vw] max-w-sm bg-[#050f1a] border-l border-white/8 shadow-2xl overflow-y-auto transition-transform duration-400 ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}>

          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-white/8">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#f5b520]/40">
                <Image src="/images/logo/logo.jpeg" alt="logo" fill className="object-cover" />
              </div>
              <div>
                <div className="font-display font-bold text-white text-sm">Shanu Lanka Tours</div>
                <div className="text-[9px] font-body text-white/30 tracking-wider">Sri Lanka Safari Specialists</div>
              </div>
            </div>
            <button onClick={() => setMobileOpen(false)}
              className="w-9 h-9 rounded-xl bg-white/6 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/12 transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* CTAs */}
          <div className="p-4 space-y-2.5 border-b border-white/6">
            <Link href="/contact" className="btn-gold flex items-center justify-center gap-2 py-3.5 rounded-xl font-body font-bold text-sm" onClick={() => setMobileOpen(false)}>
              Book a Tour Now
            </Link>
            <a href="https://wa.me/94768026891" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 bg-[#25d366]/10 border border-[#25d366]/30 text-[#25d366] font-body font-bold rounded-xl text-sm hover:bg-[#25d366]/20 transition-all">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp Us
            </a>
          </div>

          {/* Tours */}
          <div className="py-3 px-4">
            <p className="text-[#f5b520] font-body text-[10px] font-bold uppercase tracking-[0.15em] mb-3 px-1">Tour Packages</p>
            {tourCategories.map((cat) => (
              <div key={cat.href} className="mb-0.5">
                <div className="flex items-center justify-between">
                  <Link href={cat.href} className="flex items-center gap-3 flex-1 py-2.5 group" onClick={() => setMobileOpen(false)}>
                    <span className={`w-9 h-9 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-base shrink-0 shadow-md`}>{cat.icon}</span>
                    <div>
                      <div className="font-body font-bold text-white text-sm group-hover:text-[#f5b520] transition-colors leading-tight">{cat.label}</div>
                      <div className="text-white/30 text-[10px] font-body">{cat.price}</div>
                    </div>
                  </Link>
                  <button onClick={() => setMobileExpanded(mobileExpanded === cat.href ? null : cat.href)}
                    className="p-2.5 text-white/25 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                    <ChevronDown size={14} className={`transition-transform duration-200 ${mobileExpanded === cat.href ? "rotate-180 text-[#f5b520]" : ""}`} />
                  </button>
                </div>
                {mobileExpanded === cat.href && (
                  <div className="ml-12 mb-2 space-y-0.5">
                    {cat.links.map((link) => (
                      <Link key={link.href} href={link.href}
                        className="flex items-center gap-2 py-2 px-3 text-white/45 hover:text-[#f5b520] font-body text-xs rounded-lg hover:bg-white/4 transition-all"
                        onClick={() => setMobileOpen(false)}>
                        <span className="w-1 h-1 rounded-full bg-[#f5b520]/30 shrink-0" />{link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Other links */}
          <div className="border-t border-white/6 py-2 px-5">
            {[{ label: "📷 Gallery", href: "/gallery" }, { label: "ℹ️ About", href: "/about" }, { label: "📞 Contact", href: "/contact" }].map((link) => (
              <Link key={link.href} href={link.href}
                className="flex items-center py-3 text-white/50 hover:text-[#f5b520] font-body text-sm transition-colors"
                onClick={() => setMobileOpen(false)}>{link.label}</Link>
            ))}
          </div>

          {/* Language */}
          <div className="border-t border-white/6 p-4">
            <p className="text-white/20 font-body text-[10px] uppercase tracking-wider mb-3">Language</p>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <button key={lang.code} onClick={() => translatePage(lang.code)}
                  className={`px-3 py-1.5 rounded-lg border font-body text-xs font-semibold transition-all ${currentLang.code === lang.code ? "border-[#f5b520]/50 bg-[#f5b520]/10 text-[#f5b520]" : "border-white/8 bg-white/4 text-white/40 hover:border-white/20 hover:text-white"}`}>
                  {lang.flag} {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="border-t border-white/6 p-4 bg-white/2">
            <a href="tel:+94768026891" className="flex items-center gap-2 text-white/40 hover:text-[#f5b520] font-body text-xs mb-2 transition-colors">
              <Phone size={11} className="text-[#f5b520]" /> +94 76 802 6891
            </a>
            <p className="text-white/20 font-body text-[10px]">No 63 Jayasiripura, Anuradhapura, Sri Lanka</p>
          </div>
        </div>
      </div>
    </>
  );
}
