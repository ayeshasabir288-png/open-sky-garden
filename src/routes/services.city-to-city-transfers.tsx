import { createFileRoute } from "@tanstack/react-router";
import { CityToCityPage } from "@/components/services/CityToCityPage";
import { directoryOrigin } from "@/lib/airports/directoryOrigin.functions";
import { CITY_HERO, cityToCityHead } from "@/lib/cityToCity";

export const Route = createFileRoute("/services/city-to-city-transfers")({
  loader: async () => ({ image: new URL(CITY_HERO, await directoryOrigin()).href }),
  head: ({ loaderData }) => cityToCityHead(loaderData?.image ?? ""),
  component: CityToCityPage,
});
