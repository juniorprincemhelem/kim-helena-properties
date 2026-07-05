"use client";

import { useMemo, useState } from "react";
import PropertyCard from "@/components/PropertyCard";

export default function SearchFilters({ properties }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [type, setType] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");

  const statuses = ["All", ...new Set(properties.map((p) => p.status))];
  const types = ["All", ...new Set(properties.map((p) => p.property_type))];

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      const matchesQuery =
        query.trim() === "" ||
        `${p.title} ${p.address} ${p.city} ${p.state}`
          .toLowerCase()
          .includes(query.toLowerCase());
      const matchesStatus = status === "All" || p.status === status;
      const matchesType = type === "All" || p.property_type === type;
      const matchesPrice = maxPrice === "" || p.price <= Number(maxPrice);
      return matchesQuery && matchesStatus && matchesType && matchesPrice;
    });
  }, [properties, query, status, type, maxPrice]);

  return (
    <div>
      <div className="grid md:grid-cols-4 gap-3 mb-10 bg-parchment border border-line p-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search address or city"
          className="col-span-2 bg-paper border border-line px-3 py-2 text-sm font-body focus-ring"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="bg-paper border border-line px-3 py-2 text-sm font-mono focus-ring"
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s === "All" ? "Any status" : s}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="bg-paper border border-line px-3 py-2 text-sm font-mono focus-ring"
        >
          {types.map((t) => (
            <option key={t} value={t}>
              {t === "All" ? "Any type" : t}
            </option>
          ))}
        </select>
        <input
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="Max price"
          className="md:col-start-4 bg-paper border border-line px-3 py-2 text-sm font-mono focus-ring"
        />
      </div>

      <p className="font-mono text-xs uppercase tracking-widest text-ink/50 mb-6">
        {filtered.length} {filtered.length === 1 ? "entry" : "entries"} matching
      </p>

      {filtered.length === 0 ? (
        <p className="text-ink/60 border border-dashed border-line p-10 text-center">
          Nothing on the ledger matches that search. Try widening it.
        </p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {filtered.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}