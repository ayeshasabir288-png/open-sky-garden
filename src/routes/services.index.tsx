import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/services/ServicesPage";
import { directoryOrigin } from "@/lib/airports/directoryOrigin.functions";
import { servicesHead } from "@/lib/services";
import { SERVICES_SOCIAL_IMAGE } from "@/lib/servicesPhotos";

export const Route = createFileRoute("/services/")({
  loader: async () => ({ image: (await directoryOrigin()) + SERVICES_SOCIAL_IMAGE }),
  head: ({ loaderData }) => servicesHead(loaderData?.image ?? ""),
  component: ServicesPage,
});
