"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import EvaluationModal from "@/components/EvaluationModal";
import PropertyCard from "@/components/PropertyCard";
import FeatureGrid from "@/components/FeatureGrid";
import StatsBar from "@/components/StatsBar";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";
import { getFeatured } from "@/lib/mockData";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [isEvaluationOpen, setIsEvaluationOpen] = useState(false);
  const [evaluationStatus, setEvaluationStatus] = useState(null);
  const featured = getFeatured();

  function openBookingModal() {
    setIsBookingOpen(true);
    setBookingSuccess(false);
  }

  function closeBookingModal() {
    setIsBookingOpen(false);
    setBookingSuccess(false);
  }

  function handleBookingSubmit(data) {
    setBookingSuccess(true);
  }

  function openEvaluationModal() {
    setIsEvaluationOpen(true);
    setEvaluationStatus(null);
  }

  function closeEvaluationModal() {
    setIsEvaluationOpen(false);
    setEvaluationStatus(null);
  }

  async function handleEvaluationSubmit(data) {
    const response = await fetch("/api/evaluation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    if (!response.ok) {
      setEvaluationStatus({ type: "error", message: result.error || "Unable to submit your request." });
      return;
    }

    setEvaluationStatus({ type: "success", message: "Your evaluation request has been received. Our team will contact you shortly." });
  }

  return (
    <>
      <Header onBookingOpen={openBookingModal} />
      <main className="bg-cream">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-brass mb-4">
              Find your perfect space
            </p>
            <h1 className="font-display text-5xl md:text-6xl leading-[1.05] text-ink">
              Find a better <em className="text-forest not-italic">place to live.</em>
            </h1>
            <p className="mt-6 text-ink/70 max-w-md text-lg">
              Ultra-luxury properties across Gangnam District, Seoul. Honest pricing,
              and an agent who picks up the phone.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/listings"
                className="bg-forest text-paper px-6 py-3 font-mono text-sm uppercase tracking-widest hover:bg-forest-dark transition-colors focus-ring"
              >
                Explore properties
              </Link>

              <button
                type="button"
                onClick={openBookingModal}
                className="border border-ink/30 px-6 py-3 font-mono text-sm uppercase tracking-widest hover:border-ink transition-colors focus-ring"
              >
                Book a consultation
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="relative h-96 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200"
                alt="Modern home exterior at dusk"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 sm:left-auto sm:right-auto sm:-bottom-8 sm:-left-8 bg-forest text-paper rounded-xl p-6 shadow-xl sm:max-w-xs">
              <p className="font-display text-lg mb-3">Why choose us</p>
              <ul className="space-y-2 text-sm">
                {["Verified listings only", "Transparent pricing", "Local market experts", "No pressure, ever"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-brass shrink-0" />
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </section>

        <FeatureGrid />

        {/* Featured listings */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-brass mb-3">Best deals</p>
              <h2 className="font-display text-3xl md:text-4xl text-ink">Featured properties</h2>
            </div>
            <Link
              href="/listings"
              className="hidden sm:block font-mono text-xs uppercase tracking-widest text-forest hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </section>

        <BookingModal
          visible={isBookingOpen}
          onClose={closeBookingModal}
          onSubmit={handleBookingSubmit}
          success={bookingSuccess}
        />
        <EvaluationModal
          visible={isEvaluationOpen}
          onClose={closeEvaluationModal}
          onSubmit={handleEvaluationSubmit}
          status={evaluationStatus}
        />
          <StatsBar />

          {/* Meet the Founder */}
          <section className="w-full bg-[#F0EAE1] py-20 px-6">
            <div className="text-center max-w-3xl mx-auto mb-8">
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-brass mb-3">THE FOUNDERSHIP</p>
              <h2 className="font-display text-3xl md:text-4xl text-ink">A vision for premium living.</h2>
              <p className="text-stone-600 max-w-2xl mx-auto text-center mt-4 mb-12 text-base leading-relaxed">
                Helena established a boutique approach blending editorial marketing and local market expertise — curating exceptional listings
                and concierge-level service that places client privacy and tailored strategy first.
              </p>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start px-6 py-12">
              <div className="flex flex-col space-y-4">
                <div className="relative w-full aspect-[4/5] bg-stone-200 rounded-[2rem] overflow-hidden">
                  <Image src="/team/helena-kim.png" alt="Helena Kim" fill className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-display text-xl text-ink">Helena Kim</p>
                  <p className="font-mono text-sm text-ink/60">Founder & Principal Owner</p>
                </div>
              </div>

              <div className="flex flex-col space-y-4">
                <div className="relative w-full aspect-[4/5] bg-stone-200 rounded-[2rem] overflow-hidden">
                  <Image src="/team/kim-minjae.png" alt="Kim Min-jae" fill className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-display text-xl text-ink">Kim Min-jae</p>
                  <p className="font-mono text-sm text-ink/60">Managing Partner</p>
                </div>
              </div>
            </div>
          </section>
        <Testimonials />
        <FAQ />

        <ContactForm />

        {/* CTA banner */}
        <section className="max-w-6xl mx-auto px-6 pb-20">
          <div className="bg-forest rounded-2xl grid md:grid-cols-2 items-center overflow-hidden">
            <div className="p-10 md:p-14 text-paper">
              <h2 className="font-display text-3xl md:text-4xl mb-4">Sell your property the smart way.</h2>
              <p className="text-paper/75 mb-8 max-w-sm">
                Free valuation, professional photography, and a marketing plan built around
                your timeline — not ours.
              </p>

              <button
                type="button"
                onClick={openEvaluationModal}
                className="inline-block bg-brass text-ink px-6 py-3 font-mono text-sm uppercase tracking-widest hover:bg-brass-light transition-colors focus-ring"
              >
                Get a free evaluation
              </button>
            </div>
            <div className="relative h-64 md:h-full">
              <Image
                src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200"
                alt="Bright modern living room"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}