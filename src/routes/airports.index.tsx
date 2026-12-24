import { createFileRoute } from "@tanstack/react-router";
import { AirportsDirectory } from "@/components/airports/AirportsDirectory";
import { directoryHead } from "@/lib/airports/directory";
import { directoryOrigin } from "@/lib/airports/directoryOrigin.functions";
import airportHero from "@/assets/photos/airports-directory-panorama-1280.webp.asset.json";
export const Route = createFileRoute("/airports/")({
  loader: async () => ({ image: (await directoryOrigin()) + airportHero.url }),
  head: ({ loaderData }) => directoryHead(loaderData?.image ?? ""),
  component: AirportsDirectory,
});
