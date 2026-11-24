import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
const directory = path.resolve('public/images');
await mkdir(path.join(directory, 'optimized'), { recursive: true });
for (const name of await readdir(directory)) {
  if (!/\.(png|jpe?g|webp)$/.test(name)) continue;
  for (const width of [640, 1200, 1920]) {
    await sharp(path.join(directory, name)).resize({width, withoutEnlargement: true}).webp({quality: 82}).toFile(path.join(directory, 'optimized', `${path.parse(name).name}-${width}.webp`));
  }
}
console.log('Responsive WebP assets prepared at 640, 1200 and 1920 pixels.');
