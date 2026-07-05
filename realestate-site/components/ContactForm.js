"use client";

import { useState } from "react";

function sanitizeInput(value) {
  return String(value ?? "").replace(/<[^>]*>/g, "").trim();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const sanitizedName = sanitizeInput(name);
    const sanitizedEmail = sanitizeInput(email);
    const sanitizedMessage = sanitizeInput(message);

    if (!sanitizedName || sanitizedName.length < 2) {
      setStatus({ type: "error", message: "Please enter a valid name." });
      return;
    }

    if (!isValidEmail(sanitizedEmail)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }

    if (!sanitizedMessage || sanitizedMessage.length < 10) {
      setStatus({ type: "error", message: "Please provide a more detailed message." });
      return;
    }

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: sanitizedName, email: sanitizedEmail, message: sanitizedMessage }),
    });

    const result = await response.json();

    if (!response.ok) {
      setStatus({ type: "error", message: result.error || "Unable to submit your message." });
      return;
    }

    setStatus({ type: "success", message: "Your message has been received. We will respond within 24 business hours." });
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <section id="contact" className="max-w-3xl mx-auto px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-brass mb-3">Get in touch</p>
      <h2 className="font-display text-3xl md:text-4xl text-ink mb-8">Send us a message</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="bg-white border border-stone-300 px-4 py-3 text-sm focus-ring"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            className="bg-white border border-stone-300 px-4 py-3 text-sm focus-ring"
          />
        </div>
        <textarea
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you're looking for"
          rows={5}
          className="w-full bg-white border border-stone-300 px-4 py-3 text-sm focus-ring"
        />
        <button
          type="submit"
          className="bg-forest text-paper px-6 py-3 font-mono text-sm uppercase tracking-widest hover:bg-forest-dark transition-colors focus-ring"
        >
          Send message
        </button>
      </form>
      {status ? (
        <p className={`text-sm mt-3 ${status.type === "success" ? "text-forest" : "text-red-700"}`}>
          {status.message}
        </p>
      ) : null}
      <p className="text-xs text-ink/50 mt-3">
        Our team will review your details and respond within 24 business hours.
      </p>
    </section>
  );
}
