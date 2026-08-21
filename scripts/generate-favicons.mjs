import { Buffer } from "node:buffer";
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const source = "public/favico.svg";

const pngTargets = [
  { path: "public/favicon-16x16.png", size: 16 },
  { path: "public/favicon-32x32.png", size: 32 },
  { path: "public/apple-touch-icon.png", size: 180 },
  { path: "public/favicon-192x192.png", size: 192 },
  { path: "public/favicon-512x512.png", size: 512 },
];

const icoSizes = [16, 32, 48];

async function renderPng(size) {
  return sharp(source)
    .resize(size, size, {
      fit: "cover",
      kernel: sharp.kernel.lanczos3,
    })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toBuffer();
}

function createIco(pngImages) {
  const headerSize = 6;
  const entrySize = 16;
  const imageOffset = headerSize + entrySize * pngImages.length;
  const totalImageSize = pngImages.reduce((total, image) => total + image.buffer.length, 0);
  const ico = Buffer.alloc(imageOffset + totalImageSize);

  ico.writeUInt16LE(0, 0);
  ico.writeUInt16LE(1, 2);
  ico.writeUInt16LE(pngImages.length, 4);

  let currentOffset = imageOffset;

  pngImages.forEach((image, index) => {
    const entryOffset = headerSize + entrySize * index;
    ico.writeUInt8(image.size >= 256 ? 0 : image.size, entryOffset);
    ico.writeUInt8(image.size >= 256 ? 0 : image.size, entryOffset + 1);
    ico.writeUInt8(0, entryOffset + 2);
    ico.writeUInt8(0, entryOffset + 3);
    ico.writeUInt16LE(1, entryOffset + 4);
    ico.writeUInt16LE(32, entryOffset + 6);
    ico.writeUInt32LE(image.buffer.length, entryOffset + 8);
    ico.writeUInt32LE(currentOffset, entryOffset + 12);
    image.buffer.copy(ico, currentOffset);
    currentOffset += image.buffer.length;
  });

  return ico;
}

async function main() {
  await readFile(source);

  await Promise.all(
    pngTargets.map(async ({ path, size }) => {
      await writeFile(path, await renderPng(size));
    })
  );

  const icoImages = await Promise.all(
    icoSizes.map(async (size) => ({
      size,
      buffer: await renderPng(size),
    }))
  );

  await writeFile("public/favicon.ico", createIco(icoImages));
}

await main();
