'use client';

import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, CheckCircle, ChevronDown, Send, MessageCircle, Star, Users, Shield, Zap } from 'lucide-react';
import { useState } from 'react';

/* ─── Data ─────────────────────────────────────────────────── */

const contactCards = [
  {
    icon: Phone,
    title: 'Phone & WhatsApp',
    value: '+94 76 802 6891',
    cta: 'Call Now',
    href: 'tel:+94768026891',
    accent: 'from-[#25d366] to-[#128C7E]',
    border: '#25d366',
  },
  {
    icon: Mail,
    title: 'Email Us',
    value: 'psirisena1@gmail.com',
    cta: 'Send Email',
    href: 'mailto:psirisena1@gmail.com',
    accent: 'from-[#f5b520] to-[#e8870c]',
    border: '#f5b520',
  },
  {
    icon: MapPin,
    title: 'Our Office',
    value: 'No 63 Jayasiripura, Anuradhapura, Sri Lanka',
    cta: null,
    href: null,
    accent: 'from-[#00a86b] to-[#0ab5a0]',
    border: '#00a86b',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    value: 'Mon–Sat: 8:00 AM – 7:00 PM\nSun: 9:00 AM – 5:00 PM',
    cta: null,
    href: null,
    accent: 'from-[#0ab5a0] to-[#00a86b]',
    border: '#0ab5a0',
  },
];

const trustStats = [
  { icon: Users, value: '500+', label: 'Happy Travellers' },
  { icon: Star, value: '4.9★', label: 'Google Rating' },
  { icon: Shield, value: '10+', label: 'Years Experience' },
  { icon: Zap, value: '< 4h', label: 'Response Time' },
];

const whyUs = [
  'Fully licensed Sri Lanka Tourism Board operator',
  'Expert bilingual guides with 10+ years experience',
  'Free itinerary planning — no commitment required',
];

const faqs = [
  {
    q: 'How do I confirm my booking?',
    a: "Once you submit the inquiry form, we'll reply within 2–4 hours with a detailed itinerary and a pro-forma invoice. A 30% deposit secures your dates; the balance is paid on arrival.",
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept bank transfers (USD, EUR, GBP), PayPal, Wise, and cash on arrival (LKR & USD). All quoted prices are in USD for international guests.',
  },
  {
    q: 'What is your cancellation policy?',
    a: "Cancellations made 14+ days before departure receive a full refund. 7–13 days: 50% refund. Within 7 days: non-refundable but we'll happily reschedule to a later date.",
  },
  {
    q: 'Do your guides speak English?',
    a: 'Yes — all our guides are fluent in English. We also have guides who speak German, French, and Italian available on request.',
  },
  {
    q: 'Can you build a completely custom tour?',
    a: "Absolutely. Custom itineraries are our speciality. Tell us your dates, interests (wildlife, culture, beaches, adventure), and budget — we'll craft a bespoke tour just for you.",
  },
];

