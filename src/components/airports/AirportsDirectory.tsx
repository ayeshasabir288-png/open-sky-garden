import { useState } from "react";
import { Search, ArrowRight, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/home/SiteHeader";
import { SiteFooter } from "@/components/home/Closing";
import { AIRPORTS } from "@/lib/airports";
import { filterAirports } from "@/lib/airports/types";
import airportHero768 from "@/assets/photos/airports-directory-panorama-768.webp.asset.json";
import airportHero1280 from "@/assets/photos/airports-directory-panorama-1280.webp.asset.json";
import airportHero1920 from "@/assets/photos/airports-directory-panorama-1920.webp.asset.json";
import airportHero2560 from "@/assets/photos/airports-directory-panorama-2560.webp.asset.json";
import airportActivity from "@/assets/photos/airport-passenger-activity-clean.mp4.asset.json";
import { AirportHeroVideo } from "./AirportHeroVideo";
import { Breadcrumbs } from "./AirportParts";
import {
  DirectoryAirportCard,
  DirectoryBenefits,
  DirectoryCountries,
  DirectoryFaq,
  DirectoryFinalCta,
  DirectoryFleet,
  DirectoryHeading,
  DirectoryJourney,
  DirectoryPickup,
  DirectoryRoutes,
  DirectoryServices,
} from "./DirectorySections";
const countries = [...new Set(AIRPORTS.map((a) => a.country))].sort();
export function AirportsDirectory() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("All countries");
  const results = filterAirports(AIRPORTS, query, country);
  return (
    <>
      <SiteHeader homepage={false} />
      <main id="main-content" tabIndex={-1}>
        <section className="relative isolate overflow-hidden bg-overlay text-navy-foreground">
          <img
            src={airportHero1280.url}
            srcSet={`${airportHero768.url} 768w, ${airportHero1280.url} 1280w, ${airportHero1920.url} 1920w, ${airportHero2560.url} 2560w`}
            sizes="100vw"
            alt="Illustrative elevated panoramic view of a modern European airport terminal, aircraft, runways and taxiways at golden hour"
            width={2560}
            height={1080}
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[58%_center] sm:object-center"
          />
          <AirportHeroVideo src={airportActivity.url} poster={airportHero1280.url} />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-overlay/90 via-overlay/70 to-overlay/30" />
          <div className="mx-auto max-w-6xl px-4 pt-28 pb-16 sm:px-6 md:pt-32">
            <Breadcrumbs />
            <p className="mt-10 flex items-center gap-2 text-sm font-bold text-primary-bright">
              <Plane className="h-4 w-4" />
              European airport guides
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
              Airport Taxi Transfers Across Europe
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-7">
              Explore terminals, compare trains, taxis and buses, and plan the journey beyond
              arrivals.
            </p>
            <Button asChild size="lg" className="mt-7 rounded-full">
              <a href="#airport-list">
                Find your airport <ArrowRight />
              </a>
            </Button>
          </div>
          <p className="absolute right-4 bottom-3 rounded-full bg-overlay/70 px-2.5 py-1 text-[11px] font-medium text-navy-foreground sm:right-6">
            Illustrative airport panorama
          </p>
        </section>
        <section
          id="airport-list"
          className="bg-card pt-10 pb-8 md:pt-12"
          aria-label="Airport search and filters"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <DirectoryHeading
              label="Airport Taxi Europe"
              title="Find Your Airport in Europe"
              text="Explore major European airports and discover private airport taxi options for your arrival or departure. Search by airport name, city, country or airport code to find your destination."
            />
            <div className="mt-7 grid gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft sm:grid-cols-[minmax(0,1fr)_250px]">
              <div className="min-w-0">
                <label htmlFor="airport-search" className="mb-2 block text-sm font-semibold">
                  Search airports
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-4 top-4 h-5 w-5 text-primary"
                    aria-hidden="true"
                  />
                  <input
                    id="airport-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Airport, city, country or IATA code"
                    aria-controls="airport-results"
                    className="h-14 w-full rounded-xl border border-input bg-background pr-4 pl-12 text-base"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="airport-country" className="mb-2 block text-sm font-semibold">
                  Country
                </label>
                <select
                  id="airport-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  aria-controls="airport-results"
                  className="h-14 w-full rounded-xl border border-input bg-background px-4 text-base"
                >
                  <option>All countries</option>
                  {countries.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
                {results.length} {results.length === 1 ? "airport" : "airports"}
                {country !== "All countries" ? ` in ${country}` : ""}
              </p>
              {(query || country !== "All countries") && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setQuery("");
                    setCountry("All countries");
                  }}
                >
                  Clear filters
                </Button>
              )}
            </div>
          </div>
        </section>
        <section
          id="airport-results"
          className="bg-card pb-12 md:pb-16"
          aria-label="Major European airports"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <DirectoryHeading
              label="Your airport, in detail"
              title="Explore Major European Airports"
              text="Find useful airport information, private pickup options and onward travel guidance for some of Europe's busiest international airports."
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((a) => (
                <DirectoryAirportCard key={a.code} airport={a} />
              ))}
            </div>
            {results.length === 0 && (
              <div className="mt-6 rounded-2xl border border-dashed border-border p-8 text-center">
                <Plane className="mx-auto h-8 w-8 text-primary" aria-hidden="true" />
                <h3 className="mt-3 text-xl font-bold">No matching airports</h3>
                <p className="mt-2 text-muted-foreground">
                  Try another airport name, city, country or code, or clear your filters to see all
                  six guides.
                </p>
                <Button
                  variant="outline"
                  className="mt-5 rounded-full"
                  onClick={() => {
                    setQuery("");
                    setCountry("All countries");
                  }}
                >
                  Show all airports
                </Button>
              </div>
            )}
          </div>
        </section>
        <DirectoryServices />
        <DirectoryCountries
          onCountry={(name) => {
            setQuery("");
            setCountry(name);
            document.getElementById("airport-list")?.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            });
          }}
        />
        <DirectoryPickup />
        <DirectoryRoutes />
        <DirectoryFleet />
        <DirectoryBenefits />
        <DirectoryJourney />
        <DirectoryFaq />
        <DirectoryFinalCta />
      </main>
      <SiteFooter homepage={false} />
    </>
  );
}
