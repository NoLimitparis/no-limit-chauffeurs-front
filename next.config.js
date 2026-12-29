const createNextIntlPlugin = require("next-intl/plugin");

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // Optimistic routing guesses a link's route from pages already seen. On a
  // country page (/[locale]/[country]) it takes translated addresses such as
  // /it/contatti for a country and re-requests them in a loop (thousands of
  // requests a minute). Translated paths need the server's answer, so it is off.
  experimental: { optimisticRouting: false },
  images: {
    remotePatterns: [new URL("https://flagcdn.com/**")],
  },

  async redirects() {
    return [
      // One address for Google: www.nolimitchauffeur.com answered with the same
      // pages as nolimitchauffeur.com, so Search Console counted both. Permanent
      // redirect (308) of every www address to the same path without www.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.nolimitchauffeur.com" }],
        destination: "https://nolimitchauffeur.com/:path*",
        permanent: true,
      },
      // /en/services never existed as a page, but Google still crawls it
      // (404 in Search Console, 29/12/2026): send it to the English home page.
      {
        source: "/en/services",
        destination: "/en",
        permanent: true,
      },
      // Old broken addresses that Google still lists as 404 in Search Console
      // (21/12/2026). Each one sends Google to the real page, once and for all.
      // 1. Relative links of an earlier version doubled the path around
      //    "undefined": /en/france/undefined/en/france/city-paris → /en/france/city-paris.
      {
        source: "/:before*/undefined/:after*",
        destination: "/:after*",
        permanent: true,
      },
      // 2. Partner pages linked from a country page: /en/italy/en/professionals/x.
      {
        source:
          "/:locale/:country(france|italy|spain|switzerland|england)/:target/professionals/:page*",
        destination: "/:target/professionals/:page*",
        permanent: true,
      },
      // 3. Missing slash: /enprofessionals/travel-agencies.
      {
        source: "/enprofessionals/:page*",
        destination: "/en/professionals/:page*",
        permanent: true,
      },
      // 4. British spelling of an old link.
      {
        source: "/:locale/professionals/event-organisers",
        destination: "/:locale/professionals/event-organizers",
        permanent: true,
      },
      // 5. D-Day images read with a React key glued on: /dday/0fc96.png-0.
      {
        source: "/dday/:file([0-9a-f]+\\.(?:png|webp|svg))-:n(\\d+)",
        destination: "/dday/:file",
        permanent: true,
      },
      // 6. Stray characters picked up as addresses: /$ and /&.
      { source: "/\\$", destination: "/", permanent: true },
      { source: "/&", destination: "/", permanent: true },
      {
        source: "/:locale/wine-tours",
        destination: "/:locale/tours-in-france",
        permanent: true,
      },
      {
        source: "/:locale/tours",
        destination: "/:locale/tours-in-france",
        permanent: true,
      },
      {
        source: "/tours",
        destination: "/tours-in-france",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/:all*(jpg|jpeg|png|webp|avif|svg)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

module.exports = withNextIntl(nextConfig);
