import { notFound } from "next/navigation";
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

  const description = tour.hero.copy.map(({ text }) => text).join("").trim();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://nolimitchauffeur.com";
  return {
    title: tour.hero.title,
    description,
    alternates: { canonical: `${baseUrl}/${locale}${ddayPath(slug)}` },
    openGraph: {
      title: tour.hero.title,
      description,
      images: [`${baseUrl}${tour.hero.images.at(-1).file}`],
    },
  };
}

export default async function DdayPage({ params }) {
  const { slug } = await params;
  const tour = getDdayTour(slug);
  if (!tour) notFound();
  return <DdayTour tour={tour} />;
}
