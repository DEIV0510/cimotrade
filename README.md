# C.I. Motrade — cimotrade.com

Web de C.I. Motrade (grupo Morano Gruppo): comercializadora internacional de aceite de palma y sus derivados.
Estática, hecha con Astro, en inglés (`/`) y español (`/es/`).

| Inglés | Español |
| --- | --- |
| `/` | `/es/` |
| `/about-us/` | `/es/about-us/` |
| `/products/` | `/es/products/` |

Son las mismas direcciones de la web anterior; las que ya no existen se redirigen desde `vercel.json`.

## Comandos

```
npm install
npm run dev       # desarrollo
npm run check     # tipos
npm run build     # compila en dist/
npm run images    # fotos → AVIF, WebP y JPG (ONLY=nombre para una sola)
npm run brand     # logos e íconos
npm run wp        # compila y arma el plugin de WordPress en dist-wp/
```

## Dónde se cambia cada cosa

- Correo, WhatsApp, menú y textos de la interfaz: `src/lib/site.ts`
- Textos de las páginas y productos: `src/data/contenido.ts`
- Páginas: `src/vistas/` (una por página, sirve para los dos idiomas)
- Estilos: `src/styles/base.css` (colores y letra) y `src/styles/site.css`

## Formulario

No guarda datos ni usa servidor: arma el mensaje y abre WhatsApp o el correo del visitante.

## Publicar en el dominio

El dominio está en WordPress. `npm run wp` genera en `dist-wp/`:

1. `ci-motrade-web.zip` — plugin (Plugins → Añadir nuevo → Subir plugin).
2. `ci-motrade-imagenes-N.zip` — fotos (Ajustes → Web C.I. Motrade → Subir imágenes).

En vivo desde el 19 de diciembre de 2026 (versión 1.0.3). Para actualizar: subir el ZIP nuevo y elegir «Reemplazar el actual
con el subido»; después, en hPanel → cimotrade.com → Tablero, «Limpiar caché» (el CDN de Hostinger guarda las páginas).

Al activarlo por primera vez solo lo ven los administradores conectados. Se publica con la casilla «Publicar la web nueva» de
Ajustes → Web C.I. Motrade. Al desactivar el plugin vuelve la web anterior. Un push a `main` sí actualiza cimotrade.vercel.app
(enlace de revisión), pero no el dominio.

## Fotos

Las dos de ISO tanques son de Pexels (8724849 y 906484, uso comercial libre) y conviene cambiarlas por propias. El mapa de
puntos se genera con `scripts/brand/build-map.mjs`.

## Textos

Salen de la web anterior. En «Fatty oils» y «Special blends» las descripciones estaban cruzadas en los dos idiomas;
aquí están en su sitio.
