import { copyFile, mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import staticImageLoader, {
  deviceSizes,
  imageSizes,
  optimizedImageDirectory,
  rasterExtension,
} from "../lib/static-image-loader.mjs";

const publicDirectory = fileURLToPath(new URL("../public/", import.meta.url));
const widths = [...new Set([...imageSizes, ...deviceSizes])].sort((a, b) => a - b);
const generator = fileURLToPath(import.meta.url);

export async function prepareImages() {
  const imagePaths = (await readdir(publicDirectory, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile() && rasterExtension.test(entry.name))
    .map((entry) => path.relative(publicDirectory, path.join(entry.parentPath, entry.name))
      .split(path.sep).join("/"))
    .filter((file) => !file.startsWith(optimizedImageDirectory.slice(1) + "/"));
  const generatorTime = Math.max(
    (await stat(generator)).mtimeMs,
    (await stat(new URL("../lib/static-image-loader.mjs", import.meta.url))).mtimeMs,
  );
  let index = 0;

  async function worker() {
    while (index < imagePaths.length) {
      const file = imagePaths[index++];
      const source = path.join(publicDirectory, file);
      const updated = Math.max(generatorTime, (await stat(source)).mtimeMs);
      const metadata = await sharp(source).metadata();
      const sourceWidth = (metadata.orientation || 1) >= 5 ? metadata.height : metadata.width;
      // Widths larger than the source are never enlarged, so they all share one encoded file.
      const encoded = new Map();

      for (const width of widths) {
        const output = path.join(publicDirectory, staticImageLoader({ src: "/" + file, width }));
        const effectiveWidth = Math.min(width, sourceWidth || width);
        const existing = await stat(output).catch((error) => {
          if (error.code !== "ENOENT") throw error;
        });
        if (existing?.size && existing.mtimeMs >= updated) {
          if (!encoded.has(effectiveWidth)) encoded.set(effectiveWidth, output);
          continue;
        }

        await mkdir(path.dirname(output), { recursive: true });
        const reusable = encoded.get(effectiveWidth);
        if (reusable) {
          await copyFile(reusable, output);
          continue;
        }
        await sharp(source)
          .autoOrient()
          .resize({ width: effectiveWidth, withoutEnlargement: true })
          .webp({ quality: 70, effort: 6, smartSubsample: true })
          .toFile(output);
        encoded.set(effectiveWidth, output);
      }
    }
  }

  await Promise.all(Array.from({ length: 4 }, worker));
  console.log("Prepared responsive WebP images for " + imagePaths.length + " source files.");
}
