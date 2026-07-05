const testimonials = [
  {
    quote:
      "They walked us through the paperwork line by line. Nothing felt rushed, and nothing was hidden.",
    name: "M. Torres",
    location: "Buyer, Asheville NC",
  },
  {
    quote:
      "Sold our place in three weeks. The agent gave us a straight answer on pricing instead of just telling us what we wanted to hear.",
    name: "S. Okafor",
    location: "Seller, Baltimore MD",
  },
  {
    quote:
      "Found our rental in a weekend. The listing photos matched the actual unit, which shouldn't be rare but is.",
    name: "J. Lindqvist",
    location: "Renter, Traverse City MI",
  },
];

function initials(name) {
  return name
    .split(" ")
    .map((p) => p.replace(".", "")[0])
    .join("");
}

export default function Testimonials() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-brass mb-3">Client notes</p>
      <h2 className="font-display text-3xl md:text-4xl text-ink mb-12">What people tell us afterward</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <figure key={t.name} className="bg-white rounded-2xl border border-line p-6 flex flex-col">
            <blockquote className="text-ink/80 leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="flex items-center gap-3 mt-6 pt-6 border-t border-line">
              <span className="w-10 h-10 rounded-full bg-forest/10 text-forest font-mono text-sm flex items-center justify-center">
                {initials(t.name)}
              </span>
              <span className="text-sm">
                <span className="block text-ink font-medium">{t.name}</span>
                <span className="block text-ink/50 font-mono text-xs uppercase tracking-widest">
                  {t.location}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}