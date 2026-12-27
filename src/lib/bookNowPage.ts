export const BOOK_NOW_URL = "https://europeairporttaxi.com/book-now/";
export const BOOK_NOW_TITLE = "Book Your Private Journey | Europe Airport Taxi";
export const BOOK_NOW_DESCRIPTION =
  "Plan your private airport transfer, city-to-city journey or chauffeur service with Europe Airport Taxi. Choose a vehicle suited to your travel needs.";
export function bookNowHead() {
  return {
    meta: [
      { title: BOOK_NOW_TITLE },
      { name: "description", content: BOOK_NOW_DESCRIPTION },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: BOOK_NOW_TITLE },
      { property: "og:description", content: BOOK_NOW_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: BOOK_NOW_URL },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: BOOK_NOW_TITLE },
      { name: "twitter:description", content: BOOK_NOW_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: BOOK_NOW_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": BOOK_NOW_URL + "#page",
              url: BOOK_NOW_URL,
              name: BOOK_NOW_TITLE,
              description: BOOK_NOW_DESCRIPTION,
              inLanguage: "en-GB",
              breadcrumb: { "@id": BOOK_NOW_URL + "#breadcrumb" },
            },
            {
              "@type": "BreadcrumbList",
              "@id": BOOK_NOW_URL + "#breadcrumb",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://europeairporttaxi.com/",
                },
                { "@type": "ListItem", position: 2, name: "Book Now", item: BOOK_NOW_URL },
              ],
            },
          ],
        }),
      },
    ],
  };
}
