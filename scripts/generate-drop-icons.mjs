import fs from "node:fs";
import zlib from "node:zlib";

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const raw = Buffer.alloc(height * (1 + width * 4));
  for (let y = 0; y < height; y++) {
    const rowStart = y * (1 + width * 4);
    raw[rowStart] = 0;
    rgba.copy(raw, rowStart + 1, y * width * 4, (y + 1) * width * 4);
  }

  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", idat),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}

/**
 * Draws Image 6: Warm off-white rounded square with dashed border and black pixel-stepped document icon.
 */
function drawDropIcon(size) {
  const rgba = Buffer.alloc(size * size * 4);
  const setPx = (x, y, r, g, b, a = 255) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    const i = (y * size + x) * 4;
    rgba[i] = r;
    rgba[i + 1] = g;
    rgba[i + 2] = b;
    rgba[i + 3] = a;
  };

  const rad = Math.round(size * 0.22);
  const dashMargin = Math.max(1, Math.round(size * 0.04));

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Base rounded rectangle #EFEADF
      const rx = Math.max(rad - x, 0, x - (size - 1 - rad));
      const ry = Math.max(rad - y, 0, y - (size - 1 - rad));
      const dist = Math.hypot(rx, ry);
      if (dist <= rad + 0.5) {
        setPx(x, y, 239, 234, 223, 255); // #efeadf
      }

      // Dashed rounded outline for icons >= 32px
      if (size >= 32) {
        const drad = Math.max(2, rad - dashMargin);
        const drx = Math.max(dashMargin + drad - x, 0, x - (size - 1 - dashMargin - drad));
        const dry = Math.max(dashMargin + drad - y, 0, y - (size - 1 - dashMargin - drad));
        const ddist = Math.hypot(drx, dry);
        const strokeW = Math.max(1, size * 0.025);
        if (
          x >= dashMargin &&
          x < size - dashMargin &&
          y >= dashMargin &&
          y < size - dashMargin &&
          Math.abs(ddist - drad) <= strokeW * 0.65
        ) {
          const perim = Math.floor((x + y) / Math.max(2, Math.round(size * 0.07)));
          if (perim % 2 === 0) {
            setPx(x, y, 179, 177, 168, 255); // #b3b1a8
          }
        }
      }

      // Normalized 0..64 coordinates for pixel-stepped document (Image 6)
      const nx = (x / size) * 64;
      const ny = (y / size) * 64;

      const inOuterDoc =
        nx >= 17 &&
        nx < 48 &&
        ny >= 12 &&
        ny < 52 &&
        !(ny < 14 && nx >= 38) &&
        !(ny < 16 && nx >= 40) &&
        !(ny < 18 && nx >= 42) &&
        !(ny < 20 && nx >= 44) &&
        !(ny < 22 && nx >= 46);

      const inInnerBody =
        nx >= 20 &&
        nx < 45 &&
        ny >= 15 &&
        ny < 49 &&
        !(nx >= 35 && ny < 25);

      const inFoldWindow =
        nx >= 38 &&
        nx < 43 &&
        ny >= 17 &&
        ny < 22 &&
        !(ny < 18 && nx >= 39) &&
        !(ny < 20 && nx >= 41);

      const inLine1 = nx >= 22 && nx < 42 && ny >= 29.5 && ny < 32.3;
      const inLine2 = nx >= 22 && nx < 42 && ny >= 36 && ny < 38.8;
      const inLine3 = nx >= 22 && nx < 35.5 && ny >= 42.5 && ny < 45.3;

      if ((inOuterDoc && !inInnerBody && !inFoldWindow) || inLine1 || inLine2 || inLine3) {
        setPx(x, y, 24, 24, 22, 255); // #181816
      }
    }
  }

  return encodePng(size, size, rgba);
}

/**
 * Encodes a multi-size PNG-backed ICO file (16x16 + 32x32).
 */
