import fs from "node:fs";
import path from "node:path";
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
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const raw = Buffer.alloc(height * (1 + width * 4));
  for (let y = 0; y < height; y++) {
    const rowStart = y * (1 + width * 4);
    raw[rowStart] = 0; // filter none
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

  const pad = Math.max(1, Math.round(size * 0.05));
  const bw = Math.max(1, Math.round(size * 0.06));
  const rad = Math.round(size * 0.22);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Rounded rect distance
      const rx = Math.max(pad + rad - x, 0, x - (size - 1 - pad - rad));
      const ry = Math.max(pad + rad - y, 0, y - (size - 1 - pad - rad));
      const dist = Math.hypot(rx, ry);
      if (
        x >= pad &&
        x < size - pad &&
        y >= pad &&
        y < size - pad &&
        dist <= rad + 0.5
      ) {
        const isBorder =
          dist >= rad - bw + 0.5 ||
          x < pad + bw ||
          x >= size - pad - bw ||
          y < pad + bw ||
          y >= size - pad - bw;
        if (isBorder) {
          setPx(x, y, 20, 20, 20, 255); // #141414
        } else {
          setPx(x, y, 255, 230, 109, 255); // #FFE66D pastel yellow
        }
      }
    }
  }

  // Normalized 0..64 coordinate drawing for pixel-document character
  const inDoc = (nx, ny) => {
    if (nx < 19 || nx >= 45 || ny < 13 || ny >= 49) return false;
    if (ny < 17 && nx >= 37) return false;
    if (ny < 21 && nx >= 41) return false;
    return true;
  };
  const inHighlight = (nx, ny) => nx >= 23 && nx < 32 && ny >= 17 && ny < 20;
  const inEye = (nx, ny) =>
    ny >= 29 && ny < 32 && ((nx >= 25 && nx < 30) || (nx >= 34 && nx < 39));
  const inSmile = (nx, ny) =>
    (ny >= 35 && ny < 37.5 && ((nx >= 27 && nx < 30) || (nx >= 34 && nx < 37))) ||
    (ny >= 37.5 && ny < 40 && nx >= 30 && nx < 34);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x / size) * 64;
      const ny = (y / size) * 64;

      if (inDoc(nx - 3, ny - 3) && !inDoc(nx, ny)) {
        setPx(x, y, 180, 165, 100, 255); // subtle pixel shadow
      }
      if (inDoc(nx, ny)) {
        if (inHighlight(nx, ny) || inEye(nx, ny) || inSmile(nx, ny)) {
          setPx(x, y, 250, 247, 240, 255); // #FAF7F0 cream
        } else {
          setPx(x, y, 20, 20, 20, 255); // #141414 ink
        }
      }
    }
  }

  return encodePng(size, size, rgba);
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
        rgba[i] = 20;
        rgba[i + 1] = 20;
        rgba[i + 2] = 20;
        rgba[i + 3] = 255;
      } else {
        rgba[i] = 250;
        rgba[i + 1] = 247;
        rgba[i + 2] = 240;
        rgba[i + 3] = 255;
      }
    }
  }
  // Center pastel yellow badge
  const bx = 460;
  const by = 175;
  const bs = 280;
  const iconPng = drawDropIcon(bs);
  // Stamp icon into OG center using simple pixel-doc geometry
  for (let y = 0; y < bs; y++) {
    for (let x = 0; x < bs; x++) {
      const nx = (x / bs) * 64;
      const ny = (y / bs) * 64;
      const destI = ((by + y) * w + (bx + x)) * 4;
      const isEdge = nx < 4 || nx >= 60 || ny < 4 || ny >= 60;
      const inDoc =
        nx >= 19 &&
        nx < 45 &&
        ny >= 13 &&
        ny < 49 &&
        !(ny < 17 && nx >= 37) &&
        !(ny < 21 && nx >= 41);
      const inFace =
        (nx >= 23 && nx < 32 && ny >= 17 && ny < 20) ||
        (ny >= 29 && ny < 32 && ((nx >= 25 && nx < 30) || (nx >= 34 && nx < 39))) ||
        (ny >= 35 && ny < 37.5 && ((nx >= 27 && nx < 30) || (nx >= 34 && nx < 37))) ||
        (ny >= 37.5 && ny < 40 && nx >= 30 && nx < 34);
      if (isEdge || (inDoc && !inFace)) {
        rgba[destI] = 20;
        rgba[destI + 1] = 20;
        rgba[destI + 2] = 20;
        rgba[destI + 3] = 255;
      } else if (inFace) {
        rgba[destI] = 250;
        rgba[destI + 1] = 247;
        rgba[destI + 2] = 240;
        rgba[destI + 3] = 255;
      } else {
        rgba[destI] = 255;
        rgba[destI + 1] = 230;
        rgba[destI + 2] = 109;
        rgba[destI + 3] = 255;
      }
    }
  }
  void iconPng;
  return encodePng(w, h, rgba);
}

fs.mkdirSync("public/icons", { recursive: true });
fs.writeFileSync("public/favicon-16x16.png", drawDropIcon(16));
fs.writeFileSync("public/favicon-32x32.png", drawDropIcon(32));
fs.writeFileSync("public/favicon-48x48.png", drawDropIcon(48));
fs.writeFileSync("public/logo.png", drawDropIcon(512));
fs.writeFileSync("src/app/apple-icon.png", drawDropIcon(180));
fs.writeFileSync("public/icons/icon-192x192.png", drawDropIcon(192));
fs.writeFileSync("public/icons/icon-512x512.png", drawDropIcon(512));
fs.writeFileSync("public/og-image.png", drawOgImage());
console.log("Generated all DROP PNG icons and OG image cleanly.");
