export const PrivateChauffeurSchema = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/countries`, {
    next: { revalidate: 3600 },
  });
  const data = await res.json();
  const countries = data.data;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Private Chauffeur Service",
    description:
      "Dedicated private chauffeur for business travel, daily rides, and personal occasions. Professional, multilingual drivers with luxury vehicles including Mercedes-Benz and Range Rover.",
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/en/services/private-chauffeur`,
    serviceType: "Private Chauffeur",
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
