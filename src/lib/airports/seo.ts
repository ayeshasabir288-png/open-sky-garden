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
  const isParis = airport?.code === "CDG";
  const isAmsterdam = airport?.code === "AMS";
  const hero = isAmsterdam ? amsterdamHero : parisHero;
  const imageAlt = isAmsterdam ? amsterdamImageAlt : parisImageAlt;
  const title = isAmsterdam
    ? amsterdamTitle
    : isParis
      ? parisTitle
      : isFrankfurt
        ? FRANKFURT_TITLE
        : airport
          ? `${airport.shortName} Airport Transfers (${airport.code}) | Europe Airport Taxi`
          : "European Airports & Transfer Guides | Europe Airport Taxi";
  const description = isAmsterdam
    ? amsterdamDescription
    : isParis
      ? parisDescription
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
      ...(isAmsterdam || isParis
        ? [
            { property: "og:image", content: SITE + hero },
            { property: "og:image:alt", content: imageAlt },
            { property: "og:locale", content: "en_GB" },
            { property: "og:site_name", content: "Europe Airport Taxi" },
            { name: "twitter:image", content: SITE + hero },
            { name: "twitter:image:alt", content: imageAlt },
          ]
        : []),
      ...(isAmsterdam || isFrankfurt || isParis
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
            (isAmsterdam || isParis) && airport
              ? (isAmsterdam ? amsterdamGraph : parisGraph)(SITE, SITE + path, airport.website)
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
