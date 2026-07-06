"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header({ onBookingOpen }) {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/listings", label: "Listings" },
    { href: "/#about", label: "About" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <header className="border-b border-line bg-paper/95 backdrop-blur sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
        <Link href="/" className="flex flex-col leading-none focus-ring rounded-sm">
          <span className="font-display text-2xl text-forest tracking-tight">KIM &amp; HELENA</span>
          <span className="font-mono text-[10px] text-brass tracking-[0.3em] uppercase">Properties</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-ink">
          <Link
            href="/"
            className="hover:text-forest transition-all duration-200 active:scale-95 active:text-opacity-70 focus-ring rounded-sm"
          >
            Home
          </Link>
          <Link
            href="/listings"
            className="hover:text-forest transition-all duration-200 active:scale-95 active:text-opacity-70 focus-ring rounded-sm"
          >
            Listings
          </Link>
          <Link
            href="/#about"
            className="hover:text-forest transition-all duration-200 active:scale-95 active:text-opacity-70 focus-ring rounded-sm"
          >
            About
          </Link>
          <Link
            href="/#contact"
            className="hover:text-forest transition-all duration-200 active:scale-95 active:text-opacity-70 focus-ring rounded-sm"
          >
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBookingOpen}
            className="hidden sm:inline-block bg-brass text-ink px-5 py-2.5 font-mono text-xs uppercase tracking-widest hover:bg-brass-dark hover:text-paper transition-all duration-200 active:scale-95 active:text-opacity-70 focus-ring"
          >
            Schedule a visit
          </button>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-ink focus-ring"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-line bg-paper px-6 py-4 flex flex-col gap-4 font-mono text-sm uppercase tracking-widest text-ink">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2 hover:text-forest transition-colors focus-ring rounded-sm"
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onBookingOpen?.();
            }}
            className="mt-2 bg-brass text-ink px-5 py-3 text-center font-mono text-sm uppercase tracking-widest hover:bg-brass-dark hover:text-paper transition-colors focus-ring"
          >
            Schedule a visit
          </button>
        </nav>
      )}
    </header>
  );
}