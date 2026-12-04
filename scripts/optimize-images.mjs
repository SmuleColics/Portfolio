// Resizes the original photos in source-images/ into web-sized copies in src/assets/photos/.
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const src = 'source-images';
const out = 'src/assets/photos';
const skip = new Set(['sidebar-reference.png']);
await mkdir(out, { recursive: true });

for (const file of await readdir(src)) {
  if (skip.has(file) || !/\.(webp|jpe?g|png)$/i.test(file)) continue;
  const name = path.parse(file).name;
  const img = sharp(path.join(src, file)).rotate();
  const meta = await img.metadata();
  await img.clone().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 74 }).toFile(path.join(out, `${name}.webp`));
  await img.clone().resize({ width: 640, withoutEnlargement: true }).webp({ quality: 68 }).toFile(path.join(out, `${name}-sm.webp`));
  console.log(file, `${meta.width}x${meta.height}`);
}
