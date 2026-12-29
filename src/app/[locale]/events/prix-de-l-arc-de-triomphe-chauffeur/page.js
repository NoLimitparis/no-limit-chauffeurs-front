import LandingPage from "@/app/components/landing-pages/LandingPage";
import { landingMetadata } from "@/app/lib/landing/metadata";

export const revalidate = 3600;

export const generateMetadata = () => landingMetadata("ArcDeTriomphe");

export default function ArcDeTriomphePage() {
  return <LandingPage name="ArcDeTriomphe" />;
}
