import Link from "next/link";
import Container from "./Container";
import { serviceCategories } from "@/lib/content";

export default function ServicesOverview() {
  return (
    <section className="bg-cream-dim py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
              What we coach
            </p>
            <h2 className="mt-3 max-w-lg font-serif-display text-3xl font-semibold text-navy-900 md:text-4xl">
              Coaching built around how you actually speak
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm font-semibold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-navy-800"
          >
            View all services
          </Link>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-navy-900/10 bg-cream p-7 transition-shadow hover:shadow-lg hover:shadow-navy-900/5"
            >
              <h3 className="text-base font-semibold text-navy-900">
                {c.title}
              </h3>
              <p className="mt-2 text-sm text-ink-soft">{c.blurb}</p>
              <ul className="mt-5 space-y-2 text-sm text-ink-soft">
                {c.items.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
