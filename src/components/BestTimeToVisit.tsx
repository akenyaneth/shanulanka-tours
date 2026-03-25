import Link from "next/link";

const months = [
  { m: "Jan", wilpattu: 5, minneriya: 2, trinco: 2, label: "Jan" },
  { m: "Feb", wilpattu: 5, minneriya: 2, trinco: 3, label: "Feb" },
  { m: "Mar", wilpattu: 5, minneriya: 3, trinco: 4, label: "Mar" },
  { m: "Apr", wilpattu: 4, minneriya: 3, trinco: 5, label: "Apr" },
  { m: "May", wilpattu: 3, minneriya: 4, trinco: 5, label: "May" },
  { m: "Jun", wilpattu: 3, minneriya: 5, trinco: 4, label: "Jun" },
  { m: "Jul", wilpattu: 2, minneriya: 5, trinco: 3, label: "Jul" },
  { m: "Aug", wilpattu: 2, minneriya: 5, trinco: 3, label: "Aug" },
  { m: "Sep", wilpattu: 3, minneriya: 4, trinco: 2, label: "Sep" },
  { m: "Oct", wilpattu: 4, minneriya: 3, trinco: 2, label: "Oct" },
  { m: "Nov", wilpattu: 5, minneriya: 2, trinco: 2, label: "Nov" },
  { m: "Dec", wilpattu: 5, minneriya: 2, trinco: 2, label: "Dec" },
];

const seasons = [
  {
    icon: "🐆",
    title: "Wilpattu Safari",
    best: "Nov – Apr",
    desc: "Dry season brings wildlife to waterholes. Leopard sightings are highest Jan–Mar when vegetation thins.",
    href: "/tours/wilpattu",
    color: "from-[#f5b520] to-[#e8870c]",
  },
  {
    icon: "🐘",
    title: "Minneriya Elephants",
    best: "Jun – Oct",
    desc: "The Gathering — hundreds of elephants converge on the Minneriya tank as water levels drop in dry season.",
    href: "/tours/minneriya",
    color: "from-[#00a86b] to-[#0ab5a0]",
  },
  {
    icon: "🌊",
    title: "Trincomalee & Whales",
    best: "Mar – Sep",
    desc: "Blue whale season peaks Apr–May. Calm seas make Nilaveli beach and Pigeon Island snorkelling perfect.",
    href: "/tours/trincomalee",
    color: "from-[#0ab5a0] to-[#3b82f6]",
  },
  {
    icon: "🏛️",
    title: "Cultural & Round Tours",
    best: "Year-round",
    desc: "Anuradhapura, Sigiriya and the cultural triangle can be visited any time. Nov–Apr is most comfortable.",
    href: "/tours/round-tours",
    color: "from-[#d4521a] to-[#e8870c]",
  },
];

function RatingBar({ value }: { value: number }) {
  const colors = ["bg-red-400", "bg-orange-400", "bg-yellow-400", "bg-lime-400", "bg-emerald-500"];
  return (
    <div className="flex gap-0.5 mt-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`h-2 flex-1 rounded-sm transition-all ${i <= value ? colors[value - 1] : "bg-white/10"}`}
        />
      ))}
    </div>
  );
}

export default function BestTimeToVisit() {
  return (
    <section className="py-24 bg-[#050f1a] relative overflow-hidden">
      <div className="texture-overlay absolute inset-0" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#f5b520]/40 to-transparent" />
      <div className="absolute top-20 left-0 w-96 h-96 rounded-full bg-[#f5b520]/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 rounded-full bg-[#00a86b]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="section-stripe" />
          <p className="text-[#f5b520] font-accent italic text-lg mb-2">Plan Your Visit</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Best Time to Visit <span className="gradient-text italic">Sri Lanka</span>
          </h2>
          <p className="text-white/50 font-body max-w-xl mx-auto text-sm leading-relaxed">
            Sri Lanka is a year-round destination — but each season has its magic. Here&apos;s when to visit for your ideal experience.
          </p>
        </div>

        {/* Season cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {seasons.map((s) => (
            <a
              key={s.title}
              href={s.href}
              className="group block bg-white/5 border border-white/8 rounded-2xl p-6 hover:border-[#f5b520]/30 hover:-translate-y-2 transition-all duration-400"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-4 text-xl group-hover:scale-110 transition-transform duration-300`}>
                {s.icon}
              </div>
              <h3 className="font-display text-white font-bold text-base mb-1 group-hover:text-[#f5b520] transition-colors">
                {s.title}
              </h3>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f5b520]/10 border border-[#f5b520]/20 mb-3">
                <span className="text-[#f5b520] text-[10px] font-body font-bold tracking-wider uppercase">Best: {s.best}</span>
              </div>
              <p className="text-white/50 font-body text-xs leading-relaxed">{s.desc}</p>
            </a>
          ))}
        </div>

        {/* Monthly chart */}
        <div className="bg-white/4 border border-white/8 rounded-3xl p-8">
          <h3 className="font-display text-xl font-bold text-white mb-2 text-center">Monthly Conditions</h3>
          <p className="text-white/40 font-body text-xs text-center mb-8">Rating 1 (low) → 5 (peak season)</p>

          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              {/* Month headers */}
              <div className="grid grid-cols-12 gap-2 mb-4">
                {months.map((m) => (
                  <div key={m.m} className="text-center text-white/50 font-body text-[10px] font-bold uppercase tracking-wider">
                    {m.m}
                  </div>
                ))}
              </div>

              {/* Wilpattu row */}
              <div className="grid grid-cols-12 gap-2 mb-4 items-center">
                {months.map((m) => (
                  <div key={m.m}>
                    <RatingBar value={m.wilpattu} />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 mb-6">
                <span className="text-lg">🐆</span>
                <span className="text-white/60 font-body text-xs">Wilpattu Leopard Safari</span>
                <span className="ml-auto text-[#f5b520] font-body text-xs font-bold">Peak: Nov – Apr</span>
              </div>

              {/* Minneriya row */}
              <div className="grid grid-cols-12 gap-2 mb-4 items-center">
                {months.map((m) => (
                  <div key={m.m}>
                    <RatingBar value={m.minneriya} />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 mb-6">
                <span className="text-lg">🐘</span>
                <span className="text-white/60 font-body text-xs">Minneriya Elephant Gathering</span>
                <span className="ml-auto text-[#00a86b] font-body text-xs font-bold">Peak: Jun – Oct</span>
              </div>

              {/* Trincomalee row */}
              <div className="grid grid-cols-12 gap-2 mb-4 items-center">
                {months.map((m) => (
                  <div key={m.m}>
                    <RatingBar value={m.trinco} />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">🌊</span>
                <span className="text-white/60 font-body text-xs">Trincomalee Beach & Whales</span>
                <span className="ml-auto text-[#0ab5a0] font-body text-xs font-bold">Peak: Mar – Sep</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-white/40 font-body text-sm mb-4">Not sure when to go? Tell us your dates and we&apos;ll recommend the best tour.</p>
          <Link
            href="/contact"
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-full font-body font-bold"
          >
            Ask Us About Best Time →
          </Link>
        </div>
      </div>
    </section>
  );
}
