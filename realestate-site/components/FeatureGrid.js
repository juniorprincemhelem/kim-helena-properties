import { Home, Handshake, KeyRound, ClipboardList } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Buy a home",
    desc: "Find the right property for your budget and neighborhood.",
  },
  {
    icon: Handshake,
    title: "Sell a property",
    desc: "Get a fair valuation and a plan to close quickly.",
  },
  {
    icon: KeyRound,
    title: "Rent a home",
    desc: "Browse rentals that fit your lifestyle and commute.",
  },
  {
    icon: ClipboardList,
    title: "Property management",
    desc: "We handle tenants, maintenance, and paperwork for you.",
  },
];

export default function FeatureGrid() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-10 items-start mb-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-brass mb-3">Our services</p>
          <h2 className="font-display text-3xl md:text-4xl text-ink">
            We make real estate simple, start to finish.
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="bg-white rounded-2xl p-6 border border-line hover:border-forest transition-colors"
          >
            <div className="w-11 h-11 rounded-lg bg-forest/10 text-forest flex items-center justify-center mb-4">
              <Icon size={22} />
            </div>
            <p className="font-display text-lg text-ink mb-1">{title}</p>
            <p className="text-sm text-ink/60 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}