import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import CTASection from "@/components/CTASection";
import { founder, stats } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: founder.name,
  jobTitle: founder.title,
  worksFor: {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
  },
  alumniOf: ["Carleton College", "Hamline University School of Law"],
  description: founder.bio.join(" "),
};

const title = "About Us";
const description =
  "NarrativePros is a speech and communication coaching company founded by Chris Carlson, built on personalized plans, certified coaches and measurable progress.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about" },
  twitter: { title, description },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <section className="bg-navy-950 py-24 text-cream">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
            About NarrativePros
          </p>
          <h1 className="mt-3 max-w-2xl font-serif-display text-4xl font-semibold md:text-5xl">
            Communication is a skill. We coach it like one.
          </h1>
          <p className="mt-6 max-w-xl text-cream/70">
            NarrativePros was built on a simple belief: confident
            communication isn&apos;t a personality trait, it&apos;s a set of
            learnable, coachable skills — and it deserves the same rigor as
            any other professional discipline.
          </p>
        </Container>
      </section>

      <section className="bg-cream py-20">
        <Container className="grid gap-10 md:grid-cols-[280px_1fr] md:gap-16">
          <div>
            <Image
              src="/chris-carlson.jpg"
              alt={founder.name}
              width={160}
              height={160}
              className="h-24 w-24 rounded-full object-cover ring-1 ring-navy-900/10"
            />
            <h2 className="mt-6 font-serif-display text-2xl font-semibold text-navy-900">
              {founder.name}
            </h2>
            <p className="mt-1 text-sm font-medium uppercase tracking-[0.14em] text-gold-600">
              {founder.title}
            </p>
          </div>
          <div className="space-y-4">
            {founder.bio.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-navy-900/10 bg-cream-dim py-20">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-serif-display text-2xl font-semibold text-navy-900">
              Our approach
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              We pair every client with a certified coach and a plan built
              around real assessment data, not guesswork. Sessions are
              recorded, benchmarked, and refined — so progress is visible
              from the first week, not just promised at the end.
            </p>
          </div>
          <div>
            <h2 className="font-serif-display text-2xl font-semibold text-navy-900">
              Who we coach
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Executives preparing for the boardroom, founders pitching
              investors, job seekers walking into interviews, and teams that
              need to present as one voice. If the outcome depends on how you
              speak, we can help you prepare for it.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-navy-900/10 bg-cream py-20">
        <Container>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-serif-display text-4xl font-semibold text-navy-900">
                  {s.value}
                </div>
                <p className="mt-2 text-sm text-ink-soft">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
