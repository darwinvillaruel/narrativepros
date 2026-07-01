// Update NEXT_PUBLIC_SITE_URL in .env.local once a production domain is chosen.
// Everything else (metadata, sitemap, robots.txt, JSON-LD) reads from here.
export const siteConfig = {
  name: "NarrativePros",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain-here.com",
  description:
    "Personalized speech and communication coaching for executives, speakers and teams — executive communication, public speaking, interview coaching, voice and accent training.",
  email: "chris@narrativepros.com",
  keywords: [
    "speech coaching",
    "communication coaching",
    "executive communication training",
    "public speaking coach",
    "interview coaching",
    "accent reduction coaching",
    "presentation skills training",
    "media training",
  ],
};
