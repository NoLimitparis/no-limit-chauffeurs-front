import LandingPage from "@/app/components/landing-pages/LandingPage";
import { landingMetadata } from "@/app/lib/landing/metadata";

export const revalidate = 3600;

export const generateMetadata = () => landingMetadata("EventsFrance");

export default function EventsFrancePage() {
  return <LandingPage name="EventsFrance" />;
}
