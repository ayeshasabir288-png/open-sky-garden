import { createFileRoute } from "@tanstack/react-router";
import { HourlyPage } from "@/components/services/hourly/HourlyPage";
import { hourlyHead } from "@/lib/hourly";

export const Route = createFileRoute("/services/hourly-taxi-service")({
  head: hourlyHead,
  component: HourlyPage,
});
