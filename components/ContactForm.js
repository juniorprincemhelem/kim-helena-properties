"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Website inquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
    window.location.href = `mailto:kimhelenaestate@gmail.com?subject=${subject}&body=${body}`;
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
            className="bg-white border border-line px-4 py-3 text-sm focus-ring"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            className="bg-white border border-line px-4 py-3 text-sm focus-ring"
          />
        </div>
        <textarea
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you're looking for"
          rows={5}
          className="w-full bg-white border border-line px-4 py-3 text-sm focus-ring"
        />
        <button
          type="submit"
          className="bg-forest text-paper px-6 py-3 font-mono text-sm uppercase tracking-widest hover:bg-forest-dark transition-colors focus-ring"
        >
          Send message
        </button>
      </form>
      <p className="text-xs text-ink/50 mt-3">
        This opens your email app with your message pre-filled — nothing sends automatically.
      </p>
    </section>
  );
}