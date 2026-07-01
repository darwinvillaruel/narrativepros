"use client";

import Link from "next/link";
import { useRef } from "react";
import Container from "./Container";
import HeroParticleField from "./HeroParticleField";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-navy-950 text-cream"
    >
      <HeroParticleField containerRef={sectionRef} />

      <Container className="relative z-10 py-28 md:py-36">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
          Speech & Communication Coaching
        </p>
        <h1 className="mt-6 max-w-3xl font-serif-display text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
          The coaching engine behind confident communicators
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/70">
          Tailored, one-on-one speech coaching that turns nervous speakers
          into compelling communicators — for boardrooms, stages, interviews
          and everyday conversations.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
          >
            Partner with a coach
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-cream/25 px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-cream/50"
          >
            Explore services
          </Link>
        </div>
      </Container>

      <p className="pointer-events-none absolute bottom-6 right-6 z-10 hidden text-xs font-medium uppercase tracking-[0.2em] text-cream/30 md:block">
        Move your cursor
      </p>
    </section>
  );
}
