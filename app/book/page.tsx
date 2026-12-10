import { pageMetadata } from "../lib/seo";
import BookClient from "../components/BookClient";

export const metadata = pageMetadata(
  "/book/",
  "Book Sub-Zero Repair in Houston | WeRepairSubZero",
  "Request a Sub-Zero repair appointment in the Houston area. $120 diagnostic, applied toward the work. Mon–Sat. Or call (346) 413-8813."
);

export default function BookPage() {
  return <BookClient />;
}
