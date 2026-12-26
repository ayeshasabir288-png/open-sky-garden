import { createFileRoute } from "@tanstack/react-router";
import { FleetPage } from "@/components/fleet/FleetPage";
import { directoryOrigin } from "@/lib/airports/directoryOrigin.functions";
import { FLEET_SOCIAL, fleetHead } from "@/lib/fleetPage";

export const Route = createFileRoute("/fleet")({
  loader: async () => ({ image: new URL(FLEET_SOCIAL, await directoryOrigin()).href }),
  head: ({ loaderData }) => fleetHead(loaderData?.image ?? ""),
  component: FleetPage,
  errorComponent: () => (
    <p className="p-12 text-center">The fleet page could not load. Please refresh and try again.</p>
  ),
  notFoundComponent: () => <p className="p-12 text-center">Fleet page not found.</p>,
});
