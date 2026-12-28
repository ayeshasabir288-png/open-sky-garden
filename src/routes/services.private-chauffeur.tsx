import { createFileRoute } from "@tanstack/react-router";
import { PrivateChauffeurPage } from "@/components/services/private/PrivateChauffeurPage";
import { privateHead } from "@/lib/privateChauffeur";
export const Route = createFileRoute("/services/private-chauffeur")({
  head: privateHead,
  component: PrivateChauffeurPage,
});
