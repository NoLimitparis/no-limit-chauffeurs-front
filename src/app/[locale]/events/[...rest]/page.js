import { notFound } from "next/navigation";

// Unknown events must not fall through to the city routes.
export default function EventNotFound() {
  notFound();
}
