export default function Footer() {
  return (
    <footer id="about" className="bg-forest-dark text-paper">
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <p className="font-display text-2xl mb-3">KIM &amp; HELENA Properties</p>
          <p className="text-sm text-paper/60 leading-relaxed max-w-xs">
            Specialists in ultra-luxury property across Gangnam District, Seoul —
            transparent pricing, verified listings, no pressure.
          </p>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-paper/50">
          <p className="mb-3 text-paper">Office</p>
          <p className="leading-loose">
            125 Teheran-ro<br />
            Gangnam-gu, Seoul<br />
            South Korea
          </p>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-paper/50">
          <p className="mb-3 text-paper">Contact</p>
          <p className="leading-loose">
            kimhelenaestate@gmail.com
          </p>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <p className="max-w-6xl mx-auto px-6 py-4 text-xs text-paper/40 font-mono">
          © {new Date().getFullYear()} KIM &amp; HELENA Properties. All rights reserved.
        </p>
      </div>
    </footer>
  );
}