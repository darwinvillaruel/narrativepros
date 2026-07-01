import Hero from "@/components/Hero";
import ValueProps from "@/components/ValueProps";
import ServicesOverview from "@/components/ServicesOverview";
import ProcessSteps from "@/components/ProcessSteps";
import StatsBand from "@/components/StatsBand";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <ValueProps />
      <ServicesOverview />
      <ProcessSteps />
      <StatsBand />
      <Testimonials />
      <CTASection />
    </>
  );
}
