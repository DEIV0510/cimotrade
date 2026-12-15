import type { APIRoute } from 'astro';
import { LANGS, SITE, ruta } from '../lib/site.ts';

export const GET: APIRoute = () => {
  const urls = ['/', '/about-us/', '/products/'].flatMap((p) => {
    const alt = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE.url}${ruta(l, p)}"/>`).join('\n');
    return LANGS.map((l) => `  <url>\n    <loc>${SITE.url}${ruta(l, p)}</loc>\n${alt}\n  </url>`);
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
