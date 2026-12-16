// Optimiza las fotografías de C.I. Motrade: las de cimotrade.com, las de despacho y
// producto del mismo grupo (Morano Gruppo) y dos de ISO tanques de Pexels (uso comercial
// libre), todas en Desktop\MATERIAL-CLIENTES. Cambia formato y tamaño y, si la foto trae
// un cuarto dato, la encuadra [izquierda, arriba, ancho, alto] en fracciones. No retoca.
// Salida: public/img/<nombre>-<ancho>.{avif,webp,jpg} + src/data/images.json + og-motrade.jpg.
//
// Uso: npm run images            (todas)
//      ONLY=barco npm run images (solo esas; conserva el resto del manifiesto)
import sharp from 'sharp';
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const MATERIAL = process.argv[2] || join(homedir(), 'Desktop', 'MATERIAL-CLIENTES');
const OUT = join(root, 'public', 'img');
mkdirSync(OUT, { recursive: true });

// Versión corta del contenido: va como ?v= en las URL, así un celular que guardó
// una versión anterior con el mismo nombre (caché de 30 días) descarga la nueva.
const hash = (buf) => createHash('md5').update(buf).digest('hex').slice(0, 8);

const WEB = 'cimotrade/web-actual/fotos/';
const PHOTOS = {
  'planta': [WEB + '2025_10_WhatsApp-Image-2025-10-30-at-09.27.46-scaled.jpeg', 'foto'],
  'planta-aerea': [WEB + '2025_10_WhatsApp-Image-2025-10-30-at-09.33.53-1.jpeg', 'foto'],
  'cisternas': [WEB + '2025_10_WhatsApp-Image-2025-10-30-at-09.33.53.jpeg', 'foto'], // carrotanques entrando a la planta
  'extractora': [WEB + '2025_10_WhatsApp-Image-2025-10-30-at-09.27.47-scaled.jpeg', 'foto'],
  'tanques': [WEB + '2025_10_Indutrade-2.webp', 'foto'],
  'barco': [WEB + '2025_10_lav6hbcg2no.jpg', 'grande'],
  'fruto-aceite': [WEB + '2025_10_Indutrade.webp', 'foto'],
  // ISO tanques (Pexels 8724849 y 906484): portada y proceso de exportación
  'iso-tanques': ['cimotrade/iso-tanques-pexels/pexels-photo-8724849.jpeg', 'grande', [0, 0.07, 0.87, 0.62]],
  'iso-tanque-patio': ['cimotrade/iso-tanques-pexels/pexels-photo-906484.jpeg', 'foto', [0.02, 0.06, 0.45, 0.94]],
  // Grupo
  'tanques-planta': ['morano-gruppo/web-actual/2026_10_Morano-Gruppo-scaled.jpeg', 'foto'],
  'contenedor-cajas': ['bio-industria/web-actual/2026-12-02_contenedor-cajas.jpeg', 'foto'],
  'puerto': ['morano-gruppo/web-actual/2026_08_william-william-NndKt2kF1L4-unsplash-scaled.jpg', 'foto'],
  'contenedor': ['bio-industria/web-actual/2026-12-02_exportacion-montacargas-el-tesoro.jpeg', 'foto'],
  'oleina': ['aceite-el-tesoro/web-actual/fotos/2026_10_Oleina.jpeg', 'foto'],
};
const WIDTHS = { grande: [640, 960, 1280, 1600], foto: [480, 800, 1280] };

const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
const MANIFEST = join(root, 'src', 'data', 'images.json');
const previous = ONLY && existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
const manifest = {};
for (const [name, [file, kind, recorte]] of Object.entries(PHOTOS)) {
  if (ONLY && !ONLY.includes(name)) {
    if (previous[name]) manifest[name] = previous[name];
    continue;
  }
  const input = join(MATERIAL, file);
  if (!existsSync(input)) throw new Error(`Falta el original: ${file}`);
  let base = await sharp(input).rotate().flatten({ background: '#ffffff' }).png().toBuffer();
  if (recorte) {
    const m = await sharp(base).metadata();
    const [left, top, w, h] = [recorte[0] * m.width, recorte[1] * m.height, recorte[2] * m.width, recorte[3] * m.height].map(Math.floor);
    base = await sharp(base).extract({ left, top, width: w, height: h }).png().toBuffer();
  }
  const { width, height } = await sharp(base).metadata();
  const widths = [...new Set(WIDTHS[kind].map((w) => Math.min(w, width)))];
  for (const w of widths) {
    const pipe = sharp(base).resize({ width: w, withoutEnlargement: true });
    await pipe.clone().avif({ quality: 54, effort: 6 }).toFile(join(OUT, `${name}-${w}.avif`));
    await pipe.clone().webp({ quality: 76, effort: 6 }).toFile(join(OUT, `${name}-${w}.webp`));
    await pipe.clone().jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(join(OUT, `${name}-${w}.jpg`));
  }
  manifest[name] = { width, height, widths, v: hash(readFileSync(input)) };
  console.log(name, `${width}×${height}`, widths.join('/'));
}

// Imagen para redes (1200×630): el barco + sombra + logotipo claro.
const lock = await sharp(join(root, 'public', 'brand', 'motrade-claro.png')).resize({ width: 720 }).png().toBuffer();
const lm = await sharp(lock).metadata();
const shade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#16171a" fill-opacity=".66"/></svg>`);
await sharp(join(MATERIAL, PHOTOS['barco'][0]))
  .resize(1200, 630, { fit: 'cover' })
  .composite([
    { input: shade, top: 0, left: 0 },
    { input: lock, top: Math.round((630 - lm.height) / 2), left: Math.round((1200 - lm.width) / 2) },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(join(OUT, 'og-motrade.jpg'));

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log(`${Object.keys(manifest).length} fotos → src/data/images.json`);
