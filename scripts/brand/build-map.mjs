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
const { geoContains, geoBounds } = require('d3-geo');
const atlas = require('world-atlas/land-50m.json');
// Cada polígono por separado con su recuadro: probar un punto contra el mundo entero
// tarda minutos; así solo se prueba contra las tierras cercanas.
const tierra = feature(atlas, atlas.objects.land);
const geometrias = (tierra.features ?? [tierra]).map((x) => x.geometry);
const poligonos = geometrias.flatMap((g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates));
const partes = poligonos.map((coordinates) => {
  const f = { type: 'Feature', geometry: { type: 'Polygon', coordinates } };
  return { f, b: geoBounds(f) };
});
const land = {
  contiene: ([lon, lat]) =>
    partes.some(({ f, b: [[x0, y0], [x1, y1]] }) =>
      lat >= y0 && lat <= y1 && (x0 <= x1 ? lon >= x0 && lon <= x1 : lon >= x0 || lon <= x1) && geoContains(f, [lon, lat])
    ),
};

// Datos: de Alaska a Indochina; la web muestra de −135 a 100 (Mapa.astro). Lo que sobra a
// los lados solo sirve para que el borde se desvanezca. Si cambia, cambian también
// Mapa.astro y site.css.
const LON0 = -140, LON1 = 112, LAT0 = -43, LAT1 = 70;
const K = 6; // unidades del SVG por grado
const STEP = 2; // grados entre puntos
const W = (LON1 - LON0) * K;
const H = (LAT1 - LAT0) * K;

// Un punto por celda de 2°×2° si su centro es tierra o si al menos 3 de sus 16 muestras lo
// son: así salen el istmo de Centroamérica y las Antillas, que miden menos que una celda.
const SUB = 4;
function esTierra(lon, lat) {
  if (land.contiene([lon, lat])) return true;
  let n = 0;
  for (let i = 0; i < SUB; i++)
    for (let j = 0; j < SUB; j++) {
      const x = lon - STEP / 2 + (STEP * (i + 0.5)) / SUB;
      const y = lat - STEP / 2 + (STEP * (j + 0.5)) / SUB;
      if (land.contiene([x, y]) && ++n >= 3) return true;
    }
  return false;
}

let d = '';
let n = 0;
for (let lat = LAT1 - STEP / 2; lat > LAT0; lat -= STEP) {
  for (let lon = LON0 + STEP / 2; lon < LON1; lon += STEP) {
    if (!esTierra(lon, lat)) continue;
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
writeFileSync(join(root, 'src', 'data', 'mapa.json'), JSON.stringify({ src: `/brand/${archivo}`, width: W, height: H, lon0: LON0, lat1: LAT1, k: K }) + '\n');
console.log(`Mapa ${archivo} ${W}×${H}: ${n} puntos, ${(d.length / 1024).toFixed(1)} KB`);
