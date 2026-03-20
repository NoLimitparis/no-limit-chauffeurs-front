export const generateBreadCrumbServiceCity = async (city, service) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${process.env.NEXT_PUBLIC_BASE_URL}/en`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: city.country.nom_pays,
        item: `${process.env.NEXT_PUBLIC_BASE_URL}/en/${city.country.slug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: city.nom_ville,
        item: `${process.env.NEXT_PUBLIC_BASE_URL}/en/${city.country.slug}/${city.slug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: service.name,
        item: `${process.env.NEXT_PUBLIC_BASE_URL}/en/${city.country.slug}/${city.slug}/services/${service.slug}`,
      },
    ],
  };
};
