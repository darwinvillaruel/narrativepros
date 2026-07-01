import Container from "./Container";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-cream-dim py-24">
      <Container>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
          Client outcomes
        </p>
        <h2 className="mt-3 max-w-lg font-serif-display text-3xl font-semibold text-navy-900 md:text-4xl">
          What clients say after coaching
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-2xl bg-cream p-8 shadow-sm"
            >
              <blockquote className="font-serif-display text-lg leading-relaxed text-navy-900">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="block font-semibold text-navy-900">
                  {t.name}
                </span>
                <span className="text-ink-soft">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
