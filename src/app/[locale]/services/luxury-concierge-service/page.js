import LandingPage from "@/app/components/landing-pages/LandingPage";
import { landingMetadata } from "@/app/lib/landing/metadata";

export const revalidate = 3600;

export const generateMetadata = () => landingMetadata("LuxuryConciergeService");

export default function LuxuryConciergeServicePage() {
  return <LandingPage name="LuxuryConciergeService" />;
}
