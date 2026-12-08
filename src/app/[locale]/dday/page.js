import { redirect } from "next/navigation";

export default async function DdayIndex({ params }) {
  const { locale } = await params;
  redirect(`/${locale}/dday/normandy-dday-tours`);
}
