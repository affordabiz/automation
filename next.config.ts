import type { NextConfig } from "next";
import { WORDPRESS_FILE_REDIRECTS, WORDPRESS_REDIRECTS } from "./src/lib/legacyRedirects";

const nextConfig: NextConfig = {
  redirects() {
    return [
      // The admin "Entries" page was renamed to "Clients"; keep old links from emails working.
      { source: "/admin/entries", destination: "/admin/clients", permanent: true },
      { source: "/admin/entries/:path*", destination: "/admin/clients/:path*", permanent: true },
      ...[...WORDPRESS_REDIRECTS, ...WORDPRESS_FILE_REDIRECTS].map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
