import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/mockData";

const statusColor = {
  "For Sale": "bg-forest text-paper",
  Pending: "bg-brass text-ink",
  Sold: "bg-ink/70 text-paper",
};

export default function PropertyCard({ property }) {
  return (
    <Link
      href={`/listings/${property.id}`}
      className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 focus-ring"
    >
      <div className="relative h-56 overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span
          className={`absolute top-3 left-3 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full ${
            statusColor[property.status] || "bg-ink text-paper"
          }`}
        >
          {property.status}
        </span>
        <span className="absolute top-3 right-3 font-mono text-[10px] text-paper bg-ink/50 px-2.5 py-1 rounded-full backdrop-blur-sm">
          Lot {property.lot_number}
        </span>
      </div>
      <div className="p-5">
        <p className="font-mono text-xl text-forest mb-1">{formatPrice(property.price)}</p>
        <p className="font-display text-lg text-ink leading-snug">{property.title}</p>
        <p className="text-sm text-ink/55 mt-1">
          {property.address}, {property.city}, {property.state}
        </p>
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-line text-xs font-mono text-ink/60 uppercase tracking-widest">
          <span>{property.bedrooms} Beds</span>
          <span>{property.bathrooms} Baths</span>
          <span>{property.sqft.toLocaleString()} sqft</span>
        </div>
      </div>
    </Link>
  );
}