"use client";

import Link from "next/link";
import { useState } from "react";
import Container from "./Container";
import { nav } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy-900/10 bg-cream/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="font-serif-display text-xl font-semibold tracking-tight text-navy-900">
          Narrative<span className="text-gold-600">Pros</span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-navy-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-navy-800"
          >
            Book a session
          </Link>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-900/15 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-navy-900" />
            <span className="block h-0.5 w-5 bg-navy-900" />
            <span className="block h-0.5 w-5 bg-navy-900" />
          </div>
        </button>
      </Container>

      {open && (
        <div className="border-t border-navy-900/10 bg-cream md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-2 py-3 text-sm font-medium text-ink-soft hover:bg-cream-dim"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 rounded-full bg-navy-900 px-5 py-3 text-center text-sm font-semibold text-cream"
              onClick={() => setOpen(false)}
            >
              Book a session
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
