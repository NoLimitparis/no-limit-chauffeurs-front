export const layoutSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "No Limit Chauffeur",
  url: "https://nolimitchauffeur.com",
  logo: "https://nolimitchauffeur.com/logo.svg",
  description:
    "Luxury private chauffeur service offering bespoke transportation across Europe. Airport transfers, hourly chauffeur, wedding transport, and executive car service with professional drivers.",
  telephone: "+33668365418",
  email: "contact@nolimitchauffeur.com",
  sameAs: ["https://www.instagram.com/nolimitchauffeur2025/"],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+33668365418",
      contactType: "customer service",
      areaServed: ["FR", "GB", "ES", "IT", "CH"],
      availableLanguage: ["English", "French", "Spanish", "Italian", "Arabic"],
    },
  ],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "5 Rue Guy De Maupassant",
      addressLocality: "Paris",
      postalCode: "75016",
      addressCountry: "FR",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Le Forum, 33 boulevard du General Leclerc",
      addressLocality: "Beausoleil",
      postalCode: "06240",
      addressCountry: "FR",
    },
  ],
};
