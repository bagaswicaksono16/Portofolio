// compress-images.mjs
// Kompres gambar project yang besar menjadi WebP berkualitas tinggi

import sharp from 'sharp';
import { readdir, stat } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.join(__dirname, 'src', 'assets');

const targets = [
  { input: 'AiDUC.jpg',            output: 'AiDUC.jpg',            width: 800 },
  { input: 'umkm.png',             output: 'umkm.png',             width: 800 },
  { input: 'UI_UX - JUARA 2.jpg',  output: 'UI_UX - JUARA 2.jpg',  width: 800 },
  { input: 'eduvol.png',           output: 'eduvol.png',           width: 800 },
  { input: 'company_profile.png',  output: 'company_profile.png',  width: 800 },
];

async function getSize(filePath) {
  const s = await stat(filePath);
  return (s.size / 1024).toFixed(1) + ' KB';
}

for (const t of targets) {
  const inputPath  = path.join(assetsDir, t.input);
  const tmpOutput  = inputPath + '.tmp';

  const sizeBefore = await getSize(inputPath);

  // Compress in place via temp file
  const isJpeg = t.input.toLowerCase().endsWith('.jpg') || t.input.toLowerCase().endsWith('.jpeg');

  if (isJpeg) {
    await sharp(inputPath)
      .resize({ width: t.width, withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(tmpOutput);
  } else {
    await sharp(inputPath)
      .resize({ width: t.width, withoutEnlargement: true })
      .png({ compressionLevel: 9, quality: 80 })
      .toFile(tmpOutput);
  }

  // Overwrite original
  const { rename } = await import('fs/promises');
  await rename(tmpOutput, inputPath);

  const sizeAfter = await getSize(inputPath);
  console.log(`✅ ${t.input}: ${sizeBefore} → ${sizeAfter}`);
}

console.log('\n🎉 Selesai kompres semua gambar!');
