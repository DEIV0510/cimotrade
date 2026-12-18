// Genera public/brand/mapa-<huella>.svg, el mapa de puntos de las rutas, y
// src/data/mapa.json con su nombre. Datos: Natural Earth 1:50m (world-atlas, dominio
// público). Se ejecuta una sola vez y el SVG se versiona; la web no carga datos geográficos.
//
// La huella va en el nombre porque /brand/ se guarda 30 días en el navegador: con un
// nombre fijo, quien ya visitó la web seguiría viendo el mapa anterior debajo de las
// rutas nuevas (pasó el 2026-12-18: puntos corridos en el iPhone del cliente).
//
// Uso (con world-atlas, topojson-client y d3-geo instalados en otra carpeta):
//   node scripts/brand/build-map.mjs <ruta a node_modules>
import { createRequire } from 'node:module';
import { writeFileSync, readdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const mods = process.argv[2];
if (!mods) throw new Error('Indique la carpeta node_modules con world-atlas, topojson-client y d3-geo');
const require = createRequire(join(mods, 'x.js'));
const { feature } = require('topojson-client');
const { geoContains } = require('d3-geo');
const atlas = require('world-atlas/land-50m.json');
const land = feature(atlas, atlas.objects.land);

// Encuadre: de América a India. Si cambia, cambian también Mapa.astro y site.css.
const LON0 = -125, LON1 = 101, LAT0 = -43, LAT1 = 70;
const K = 6; // unidades del SVG por grado
const STEP = 2; // grados entre puntos
const W = (LON1 - LON0) * K;
const H = (LAT1 - LAT0) * K;

let d = '';
let n = 0;
for (let lat = LAT1 - STEP / 2; lat > LAT0; lat -= STEP) {
  for (let lon = LON0 + STEP / 2; lon < LON1; lon += STEP) {
    if (!geoContains(land, [lon, lat])) continue;
    d += `M${(lon - LON0) * K} ${(LAT1 - lat) * K}h0`;
    n++;
  }
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><path d="${d}" fill="none" stroke="#CBCDD0" stroke-opacity=".44" stroke-width="4.2" stroke-linecap="round"/></svg>\n`;
const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const brand = join(root, 'public', 'brand');
const archivo = `mapa-${createHash('md5').update(svg).digest('hex').slice(0, 8)}.svg`;
for (const f of readdirSync(brand)) if (/^mapa-.*\.svg$/.test(f) && f !== archivo) rmSync(join(brand, f));
writeFileSync(join(brand, archivo), svg);
writeFileSync(join(root, 'src', 'data', 'mapa.json'), JSON.stringify({ src: `/brand/${archivo}`, width: W, height: H }) + '\n');
console.log(`Mapa ${archivo} ${W}×${H}: ${n} puntos, ${(d.length / 1024).toFixed(1)} KB`);
