import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import CTASection from "@/components/CTASection";
import { serviceCategories } from "@/lib/content";

const title = "Speech & Communication Coaching Services";
const description =
  "Explore NarrativePros coaching services: executive communication, public speaking, interview coaching, voice and accent training, media training and group workshops.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services" },
  twitter: { title, description },
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy-950 py-24 text-cream">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
            Services
          </p>
          <h1 className="mt-3 max-w-2xl font-serif-display text-4xl font-semibold md:text-5xl">
            Coaching for every room you need to command
          </h1>
          <p className="mt-6 max-w-xl text-cream/70">
            Six coaching tracks, each built around a fixed-fee package and a
            certified coach matched to your goals.
          </p>
        </Container>
      </section>

      <section className="bg-cream py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {serviceCategories.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-navy-900/10 p-8"
              >
                <h2 className="font-serif-display text-xl font-semibold text-navy-900">
                  {c.title}
                </h2>
                <p className="mt-2 text-sm text-ink-soft">{c.blurb}</p>
                <ul className="mt-6 space-y-2.5 text-sm text-ink-soft">
                  {c.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="mt-6 inline-block text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-navy-800"
                >
                  Book this coaching track
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
