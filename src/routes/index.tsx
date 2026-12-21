import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/home/SiteHeader";
import { Hero } from "@/components/home/Hero";
import {
  Airports,
  Benefits,
  Destinations,
  Intro,
  Services,
  BusinessTravel,
} from "@/components/home/Sections";
import { Fleet } from "@/components/home/FleetCarousel";
import { ArrivalExperience } from "@/components/home/ArrivalExperience";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Faq, FAQS, FinalCta, SiteFooter } from "@/components/home/Closing";

const SITE = "https://europeairporttaxi.com/";
const TITLE = "Airport Taxi Transfers Across Europe | Europe Airport Taxi";
const DESC =
  "Arrange airport taxi transfers between European airports, hotels and cities. Explore destinations and plan your journey.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: SITE },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: SITE }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", name: "Europe Airport Taxi", url: SITE },
            { "@type": "WebSite", name: "Europe Airport Taxi", url: SITE },
            {
              "@type": "Service",
              serviceType: "Airport taxi and private transfers",
              name: "Airport Taxi Transfers Across Europe",
              provider: { "@type": "Organization", name: "Europe Airport Taxi", url: SITE },
              areaServed: { "@type": "Place", name: "Europe" },
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Intro />
        <Services />
        <Benefits />
        <Airports />
        <Fleet />
        <HowItWorks />
        <ArrivalExperience />
        <Destinations />
        <BusinessTravel />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
