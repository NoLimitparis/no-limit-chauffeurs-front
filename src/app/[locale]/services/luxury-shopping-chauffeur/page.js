import LandingPage from "@/app/components/landing-pages/LandingPage";
import { landingMetadata } from "@/app/lib/landing/metadata";

export const revalidate = 3600;

export const generateMetadata = () => landingMetadata("LuxuryShoppingChauffeur");

export default function LuxuryShoppingChauffeurPage() {
  return <LandingPage name="LuxuryShoppingChauffeur" />;
}
