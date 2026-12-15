// Logotipo de C.I. Motrade a partir del archivo oficial de cimotrade.com
// (Desktop\MATERIAL-CLIENTES\cimotrade\web-actual\fotos\2025_10_LOGO-C.I-MOTRADE-e1761669258415.png).
// No se redibuja nada: se quita el fondo blanco y se recorta el margen.
//
// Salidas (public/brand):
//   motrade.png        gris y rojo, para fondos claros
//   motrade-claro.png  el gris pasa a blanco; la «M» y el globo siguen en rojo (fondo oscuro)
//   ../favicon-32.png, ../apple-touch-icon.png, ../icon-192.png, ../icon-512.png:
//                      el globo del logotipo en blanco sobre el rojo de la marca
// y src/data/brand.json con las medidas.
//
// Uso: npm run brand
import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const FOTOS = join(homedir(), 'Desktop', 'MATERIAL-CLIENTES', 'cimotrade', 'web-actual', 'fotos');
const SRC = join(FOTOS, '2025_10_LOGO-C.I-MOTRADE-e1761669258415.png');
// Ícono del sitio de WordPress: el mismo globo, más grande (512 px).
const GLOBO = join(FOTOS, '2025_10_cropped-LOGO-C.I-MOTRADE-e1761669258415.png');
const OUT = join(root, 'public', 'brand');
mkdirSync(OUT, { recursive: true });

const ROJO = [196, 32, 38]; // rojo del logotipo
const GRIS = [110, 111, 113]; // gris del logotipo
const ROJO_CLARO = [226, 62, 68]; // el mismo rojo, más luminoso para leerse sobre gris oscuro

/** Fondo blanco → transparente: cada píxel es tinta (roja o gris) sobre blanco. */
async function sinFondo(file, claro) {
  const { data, info } = await sharp(file).flatten({ background: '#fff' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const [r, g, b] = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];
    const rojo = r - Math.min(g, b) > 24;
    const tinta = rojo ? ROJO : GRIS;
    const canal = rojo ? 1 : 0; // el verde es el que más baja en el rojo
    const v = rojo ? (g + b) / 2 : (r + g + b) / 3;
    const a = Math.max(0, Math.min(1, (255 - v) / (255 - (rojo ? (tinta[1] + tinta[2]) / 2 : tinta[canal]))));
    const fin = claro ? (rojo ? ROJO_CLARO : [255, 255, 255]) : tinta;
    px[i * 4] = fin[0];
    px[i * 4 + 1] = fin[1];
    px[i * 4 + 2] = fin[2];
    px[i * 4 + 3] = Math.round(a * 255);
  }
  return sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}

const medidas = {};
for (const [nombre, claro] of [['motrade', false], ['motrade-claro', true]]) {
  const recortado = await sharp(await sinFondo(SRC, claro)).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 8 }).png({ compressionLevel: 9 }).toBuffer();
  const m = await sharp(recortado).metadata();
  medidas[nombre] = { width: m.width, height: m.height };
  await sharp(recortado).toFile(join(OUT, `${nombre}.png`));
}

// Ícono: el globo (zona central del ícono actual), en blanco sobre rojo.
const { data, info } = await sharp(GLOBO).extract({ left: 88, top: 88, width: 340, height: 340 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const px = Buffer.alloc(info.width * info.height * 4, 255);
for (let i = 0; i < info.width * info.height; i++) {
  const v = (data[i * 3 + 1] + data[i * 3 + 2]) / 2;
  // Fuera del globo asoma la «T» del logotipo: no entra en el ícono.
  const fuera = Math.hypot((i % info.width) - 166, Math.floor(i / info.width) - 169) > 170;
  px[i * 4 + 3] = fuera ? 0 : Math.round(Math.max(0, Math.min(1, (255 - v) / 215)) * 255);
}
const globo = await sharp(px, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
for (const [size, file] of [[32, 'favicon-32.png'], [180, 'apple-touch-icon.png'], [192, 'icon-192.png'], [512, 'icon-512.png']]) {
  const lado = Math.round(size * (size === 32 ? 0.9 : 0.72));
  await sharp({ create: { width: size, height: size, channels: 4, background: { r: ROJO[0], g: ROJO[1], b: ROJO[2], alpha: 1 } } })
    .composite([{ input: await sharp(globo).resize(lado, lado).toBuffer() }])
    .png({ compressionLevel: 9 })
    .toFile(join(root, 'public', file));
}
for (const n of ['gruppo-v', 'gruppo-v-reverse']) {
  const m = await sharp(join(OUT, `${n}.png`)).metadata();
  medidas[n] = { width: m.width, height: m.height };
}
writeFileSync(join(root, 'src', 'data', 'brand.json'), JSON.stringify(medidas, null, 2) + '\n');
console.log(medidas);
