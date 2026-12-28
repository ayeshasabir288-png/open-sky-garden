import { createFileRoute } from "@tanstack/react-router";
import { BirthdayPage } from "@/components/services/birthday/BirthdayPage";
import { birthdayHead } from "@/lib/birthdayTaxi";
export const Route = createFileRoute("/services/birthday-taxi-service")({
  head: birthdayHead,
  component: BirthdayPage,
});