function encodeIco(pngBuffers, sizes) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  const dir = Buffer.alloc(16 * count);
  let offset = 6 + 16 * count;
  for (let i = 0; i < count; i++) {
    const s = sizes[i];
    const buf = pngBuffers[i];
    dir[i * 16] = s === 256 ? 0 : s;
    dir[i * 16 + 1] = s === 256 ? 0 : s;
    dir[i * 16 + 2] = 0;
    dir[i * 16 + 3] = 0;
    dir.writeUInt16LE(1, i * 16 + 4);
    dir.writeUInt16LE(32, i * 16 + 6);
    dir.writeUInt32LE(buf.length, i * 16 + 8);
    dir.writeUInt32LE(offset, i * 16 + 12);
    offset += buf.length;
  }

  return Buffer.concat([header, dir, ...pngBuffers]);
}

function drawOgImage() {
  const w = 1200;
  const h = 630;
  const rgba = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const border = x < 24 || x >= w - 24 || y < 24 || y >= h - 24;
      if (border) {
        rgba[i] = 3;
        rgba[i + 1] = 79;
        rgba[i + 2] = 70;
        rgba[i + 3] = 255; // #034f46 Fjord Green frame
      } else {
        rgba[i] = 239;
        rgba[i + 1] = 234;
        rgba[i + 2] = 223;
        rgba[i + 3] = 255; // #efeadf Ivory Mist
      }
    }
  }
  const bs = 280;
  const bx = Math.round((w - bs) / 2);
  const by = Math.round((h - bs) / 2);
  for (let y = 0; y < bs; y++) {
    for (let x = 0; x < bs; x++) {
      const nx = (x / bs) * 64;
      const ny = (y / bs) * 64;
      const destI = ((by + y) * w + (bx + x)) * 4;
      const inOuterDoc =
        nx >= 17 &&
        nx < 48 &&
        ny >= 12 &&
        ny < 52 &&
        !(ny < 14 && nx >= 38) &&
        !(ny < 16 && nx >= 40) &&
        !(ny < 18 && nx >= 42) &&
        !(ny < 20 && nx >= 44) &&
        !(ny < 22 && nx >= 46);
      const inInnerBody =
        nx >= 20 &&
        nx < 45 &&
        ny >= 15 &&
        ny < 49 &&
        !(nx >= 35 && ny < 25);
      const inFoldWindow =
        nx >= 38 &&
        nx < 43 &&
        ny >= 17 &&
        ny < 22 &&
        !(ny < 18 && nx >= 39) &&
        !(ny < 20 && nx >= 41);
      const inLine =
        (nx >= 22 && nx < 42 && ny >= 29.5 && ny < 32.3) ||
        (nx >= 22 && nx < 42 && ny >= 36 && ny < 38.8) ||
        (nx >= 22 && nx < 35.5 && ny >= 42.5 && ny < 45.3);

      if ((inOuterDoc && !inInnerBody && !inFoldWindow) || inLine) {
        rgba[destI] = 24;
        rgba[destI + 1] = 24;
        rgba[destI + 2] = 22;
        rgba[destI + 3] = 255;
      }
    }
  }
  return encodePng(w, h, rgba);
}

const p16 = drawDropIcon(16);
const p32 = drawDropIcon(32);

fs.mkdirSync("public/icons", { recursive: true });
fs.writeFileSync("public/favicon-16x16.png", p16);
fs.writeFileSync("public/favicon-32x32.png", p32);
fs.writeFileSync("public/favicon-48x48.png", drawDropIcon(48));
fs.writeFileSync("public/logo.png", drawDropIcon(512));
fs.writeFileSync("src/app/apple-icon.png", drawDropIcon(180));
fs.writeFileSync("src/app/favicon.ico", encodeIco([p16, p32], [16, 32]));
fs.writeFileSync("public/icons/icon-192x192.png", drawDropIcon(192));
fs.writeFileSync("public/icons/icon-512x512.png", drawDropIcon(512));
fs.writeFileSync("public/og-image.png", drawOgImage());
console.log("Generated all Image 6 DROP icons, favicon.ico, and OG image cleanly.");
