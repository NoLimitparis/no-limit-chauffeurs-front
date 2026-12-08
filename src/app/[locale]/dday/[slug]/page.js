import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getDdayTour, ddayPath, ddaySlugs } from "@/app/lib/dday/tours";
import DdayTour from "@/app/components/dday/DdayTour";

export const revalidate = 3600;

export function generateStaticParams() {
  return ddaySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const tour = getDdayTour(slug);
  if (!tour) notFound();

  const t = await getTranslations({ locale, namespace: `Dday.${slug}` });
  const title = t("Hero.title");
  const description = t("metadata.description");
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://nolimitchauffeur.com";
  return {
    title,
    description,
    alternates: { canonical: `${baseUrl}/${locale}${ddayPath(slug)}` },
    openGraph: {
      title,
      description,
      images: [`${baseUrl}${tour.hero.images.at(-1).file}`],
    },
  };
}

export default async function DdayPage({ params }) {
  const { locale, slug } = await params;
  const tour = getDdayTour(slug);
  if (!tour) notFound();
  const [t, common] = await Promise.all([
    getTranslations({ locale, namespace: `Dday.${slug}` }),
    getTranslations({ locale, namespace: "Dday.Common" }),
  ]);
  return <DdayTour tour={tour} t={t} common={common} />;
}
