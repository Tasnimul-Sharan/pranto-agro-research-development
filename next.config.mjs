/** @type {import('next').NextConfig} */

import nextI18nextConfig from "./next-i18next.config.cjs";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants.js";
import { deviceSizes, imageSizes } from "./lib/static-image-loader.mjs";

const nextConfig = {
  reactStrictMode: false,
  i18n: nextI18nextConfig.i18n,
  images: {
    loader: "custom",
    loaderFile: "./lib/static-image-loader.mjs",
    deviceSizes,
    imageSizes,
  },
};

export default async function config(phase) {
  if (phase === PHASE_PRODUCTION_BUILD || phase === PHASE_DEVELOPMENT_SERVER) {
    const { prepareImages } = await import("./scripts/prepare-images.mjs");
    await prepareImages();
  }
  return nextConfig;
}
