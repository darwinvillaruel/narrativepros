import { siteConfig } from "@/lib/site";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.email,
    founder: {
      "@type": "Person",
      name: "Chris Carlson",
      jobTitle: "Founder & Chief Communication Coach",
    },
    areaServed: "Worldwide",
    knowsAbout: [
      "Executive communication",
      "Public speaking",
      "Interview coaching",
      "Voice and accent training",
      "Media training",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
