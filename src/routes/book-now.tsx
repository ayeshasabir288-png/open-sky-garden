import { createFileRoute } from "@tanstack/react-router";
import { BookNowPage } from "@/components/BookNowPage";
import { bookNowHead } from "@/lib/bookNowPage";
export const Route = createFileRoute("/book-now")({
  head: bookNowHead,
  component: BookNowPage,
});
