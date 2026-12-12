import { mkdir, readdir, stat } from "node:fs/promises";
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
const widths = [...imageSizes, ...deviceSizes];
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
      for (const width of widths) {
        const output = path.join(publicDirectory, staticImageLoader({ src: "/" + file, width }));
        const existing = await stat(output).catch((error) => {
          if (error.code !== "ENOENT") throw error;
        });
        if (existing?.size && existing.mtimeMs >= updated) continue;

        await mkdir(path.dirname(output), { recursive: true });
        await sharp(source)
          .autoOrient()
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 78 })
          .toFile(output);
      }
    }
  }

  await Promise.all(Array.from({ length: 4 }, worker));
  console.log("Prepared responsive WebP images for " + imagePaths.length + " source files.");
}
