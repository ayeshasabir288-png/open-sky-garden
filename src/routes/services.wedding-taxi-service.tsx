import { createFileRoute } from "@tanstack/react-router";
import { WeddingPage } from "@/components/services/wedding/WeddingPage";
import { weddingHead } from "@/lib/weddingTaxi";
export const Route = createFileRoute("/services/wedding-taxi-service")({
  head: weddingHead,
  component: WeddingPage,
});
