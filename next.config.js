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
