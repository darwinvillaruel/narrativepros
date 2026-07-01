import Container from "./Container";
import { valueProps } from "@/lib/content";

export default function ValueProps() {
  return (
    <section className="border-b border-navy-900/10 bg-cream py-20">
      <Container>
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {valueProps.map((v, i) => (
            <div key={v.title} className="flex flex-col">
              <span className="font-serif-display text-3xl text-gold-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-navy-900">
                {v.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
