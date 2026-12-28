import { createFileRoute } from "@tanstack/react-router";
import { FamilyPage } from "@/components/services/family/FamilyPage";
import { familyHead } from "@/lib/familyTransfers";
export const Route = createFileRoute("/services/family-group-transfers")({
  head: familyHead,
  component: FamilyPage,
});
