import { createFileRoute } from "@tanstack/react-router";
import { HourlyPage } from "@/components/services/hourly/HourlyPage";
import { hourlyHead } from "@/lib/hourly";

export const Route = createFileRoute("/services/hourly-chauffeur")({
  head: hourlyHead,
  component: HourlyPage,
});