/* ─── Component ─────────────────────────────────────────────── */

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', tourType: '',
    dates: '', people: '', message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    'w-full px-4 py-3.5 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-white/30 font-body text-sm focus:outline-none focus:border-[#f5b520] focus:ring-1 focus:ring-[#f5b520]/30 transition-all duration-200';
  const labelClass = 'block text-white/50 font-body text-[10px] font-bold mb-2 uppercase tracking-widest';

  return (
    <>
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative h-[58vh] flex items-end overflow-hidden">
        <Image
          src="/images/MinneriyaSafari.jpg"
          alt="Contact Shanulanka Tours - Minneriya Safari"
          fill
          className="object-cover hero-kenburns"
          priority
        />
        {/* Multi-layer overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050f1a] via-[#050f1a]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050f1a]/60 via-transparent to-transparent" />
        <div className="texture-overlay absolute inset-0" />

        {/* Decorative orbs */}
        <div className="absolute top-12 right-20 w-72 h-72 rounded-full bg-[#f5b520]/10 blur-[90px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-96 h-48 rounded-full bg-[#00a86b]/10 blur-[80px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-[#f5b520]/30 text-[#f5b520] text-xs font-body tracking-widest uppercase mb-5">
            💬 Get in Touch
          </div>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
            Plan Your{' '}
            <span className="gradient-text italic">Sri Lanka Trip</span>
          </h1>
          <p className="text-white/65 font-body text-lg max-w-xl mb-8">
            Ready to explore Sri Lanka? We&apos;d love to plan your perfect adventure — from Wilpattu safaris to grand round tours.
          </p>

          {/* Inline trust chips */}
          <div className="flex flex-wrap gap-3">
            {['✓ Free Planning', '✓ No Commitment', '✓ Reply in 4h', '✓ Licensed Operator'].map((t) => (
              <span key={t} className="inline-flex items-center px-3 py-1 rounded-full glass border border-white/15 text-white/75 font-body text-xs">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-[#f5b520]" />
          <ChevronDown size={14} className="text-[#f5b520] animate-bounce" />
        </div>
      </section>

      {/* ═══════════════════ TRUST BAR ═══════════════════ */}
      <section className="bg-gradient-to-r from-[#f5b520] via-[#e8870c] to-[#f5b520] py-6 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle, #050f1a 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center relative z-10">
          {trustStats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="group">
              <div className="w-9 h-9 rounded-full bg-[#050f1a]/15 flex items-center justify-center mx-auto mb-1.5 group-hover:scale-110 transition-transform duration-300">
                <Icon size={16} className="text-[#050f1a]" />
              </div>
              <div className="font-display text-3xl font-bold text-[#050f1a] leading-none">{value}</div>
              <div className="text-[#050f1a]/70 font-body text-xs font-semibold mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ MAIN CONTENT ═══════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-16">

          {/* ── Left: Info column ── */}
          <div className="lg:col-span-2 space-y-10">

            {/* Heading */}
            <div>
              <div className="section-stripe !mx-0 mb-4" />
              <p className="text-[#00a86b] font-accent italic text-lg mb-2">Contact Details</p>
              <h2 className="font-display text-4xl font-bold text-[#050f1a] leading-tight">
                We&apos;re Here<br />to Help You
              </h2>
            </div>

            {/* Contact cards */}
            <div className="space-y-3">
              {contactCards.map((card) => (
                <div
                  key={card.title}
                  className="group flex items-start gap-4 p-5 rounded-2xl border border-transparent hover:border-gray-100 bg-[#f4eddf]/40 hover:bg-[#f4eddf]/80 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Coloured left accent bar */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl opacity-70 group-hover:opacity-100 transition-opacity"
                    style={{ background: `linear-gradient(180deg, ${card.border}, ${card.border}88)` }}
                  />

                  {/* Icon */}
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${card.accent} flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300`}>
                    <card.icon size={18} className="text-white" />
                  </div>

                  {/* Text */}
                  <div className="min-w-0 flex-1">
                    <div className="font-body font-bold text-[#050f1a] text-sm mb-1">{card.title}</div>
                    {card.value.split('\n').map((line) => (
                      <p key={line} className="text-gray-500 font-body text-sm leading-snug">{line}</p>
                    ))}
                    {card.href && card.cta && (
                      <a
                        href={card.href}
                        className="inline-flex items-center gap-1 mt-2 text-[#e8870c] font-body font-bold text-xs hover:gap-2 transition-all duration-200"
                      >
                        {card.cta} →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/94768026891?text=Hello%20Shanulanka%20Tours!%20I%27m%20interested%20in%20booking%20a%20tour."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-[#25d366] to-[#128C7E] text-white font-body font-bold rounded-2xl hover:opacity-95 transition-all shadow-lg shadow-green-500/25 hover:shadow-green-500/45 hover:-translate-y-1 relative overflow-hidden group"
            >
              {/* Pulse ring */}
              <span className="absolute inset-0 rounded-2xl ring-2 ring-[#25d366] ring-offset-2 ring-offset-white opacity-0 group-hover:opacity-40 transition-opacity" />
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp Now
            </a>

            {/* Why book with us */}
            <div className="pt-2">
              <p className="font-body text-xs font-bold text-[#050f1a] uppercase tracking-widest mb-4">Why Book With Us</p>
              <ul className="space-y-3">
                {whyUs.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-body text-sm text-gray-600">
                    <span className="w-5 h-5 rounded-full bg-[#00a86b]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle size={12} className="text-[#00a86b]" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Right: Dark form card ── */}
          <div className="lg:col-span-3">
            <div className="bg-[#050f1a] rounded-3xl overflow-hidden relative shadow-2xl shadow-[#050f1a]/40">
              {/* Top animated gold border */}
              <div className="h-1 bg-gradient-to-r from-[#f5b520] via-[#00a86b] to-[#f5b520] bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite]" />

              {/* Decorative dot pattern */}
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{ backgroundImage: 'radial-gradient(circle, #f5b520 1px, transparent 1px)', backgroundSize: '28px 28px' }}
              />
              {/* Soft glow */}
              <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#f5b520]/5 blur-[100px] pointer-events-none" />

              <div className="relative z-10 p-8 md:p-10">
                {submitted ? (
                  <div className="text-center py-12 flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00a86b] to-[#0ab5a0] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-500/30">
                      <CheckCircle size={36} className="text-white" />
                    </div>
                    <h3 className="font-display text-3xl font-bold text-white mb-3">
                      Thanks, {form.name}!
                    </h3>
                    <p className="text-white/55 font-body max-w-sm leading-relaxed mb-8">
                      We&apos;ve received your inquiry and will get back to you within 2–4 hours. For the fastest response, message us directly on WhatsApp.
                    </p>
                    <a
                      href="https://wa.me/94768026891"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold px-8 py-3.5 rounded-2xl font-body font-bold text-sm flex items-center gap-2"
                    >
                      <MessageCircle size={16} /> Open WhatsApp
                    </a>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
                        Book Your Tour
                      </h3>
                      <p className="text-white/45 font-body text-sm">
                        Fill in the details below and we&apos;ll craft your personalised itinerary.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Name + Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={labelClass}>Full Name *</label>
                          <input
                            type="text" name="name" value={form.name} onChange={handleChange}
                            required placeholder="Your name" className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Email Address *</label>
                          <input
                            type="email" name="email" value={form.email} onChange={handleChange}
                            required placeholder="your@email.com" className={inputClass}
                          />
                        </div>
                      </div>

                      {/* Phone + Guests */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={labelClass}>Phone / WhatsApp</label>
                          <input
                            type="tel" name="phone" value={form.phone} onChange={handleChange}
                            placeholder="+1 234 567 890" className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>No. of Guests</label>
                          <input
                            type="number" name="people" value={form.people} onChange={handleChange}
                            min="1" placeholder="2" className={inputClass}
                          />
                        </div>
                      </div>

                      {/* Tour */}
                      <div>
                        <label className={labelClass}>Tour Interest *</label>
                        <select
                          name="tourType" value={form.tourType} onChange={handleChange}
                          required className={`${inputClass} appearance-none cursor-pointer`}
                        >
                          <option value="" className="bg-[#0d1f33]">Select a tour…</option>
                          <option value="wilpattu-1day" className="bg-[#0d1f33]">1 Day Wilpattu Safari</option>
                          <option value="wilpattu-2day" className="bg-[#0d1f33]">2 Days Wilpattu Safari</option>
                          <option value="wilpattu-3day" className="bg-[#0d1f33]">3 Days Wilpattu & Anuradhapura</option>
                          <option value="round-4day" className="bg-[#0d1f33]">4 Days Round Tour</option>
                          <option value="round-5day" className="bg-[#0d1f33]">5 Days Round Tour</option>
                          <option value="round-7day" className="bg-[#0d1f33]">7 Days Classic Round Tour</option>
                          <option value="round-10day" className="bg-[#0d1f33]">10 Days Grand Round Tour</option>
                          <option value="custom" className="bg-[#0d1f33]">Custom / Tailor-Made Tour</option>
                        </select>
                      </div>

                      {/* Dates */}
                      <div>
                        <label className={labelClass}>Preferred Travel Dates</label>
                        <input
                          type="text" name="dates" value={form.dates} onChange={handleChange}
                          placeholder="e.g. 15 July – 22 July 2026" className={inputClass}
                        />
                      </div>

                      {/* Message */}
                      <div>
                        <label className={labelClass}>Message / Special Requests</label>
                        <textarea
                          name="message" value={form.message} onChange={handleChange}
                          rows={4}
                          placeholder="Tell us about your dream trip — wildlife interests, accommodation style, special requirements…"
                          className={`${inputClass} resize-none`}
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn-gold w-full py-4 rounded-2xl font-body font-bold text-base flex items-center justify-center gap-2"
                      >
                        <Send size={16} /> Send Inquiry ✦
                      </button>

                      <p className="text-center text-white/30 font-body text-xs">
                        We typically respond within 2–4 hours · No commitment required
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ MAP ═══════════════════ */}
      <section className="bg-[#f4eddf] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="section-stripe" />
            <p className="text-[#e8870c] font-accent italic text-lg mb-2">Find Us</p>
            <h2 className="font-display text-3xl font-bold text-[#050f1a]">Our Location</h2>
            <p className="text-gray-500 font-body text-sm mt-2">Based in Anuradhapura — the gateway to Wilpattu National Park</p>
          </div>
          <div className="map-wrap w-full overflow-hidden" style={{ height: '420px' }}>
            <iframe
              title="Shanulanka Tours Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.48773478085!2d80.33146!3d8.3114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afca4e0e09a3e2d%3A0x3e3e3e3e3e3e3e3e!2sAnuradhapura%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk"
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════ FAQ ═══════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="section-stripe" />
            <p className="text-[#00a86b] font-accent italic text-lg mb-2">Common Questions</p>
            <h2 className="font-display text-4xl font-bold text-[#050f1a]">FAQ</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  openFaq === i
                    ? 'border-[#f5b520]/40 bg-[#fef9f0] shadow-md'
                    : 'border-gray-100 bg-[#f4eddf]/30 hover:border-gray-200'
                }`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={openFaq === i}
                >
                  <span className="font-body font-bold text-[#050f1a] text-sm md:text-base">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-[#f5b520] transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    openFaq === i ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="px-6 pb-6 text-gray-500 font-body text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ BOTTOM CTA ═══════════════════ */}
      <section className="py-20 bg-[#050f1a] relative overflow-hidden">
        <div className="texture-overlay absolute inset-0" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f5b520] to-transparent" />
        <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-[#00a86b]/40 to-transparent" />
        <div className="absolute top-10 left-1/4 w-72 h-72 rounded-full bg-[#f5b520]/6 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-72 h-72 rounded-full bg-[#00a86b]/6 blur-[100px] pointer-events-none" />

        <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
          <div className="section-stripe" />
          <p className="text-[#f5b520] font-accent italic text-xl mb-3">Still Have Questions?</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
            Let&apos;s Chat on{' '}
            <span className="gradient-text-emerald italic">WhatsApp</span>
          </h2>
          <p className="text-white/50 font-body mb-10 max-w-md mx-auto leading-relaxed">
            Our team is available 7 days a week. Drop us a message and we&apos;ll get back to you in minutes.
          </p>
          <a
            href="https://wa.me/94768026891?text=Hello%20Shanulanka%20Tours!%20I%20have%20a%20question."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-[#25d366] to-[#128C7E] text-white font-body font-bold rounded-full text-base shadow-xl shadow-green-900/40 hover:shadow-green-600/50 hover:-translate-y-1 transition-all duration-300"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Message Us on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
