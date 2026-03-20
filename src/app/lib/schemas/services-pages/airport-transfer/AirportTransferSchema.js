export const GenerateAiportTransferSchema = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/countries`, {
    next: { revalidate: 3600 },
  });
  const data = await res.json();
  const countries = data.data;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Airport Transfer Service",
    description:
      "Professional airport transfer with luxury vehicles and private chauffeur. Fixed-rate pricing, flight monitoring, meet and greet at arrivals, and door-to-door service across European airports.",
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/en/services/airport-transfer`,
    serviceType: "Airport Transfer",
    provider: {
      "@type": "Organization",
      name: "No Limit Chauffeur",
      url: `${process.env.NEXT_PUBLIC_BASE_URL}`,
    },
    areaServed: countries.map((country) => ({
      "@type": "Country",
      name: country.nom_pays,
    })),

    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Airport Transfer Options",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Standard Airport Transfer",
            description:
              "Professional chauffeur-driven transfer with luxury sedan",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "VIP Airport Transfer",
            description:
              "Premium transfer with meet and greet, luggage assistance, and luxury vehicle",
          },
        },
      ],
    },
  };
};
