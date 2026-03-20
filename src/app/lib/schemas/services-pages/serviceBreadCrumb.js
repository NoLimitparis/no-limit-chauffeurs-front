export const generateBreadCrumbService = (service) => {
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
        name: "Services",
        item: `${process.env.NEXT_PUBLIC_BASE_URL}/en/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: service.canonical,
      },
    ],
  };
};
