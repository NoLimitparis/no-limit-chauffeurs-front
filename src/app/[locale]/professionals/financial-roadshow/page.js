import LandingPage from "@/app/components/landing-pages/LandingPage";
import { landingMetadata } from "@/app/lib/landing/metadata";

export const revalidate = 3600;

export const generateMetadata = () => landingMetadata("FinancialRoadshow");

export default function FinancialRoadshowPage() {
  return <LandingPage name="FinancialRoadshow" />;
}
