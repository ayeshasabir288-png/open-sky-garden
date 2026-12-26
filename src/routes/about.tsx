import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/about/AboutPage";
import { directoryOrigin } from "@/lib/airports/directoryOrigin.functions";
import { ABOUT_HERO, aboutHead } from "@/lib/aboutPage";
export const Route = createFileRoute("/about")({
  loader: async () => ({ image: new URL(ABOUT_HERO.src, await directoryOrigin()).href }),
  head: ({ loaderData }) => aboutHead(loaderData?.image ?? ""),
  component: AboutPage,
  errorComponent: () => (
    <p className="p-12 text-center">The About page could not load. Please refresh and try again.</p>
  ),
  notFoundComponent: () => <p className="p-12 text-center">About page not found.</p>,
});
