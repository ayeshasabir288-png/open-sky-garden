import { ABOUT_HERO, ABOUT_CLOSING } from "./aboutPage";
export const CONTACT_HERO = ABOUT_HERO;
export const CONTACT_CLOSING = ABOUT_CLOSING;
export const CONTACT_URL = "https://europeairporttaxi.com/contact/";
export const CONTACT_TITLE = "Contact Us | Europe Airport Taxi";
export const CONTACT_DESCRIPTION =
  "Contact Europe Airport Taxi for private airport journeys, chauffeur services, city-to-city transfers and personalised transportation enquiries.";
export const CONTACT_FAQS = [
  {
    q: "How can I contact Europe Airport Taxi?",
    a: "Verified telephone, email, WhatsApp and customer support hours have not yet been published. This informational page has no enquiry form or working contact channel. Please use the service and vehicle guides to prepare your journey details.",
  },
  {
    q: "How can I request a price for my journey?",
    a: "Prepare your pickup and destination addresses, travel date and time, passenger count and luggage requirements. A price needs confirmation from the provider; this website cannot currently send a price request or produce a live quotation.",
  },
  {
    q: "What information should I provide for a transportation enquiry?",
    a: "Include pickup and destination addresses, date and time, passenger numbers, luggage sizes and any preferred vehicle category. For airport travel, also prepare the airport and flight details. Mention additional stops or special requirements so they can be discussed before arrangements are agreed.",
  },
  {
    q: "Can I request a specific vehicle category?",
    a: "Use the Fleet page to compare Standard Sedan, Executive Sedan, Luxury VIP, Premium MPV and Premium Minibus. You can prepare a category preference, but suitability and availability require confirmation. The illustrated models are examples, not guaranteed vehicles.",
  },
  {
    q: "Does submitting an enquiry confirm my booking?",
    a: "No. An enquiry is not a confirmed booking, and this page does not accept submissions. The homepage journey planner creates an on-screen demo summary only; it does not send an enquiry, reserve a vehicle, check availability or take payment.",
  },
];
export function contactHead(image: string) {
  const organization = "https://europeairporttaxi.com/#organization";
  return {
    meta: [
      { title: CONTACT_TITLE },
      { name: "description", content: CONTACT_DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: CONTACT_TITLE },
      { property: "og:description", content: CONTACT_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CONTACT_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: CONTACT_TITLE },
      { name: "twitter:description", content: CONTACT_DESCRIPTION },
      ...(image
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
            { property: "og:image:alt", content: CONTACT_HERO.alt },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: CONTACT_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ContactPage",
              "@id": CONTACT_URL + "#page",
              url: CONTACT_URL,
              name: CONTACT_TITLE,
              description: CONTACT_DESCRIPTION,
              inLanguage: "en-GB",
              about: { "@id": organization },
              publisher: { "@id": organization },
              breadcrumb: { "@id": CONTACT_URL + "#breadcrumb" },
            },
            {
              "@type": "Organization",
              "@id": organization,
              name: "Europe Airport Taxi",
              url: "https://europeairporttaxi.com/",
            },
            {
              "@type": "BreadcrumbList",
              "@id": CONTACT_URL + "#breadcrumb",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://europeairporttaxi.com/",
                },
                { "@type": "ListItem", position: 2, name: "Contact", item: CONTACT_URL },
              ],
            },
          ],
        }),
      },
    ],
  };
}
