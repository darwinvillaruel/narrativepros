import Link from "next/link";
import Container from "./Container";
import { serviceCategories } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-cream/80">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <div className="font-serif-display text-xl font-semibold text-cream">
            Narrative<span className="text-gold-400">Pros</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
            Speech and communication coaching for leaders, speakers and teams —
            built on personalized plans and measurable progress.
          </p>
          <a
            href="mailto:chris@narrativepros.com"
            className="mt-5 inline-block text-sm font-medium text-gold-400 hover:text-gold-300">
            chris@narrativepros.com
          </a>
          <div className="mt-6 flex gap-4 text-sm text-cream/60">
            <a href="#" className="hover:text-cream">
              LinkedIn
            </a>
            <a href="#" className="hover:text-cream">
              Instagram
            </a>
            <a href="#" className="hover:text-cream">
              YouTube
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-cream">Services</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/60">
            {serviceCategories.slice(0, 5).map((c) => (
              <li key={c.title}>
                <Link href="/services" className="hover:text-cream">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-cream">Company</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/60">
            <li>
              <Link href="/about" className="hover:text-cream">
                About
              </Link>
            </li>
            <li>
              <Link href="/#how-it-works" className="hover:text-cream">
                How it works
              </Link>
            </li>
            <li>
              <Link href="/#testimonials" className="hover:text-cream">
                Testimonials
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-cream">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-cream">Get started</h4>
          <p className="mt-4 text-sm text-cream/60">
            Ready to speak with more confidence?
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-block rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 hover:bg-gold-400">
            Book a session
          </Link>
        </div>
      </Container>

      <div className="border-t border-cream/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 md:flex-row">
          <p>
            © {new Date().getFullYear()} NarrativePros. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cream">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-cream">
              Terms of Service
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
