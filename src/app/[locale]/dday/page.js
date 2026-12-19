import { redirect } from "@/i18n/nvavigation";

export default async function DdayIndex({ params }) {
  const { locale } = await params;
  redirect({ href: "/dday/normandy-dday-tours", locale });
}
