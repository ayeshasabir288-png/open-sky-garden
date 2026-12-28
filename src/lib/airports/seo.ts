import type { Airport } from "./types";
import { FRANKFURT_TITLE, FRANKFURT_DESCRIPTION, frankfurtFaqs } from "./frankfurtLanding";
import { parisTitle, parisDescription, parisGraph, parisImageAlt, parisHero } from "./parisSeo";
import {
  amsterdamTitle,
  amsterdamDescription,
  amsterdamHero,
  amsterdamImageAlt,
  amsterdamGraph,
} from "./amsterdamSeo";
import {
  barcelonaTitle,
  barcelonaDescription,
  barcelonaGraph,
  barcelonaHero,
  barcelonaImageAlt,
} from "./barcelonaSeo";
import { romeTitle, romeDescription, romeHero, romeImageAlt, romeGraph } from "./romeSeo";
import {
  heathrowTitle,
  heathrowDescription,
  heathrowHero,
  heathrowImageAlt,
  heathrowGraph,
} from "./heathrowSeo";
const SITE = "https://europeairporttaxi.com";
export function notFoundHead() {
  const title = "Airport guide not found | Europe Airport Taxi";
  const description = "The requested airport guide is not available.";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
    links: [],
    scripts: [],
  };
}

export function airportHead(airport?: Airport) {
  const path = airport ? `/airports/${airport.slug}/` : "/airports/";
  const isFrankfurt = airport?.slug === "frankfurt-airport-transfer";
  const landing =
    airport?.code === "FCO"
      ? {
          title: romeTitle,
          description: romeDescription,
          hero: romeHero,
          alt: romeImageAlt,
          graph: romeGraph,
        }
      : airport?.code === "BCN"
        ? {
            title: barcelonaTitle,
            description: barcelonaDescription,
            hero: barcelonaHero,
            alt: barcelonaImageAlt,
            graph: barcelonaGraph,
          }
        : airport?.code === "AMS"
          ? {
              title: amsterdamTitle,
              description: amsterdamDescription,
              hero: amsterdamHero,
              alt: amsterdamImageAlt,
              graph: amsterdamGraph,
            }
          : airport?.code === "CDG"
            ? {
                title: parisTitle,
                description: parisDescription,
                hero: parisHero,
                alt: parisImageAlt,
                graph: parisGraph,
              }
            : airport?.code === "LHR"
              ? {
                  title: heathrowTitle,
                  description: heathrowDescription,
                  hero: heathrowHero,
                  alt: heathrowImageAlt,
                  graph: heathrowGraph,
                }
              : undefined;
  const title = landing
    ? landing.title
    : isFrankfurt
      ? FRANKFURT_TITLE
      : airport
        ? `${airport.shortName} Airport Transfers (${airport.code}) | Europe Airport Taxi`
        : "European Airports & Transfer Guides | Europe Airport Taxi";
  const description = landing
    ? landing.description
    : isFrankfurt
      ? FRANKFURT_DESCRIPTION
      : airport
        ? airport.description
        : "Explore six European airport guides. Compare official rail, taxi and bus options, find terminal information and preview a transfer enquiry.";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: SITE + path },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(landing
        ? [
            { property: "og:image", content: SITE + landing.hero },
            { property: "og:image:alt", content: landing.alt },
            { property: "og:locale", content: "en_GB" },
            { property: "og:site_name", content: "Europe Airport Taxi" },
            { name: "twitter:image", content: SITE + landing.hero },
            { name: "twitter:image:alt", content: landing.alt },
          ]
        : []),
      ...(landing || isFrankfurt
        ? [
            { name: "twitter:title", content: title },
            { name: "twitter:description", content: description },
            { name: "robots", content: "noindex, nofollow" },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: SITE + path }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph":
            landing && airport
              ? landing.graph(SITE, SITE + path, airport.website)
              : [
                  { "@type": "WebPage", name: title, description, url: SITE + path },
                  ...(isFrankfurt && airport
                    ? [
                        {
                          "@type": "FAQPage",
                          mainEntity: frankfurtFaqs(airport).map((faq) => ({
                            "@type": "Question",
                            name: faq.q,
                            acceptedAnswer: { "@type": "Answer", text: faq.a },
                          })),
                        },
                      ]
                    : []),
                  {
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
                      {
                        "@type": "ListItem",
                        position: 2,
                        name: "Airports",
                        item: SITE + "/airports/",
                      },
                      ...(airport
                        ? [
                            {
                              "@type": "ListItem",
                              position: 3,
                              name: airport.shortName,
                              item: SITE + path,
                            },
                          ]
                        : []),
                    ],
                  },
                ],
        }),
      },
    ],
  };
}
