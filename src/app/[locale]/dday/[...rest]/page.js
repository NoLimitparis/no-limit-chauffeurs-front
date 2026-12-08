import { notFound } from "next/navigation";

// Unknown D-Day destinations must not fall through to the city routes.
export default function DdayNotFound() {
  notFound();
}
