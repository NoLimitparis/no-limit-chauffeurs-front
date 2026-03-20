export const HourlyChauffeurFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the minimum booking duration?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The minimum duration for our hourly chauffeur service is 4 hours, which ensures you have a fully dedicated driver at your disposal. This allows reliable service for business needs, events, or wedding transportation.",
      },
    },
    {
      "@type": "Question",
      name: "Can I change my itinerary during the service?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You have full flexibility to adjust routes, add stops, or modify plans as needed, provided changes remain compatible with the service duration and feasibility. Extra fees apply only if changes significantly alter time or distance.",
      },
    },
    {
      "@type": "Question",
      name: "Can I extend my booking in real time?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Additional hours can be added to the final invoice at any moment, as long as the chauffeur remains available. You may start with 4 hours and extend as long as needed, with comfort and flexibility prioritized.",
      },
    },
  ],
};
