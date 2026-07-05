const stats = [
  { value: "1,300+", label: "Homes recorded" },
  { value: "480+", label: "Properties sold" },
  { value: "17", label: "Years in business" },
  { value: "24", label: "Agents on staff" },
];

export default function StatsBar() {
  return (
    <section className="bg-forest text-paper">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="font-display text-4xl mb-1">{s.value}</p>
            <p className="font-mono text-xs uppercase tracking-widest text-paper/70">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}