import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import { getById, formatPrice, properties } from "@/lib/mockData";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const property = getById(id);
  if (!property) return {};
  return { title: `${property.title} — KIM & HELENA Properties` };
}

const specRows = (property) => [
  ["Price", formatPrice(property.price)],
  ["Status", property.status],
  ["Bedrooms", property.bedrooms],
  ["Bathrooms", property.bathrooms],
  ["Interior", `${property.sqft.toLocaleString()} sqft`],
  ["Lot size", property.lot_sqft ? `${property.lot_sqft.toLocaleString()} sqft` : "—"],
  ["Year built", property.year_built],
  ["Type", property.property_type],
  ["MLS Lot #", property.lot_number],
];

export default async function PropertyPage({ params }) {
  const { id } = await params;
  const property = getById(id);
  if (!property) return notFound();

  return (
    <>
      <Header />
      <main className="bg-cream">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <Link
          href="/listings"
          className="inline-block font-mono text-xs uppercase tracking-widest text-forest hover:underline mb-6"
        >
          ← Back to listings
        </Link>
        <p className="font-mono text-xs uppercase tracking-widest text-brass mb-3">
          Lot {property.lot_number} · {property.status}
        </p>
        <h1 className="font-display text-4xl text-ink mb-2">{property.title}</h1>
        <p className="text-ink/60 mb-10">
          {property.address}, {property.city}, {property.state} {property.zip}
        </p>

        <div className="grid md:grid-cols-[1.5fr_1fr] gap-10">
          <div>
            <Gallery images={property.images} title={property.title} />
            <h2 className="font-display italic text-2xl text-ink mt-10 mb-3">Description</h2>
            <p className="text-ink/80 leading-relaxed max-w-2xl">{property.description}</p>
          </div>

          <aside className="bg-parchment border border-line p-6 h-fit">
            <p className="font-mono text-3xl text-forest mb-6">{formatPrice(property.price)}</p>
            <dl className="font-mono text-sm">
              {specRows(property).map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between py-2 border-b border-dashed border-line last:border-0"
                >
                  <dt className="text-ink/50 uppercase tracking-widest text-xs pt-0.5">{label}</dt>
                  <dd className="text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <a
              href={`mailto:kimhelenaestate@gmail.com?subject=Showing request: ${property.title}&body=Hi, I'd like to request a showing for ${property.address}, ${property.city} (Lot ${property.lot_number}).`}
              className="block w-full mt-6 bg-forest text-paper py-3 font-mono text-sm uppercase tracking-widest text-center hover:bg-forest-dark transition-colors focus-ring"
            >
              Request a showing
            </a>
          </aside>
        </div>
      </div>
      </main>
      <Footer />
    </>
  );
}