import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/portfolio",
        destination: "/gallery",
        permanent: true,
      },
      {
        source: "/pricing",
        destination: "/packages",
        permanent: true,
      },
      {
        source: "/faq",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/faqs",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/booking",
        destination: "/book",
        permanent: true,
      },
      {
        source: "/appointment",
        destination: "/book",
        permanent: true,
      },
      {
        source: "/services/bridal",
        destination: "/services/makeup/bridal-makeup",
        permanent: true,
      },
      {
        source: "/services/manicure",
        destination: "/services/manicure-pedicure",
        permanent: true,
      },
      {
        source: "/services/pedicure",
        destination: "/services/manicure-pedicure",
        permanent: true,
      },
      {
        source: "/services/packages",
        destination: "/packages",
        permanent: true,
      },
      {
        source: "/story",
        destination: "/about",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
