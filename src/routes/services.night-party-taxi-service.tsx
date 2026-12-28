import { createFileRoute } from "@tanstack/react-router";
import { NightPage } from "@/components/services/night/NightPage";
import { nightHead } from "@/lib/nightParty";
export const Route = createFileRoute("/services/night-party-taxi-service")({
  head: nightHead,
  component: NightPage,
});
