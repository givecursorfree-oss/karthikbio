#!/usr/bin/env node
/**
 * Strips EXIF and other metadata from all images in public/gallery/.
 *
 * Usage:
 *   node scripts/strip-gallery-metadata.mjs
 *
 * Requires sharp (npm install sharp --save-dev).
 * If sharp is unavailable, prints manual instructions.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const galleryDir = path.resolve(__dirname, '../public/gallery');
const imageExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);

async function loadSharp() {
  try {
    const sharpModule = await import('sharp');
    return sharpModule.default;
  } catch {
    return null;
  }
}

async function stripImage(sharp, filePath) {
  const extension = path.extname(filePath).toLowerCase();
  const tempPath = `${filePath}.tmp`;

  const pipeline = sharp(filePath).rotate();
  const metadata = await pipeline.metadata();

  if (metadata.format === 'png' || extension === '.png') {
    await pipeline.png({ compressionLevel: 9 }).toFile(tempPath);
  } else if (metadata.format === 'webp' || extension === '.webp') {
    await pipeline.webp({ quality: 85 }).toFile(tempPath);
  } else {
    await pipeline.jpeg({ quality: 90, mozjpeg: true }).toFile(tempPath);
  }

  await fs.rename(tempPath, filePath);
}

async function main() {
  const sharp = await loadSharp();
  if (!sharp) {
    console.error('sharp is not installed.');
    console.error('Install it with: npm install sharp --save-dev');
    console.error('Then re-run: node scripts/strip-gallery-metadata.mjs');
    process.exit(1);
  }

  let entries;
  try {
    entries = await fs.readdir(galleryDir);
  } catch (error) {
    console.error(`Could not read gallery directory: ${galleryDir}`);
    console.error(error);
    process.exit(1);
  }

  const imageFiles = entries.filter((entry) => imageExtensions.has(path.extname(entry).toLowerCase()));
  if (imageFiles.length === 0) {
    console.log('No gallery images found to process.');
    return;
  }

  let processed = 0;
  for (const filename of imageFiles) {
    const filePath = path.join(galleryDir, filename);
    try {
      await stripImage(sharp, filePath);
      processed += 1;
      console.log(`Stripped metadata: ${filename}`);
    } catch (error) {
      console.error(`Failed to process ${filename}:`, error);
    }
  }

  console.log(`Done. Processed ${processed}/${imageFiles.length} images.`);
}

main();
