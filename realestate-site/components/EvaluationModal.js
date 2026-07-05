"use client";

import { useState } from "react";

function sanitizeInput(value) {
  return String(value ?? "").replace(/<[^>]*>/g, "").trim();
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value) {
  return /^[0-9()+\-\s]{7,25}$/.test(value);
}

export default function EvaluationModal({ visible, onClose, onSubmit, status }) {
  if (!visible) return null;

  const [localError, setLocalError] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    setLocalError(null);
    const formData = new FormData(event.currentTarget);
    const name = sanitizeInput(formData.get("name"));
    const address = sanitizeInput(formData.get("address"));
    const contact = sanitizeInput(formData.get("contact"));

    if (!name || name.length < 2) {
      setLocalError("Please enter a valid name.");
      return;
    }

    if (!address || address.length < 5) {
      setLocalError("Please enter a valid property address.");
      return;
    }

    if (!contact || (!isValidEmail(contact) && !isValidPhone(contact))) {
      setLocalError("Please enter a valid email address or phone number.");
      return;
    }

    onSubmit({ name, address, contact });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4 py-8">
      <div className="relative w-full max-w-2xl rounded-[2rem] bg-[#F0EAE1] p-8 shadow-2xl ring-1 ring-black/10">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white/90 text-ink shadow-sm transition hover:bg-white focus-ring"
          aria-label="Close evaluation form"
        >
          ✕
        </button>

        <div className="mb-8">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#5B542E] mb-3">
            Complimentary service
          </p>
          <h2 className="font-display text-3xl text-[#23221D] sm:text-4xl">
            Request a free property evaluation
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#4A4A35]">
            Share your details and we’ll connect you with a premium Seoul specialist for a private market consultation.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {localError ? (
            <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {localError}
            </div>
          ) : null}
          {status ? (
            <div
              className={`rounded-3xl border px-4 py-3 text-sm ${
                status.type === "success"
                  ? "border-forest/20 bg-forest/5 text-forest"
                  : "border-red-200 bg-red-50 text-red-800"
              }`}
            >
              {status.message}
            </div>
          ) : null}
          <div>
            <label className="block text-sm font-semibold text-[#3C3C2F]">Full Name</label>
            <input
              name="name"
              required
              className="mt-3 w-full rounded-3xl border border-[#5B542E] bg-[#F7F1EA] px-4 py-3 text-sm text-[#23221D] outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#3C3C2F]">Property Address</label>
            <input
              name="address"
              required
              className="mt-3 w-full rounded-3xl border border-[#5B542E] bg-[#F7F1EA] px-4 py-3 text-sm text-[#23221D] outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#3C3C2F]">Phone Number / Email</label>
            <input
              name="contact"
              type="text"
              required
              className="mt-3 w-full rounded-3xl border border-[#5B542E] bg-[#F7F1EA] px-4 py-3 text-sm text-[#23221D] outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-[#5B542E] px-7 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-paper transition hover:bg-[#49472c] focus-ring"
          >
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
}
