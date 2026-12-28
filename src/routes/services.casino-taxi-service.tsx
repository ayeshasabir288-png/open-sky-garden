import { createFileRoute } from "@tanstack/react-router";
import { CasinoPage } from "@/components/services/casino/CasinoPage";
import { casinoHead } from "@/lib/casinoTaxi";
export const Route = createFileRoute("/services/casino-taxi-service")({
  head: casinoHead,
  component: CasinoPage,
});
