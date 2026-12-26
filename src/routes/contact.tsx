import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/ContactPage";
import { directoryOrigin } from "@/lib/airports/directoryOrigin.functions";
import { CONTACT_HERO, contactHead } from "@/lib/contactPage";
export const Route = createFileRoute("/contact")({
  loader: async () => ({ image: new URL(CONTACT_HERO.src, await directoryOrigin()).href }),
  head: ({ loaderData }) => contactHead(loaderData?.image ?? ""),
  component: ContactPage,
  errorComponent: () => (
    <p className="p-12 text-center">
      The Contact page could not load. Please refresh and try again.
    </p>
  ),
  notFoundComponent: () => <p className="p-12 text-center">Contact page not found.</p>,
});
