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
const TITLE = "Private Airport Taxis Across Europe | Europe Airport Taxi";
const DESC =
  "Plan a private airport taxi to your hotel, home or next city. Compare cars and minivans, find airport pickup guidance and explore chauffeur services.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: SITE },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: SITE }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": SITE + "#organization",
              name: "Europe Airport Taxi",
              url: SITE,
            },
            {
              "@type": "WebPage",
              "@id": SITE + "#page",
              name: TITLE,
              description: DESC,
              url: SITE,
              isPartOf: { "@id": SITE + "#website" },
              mainEntity: { "@id": SITE + "#service" },
            },
            {
              "@type": "WebSite",
              "@id": SITE + "#website",
              publisher: { "@id": SITE + "#organization" },
              name: "Europe Airport Taxi",
              url: SITE,
            },
            {
              "@type": "Service",
              "@id": SITE + "#service",
              serviceType: "Private airport taxi",
              url: SITE,
              description: DESC,
              name: "Airport Taxi Service",
              provider: { "@id": SITE + "#organization" },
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
      <main
        id="main-content"
        tabIndex={-1}
        className="max-[381px]:[&_.fleet-scroller+div]:flex-wrap max-[381px]:[&_.fleet-scroller+div]:justify-center"
      >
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
