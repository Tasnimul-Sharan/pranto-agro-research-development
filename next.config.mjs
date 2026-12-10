/** @type {import('next').NextConfig} */

import nextI18nextConfig from "./next-i18next.config.cjs";


const nextConfig = {
  reactStrictMode: false,
  i18n: nextI18nextConfig.i18n,
};

export default nextConfig;
