import type { Metadata } from "next";
import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";

const title = "Contact Us";
const description =
  "Book a free consult with NarrativePros to get matched with a speech coach and a personalized coaching plan.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact" },
  twitter: { title, description },
};

export default function ContactPage() {
  return (
    <section className="bg-cream py-24">
      <Container className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
            Contact
          </p>
          <h1 className="mt-3 font-serif-display text-4xl font-semibold text-navy-900 md:text-5xl">
            Let&apos;s build your coaching plan
          </h1>
          <p className="mt-6 max-w-md text-ink-soft">
            Tell us what you&apos;re working toward and we&apos;ll match you
            with a coach and a fixed-fee package — no long-term contract
            required.
          </p>

          <div className="mt-10 space-y-6 text-sm">
            <div>
              <p className="font-semibold text-navy-900">Email</p>
              <a
                href="mailto:chris@narrativepros.com"
                className="text-ink-soft hover:text-navy-900"
              >
                chris@narrativepros.com
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-navy-900/10 bg-cream-dim p-8 md:p-10">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
