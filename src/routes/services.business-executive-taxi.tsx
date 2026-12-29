import { createFileRoute } from "@tanstack/react-router";
import { BusinessPage } from "@/components/services/business/BusinessPage";
import { businessHead } from "@/lib/businessChauffeur";
export const Route = createFileRoute("/services/business-executive-taxi")({
  head: businessHead,
  component: BusinessPage,
});
