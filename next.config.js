const createNextIntlPlugin = require("next-intl/plugin");

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [new URL("https://flagcdn.com/**")],
  },

  async redirects() {
    return [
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
