import JsonLd from "@/app/components/JsonLd/JsonLd";
import { contactJsonLd } from "@/app/lib/structured-data/pages/contact";
import HeroContact from "@/app/components/hero/HeroContact";
import { getLocale } from "next-intl/server";
import { FormPopUpProvider } from "@/app/contexts/FormPopUpContext";
import PopUp from "@/app/components/contactPage/PopUp";

export const revalidate = 3600;

export const generateMetadata = async () => {
  const locale = await getLocale();

  return {
    title: "No Limit Chauffeurs | Request your personnalized quote",
    description: "Request your personnalized quote",
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/contact`,
    },
  };
};

export default function contactPage() {
  const jsonLd = contactJsonLd();

  return (
    <>
      <JsonLd data={jsonLd} />
      <FormPopUpProvider>
        <main>
          <PopUp />
          <HeroContact />
        </main>
      </FormPopUpProvider>
    </>
  );
}
