import Container from "./Container";
import { processSteps } from "@/lib/content";

export default function ProcessSteps() {
  return (
    <section id="how-it-works" className="bg-navy-950 py-24 text-cream">
      <Container>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
          How it works
        </p>
        <h2 className="mt-3 max-w-lg font-serif-display text-3xl font-semibold md:text-4xl">
          A repeatable path from anxious to articulate
        </h2>

        <div className="mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          {processSteps.map((s, i) => (
            <div key={s.step} className="relative">
              <span className="font-serif-display text-4xl text-gold-400/70">
                {s.step}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-cream">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/60">
                {s.description}
              </p>
              {i < processSteps.length - 1 && (
                <div className="mt-8 hidden h-px w-full bg-cream/10 md:block" />
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
