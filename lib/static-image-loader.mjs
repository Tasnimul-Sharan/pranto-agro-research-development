export const imageSizes = [96, 192, 320, 480];
export const deviceSizes = [640, 750, 960, 1440, 1920];
export const optimizedImageDirectory = "/optimized-images";
export const rasterExtension = /\.(?:jpe?g|png|webp|avif)$/i;

export default function staticImageLoader({ src, width }) {
  if (
    !src.startsWith("/") ||
    src.startsWith("//") ||
    src.startsWith("/_next/") ||
    src.startsWith(optimizedImageDirectory + "/") ||
    !rasterExtension.test(src)
  ) {
    return src;
  }

  return optimizedImageDirectory + src + "." + width + ".webp";
}
