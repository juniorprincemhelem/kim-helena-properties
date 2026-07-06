import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchFilters from "@/components/SearchFilters";
import { properties } from "@/lib/mockData";

export const metadata = {
  title: "Listings — KIM & HELENA Properties",
};

export default function ListingsPage() {
  return (
    <>
      <Header />
      <main className="bg-[#F0EAE1] text-ink">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <Link href="/" className="inline-block font-mono text-xs uppercase tracking-widest text-forest hover:underline mb-6">
            ← Back to home
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-brass mb-3">The full ledger</p>
          <h1 className="font-display text-4xl text-ink mb-10">Every property currently on record</h1>
          <SearchFilters properties={properties} />
        </div>
      </main>
      <Footer />
    </>
  );
}
