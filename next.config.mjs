/** @type {import('next').NextConfig} */

import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants.js";
import { deviceSizes, imageSizes } from "./lib/static-image-loader.mjs";

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const adminHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
];

const nextConfig = {
  reactStrictMode: false,
  poweredByHeader: false,
  i18n: { defaultLocale: "en", locales: ["en", "bn"] },
  images: {
    loader: "custom",
    loaderFile: "./lib/static-image-loader.mjs",
    deviceSizes,
    imageSizes,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/admin/:path*",
        headers: adminHeaders,
      },
      {
        source: "/api/admin/:path*",
        headers: adminHeaders,
      },
    ];
  },
};

export default async function config(phase) {
  if (phase === PHASE_PRODUCTION_BUILD || phase === PHASE_DEVELOPMENT_SERVER) {
    const { prepareImages } = await import("./scripts/prepare-images.mjs");
    await prepareImages();
  }
  return nextConfig;
}
