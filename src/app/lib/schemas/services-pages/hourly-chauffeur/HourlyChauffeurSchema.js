export const HourlyChauffeurSchema = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/countries`, {
    next: { revalidate: 3600 },
  });
  const data = await res.json();
  const countries = data.data;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Hourly Chauffeur Service",
    description:
      "Flexible hourly chauffeur hire with luxury vehicles. Minimum 4-hour booking, dedicated driver on demand for business meetings, events, shopping, and city exploration.",
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/en/services/hourly-chauffeur`,
    serviceType: "Hourly Chauffeur",
    provider: {
      "@type": "Organization",
      name: "No Limit Chauffeur",
      url: `${process.env.NEXT_PUBLIC_BASE_URL}`,
    },
    areaServed: countries.map((country) => ({
      "@type": "Country",
      name: country.nom_pays,
    })),
  };
};
