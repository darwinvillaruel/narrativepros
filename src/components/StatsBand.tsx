import Container from "./Container";
import { stats } from "@/lib/content";

export default function StatsBand() {
  return (
    <section className="border-b border-navy-900/10 bg-cream py-20">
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
  );
}
