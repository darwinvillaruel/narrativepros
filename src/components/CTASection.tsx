import Link from "next/link";
import Container from "./Container";

export default function CTASection() {
  return (
    <section className="bg-cream py-24">
      <Container>
        <div className="rounded-3xl bg-navy-900 px-8 py-16 text-center text-cream md:px-16">
          <h2 className="font-serif-display text-3xl font-semibold md:text-4xl">
            Ready to speak with more confidence?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-cream/70">
            Book a free consult and we&apos;ll match you with a coach and a
            plan built around your goals — no long-term contract required.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-gold-500 px-8 py-3.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-400"
          >
            Book a free consult
          </Link>
        </div>
      </Container>
    </section>
  );
}
