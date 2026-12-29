import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { PHOTO_CREDIT_GROUPS } from "@/lib/photoCredits";

const PAGE_URL = "https://europeairporttaxi.com/photo-credits/";
const TITLE = "Photo Credits and Licences | Europe Airport Taxi";
const DESCRIPTION =
  "Photographer credits, original sources, licences and change notices for photographs used on Europe Airport Taxi.";

export const Route = createFileRoute("/photo-credits")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: DESCRIPTION },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: PAGE_URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: PhotoCreditsPage,
});

function PhotoCreditsPage() {
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1} className="bg-background">
        <div className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6 md:pb-20 md:pt-32">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-primary hover:underline">
              Home
            </Link>
            <span aria-hidden>/</span>
            <span aria-current="page">Photo credits</span>
          </nav>
          <p className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Image attribution
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-navy sm:text-5xl">
            Photo credits and licences
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Creator, original source, licence and change information for the photographs used across
            Europe Airport Taxi. This register also includes AI illustration disclosures.
          </p>

          <div className="mt-12 space-y-12">
            {PHOTO_CREDIT_GROUPS.map((creditGroup) => (
              <section key={creditGroup.id} aria-labelledby={`${creditGroup.id}-title`}>
                <h2
                  id={`${creditGroup.id}-title`}
                  className="scroll-mt-28 font-display text-2xl font-extrabold text-navy sm:text-3xl"
                >
                  {creditGroup.title}
                </h2>
                <ul className="mt-5 divide-y divide-border border-y border-border">
                  {creditGroup.entries.map((entry) => (
                    <li key={entry.id} id={entry.id} className="py-6">
                      <h3 className="font-display text-lg font-bold leading-snug text-navy">
                        {entry.title}
                      </h3>
                      <dl className="mt-3 grid gap-2 text-sm leading-6 text-muted-foreground">
                        <div className="grid gap-1 sm:grid-cols-[8rem_1fr]">
                          <dt className="font-semibold text-navy">Creator</dt>
                          <dd>
                            {entry.homepageUrl ? (
                              <a
                                href={entry.homepageUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-primary underline underline-offset-2"
                              >
                                {entry.credit}
                              </a>
                            ) : (
                              entry.credit
                            )}
                          </dd>
                        </div>
                        <div className="grid gap-1 sm:grid-cols-[8rem_1fr]">
                          <dt className="font-semibold text-navy">Original source</dt>
                          <dd>
                            <a
                              href={entry.source}
                              target="_blank"
                              rel="noreferrer"
                              className="text-primary underline underline-offset-2 [overflow-wrap:anywhere]"
                            >
                              {entry.sourceLabel ?? "Wikimedia Commons and original file details"}
                            </a>
                          </dd>
                        </div>
                        <div className="grid gap-1 sm:grid-cols-[8rem_1fr]">
                          <dt className="font-semibold text-navy">Licence</dt>
                          <dd>
                            {entry.licenseUrl ? (
                              <a
                                href={entry.licenseUrl}
                                target="_blank"
                                rel="noreferrer license"
                                className="text-primary underline underline-offset-2"
                              >
                                {entry.license}
                              </a>
                            ) : (
                              entry.license
                            )}
                          </dd>
                        </div>
                        <div className="grid gap-1 sm:grid-cols-[8rem_1fr]">
                          <dt className="font-semibold text-navy">Changes</dt>
                          <dd>{entry.changes}</dd>
                        </div>
                        {entry.creditLine && (
                          <div className="grid gap-1 sm:grid-cols-[8rem_1fr]">
                            <dt className="font-semibold text-navy">Requested credit</dt>
                            <dd>{entry.creditLine}</dd>
                          </div>
                        )}
                      </dl>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}
