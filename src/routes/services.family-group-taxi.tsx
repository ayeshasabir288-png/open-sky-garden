import { createFileRoute } from "@tanstack/react-router";
import { FamilyPage } from "@/components/services/family/FamilyPage";
import { familyHead } from "@/lib/familyTransfers";
export const Route = createFileRoute("/services/family-group-taxi")({
  head: familyHead,
  component: FamilyPage,
});
