// Datos generales de cimotrade.com. Todo sale de la web actual del cliente:
// correo, WhatsApp (chat de la web) y textos. No se inventan teléfonos, dirección ni cifras.
export type Lang = 'en' | 'es';
export type Txt = Record<Lang, string>;
export const LANGS: Lang[] = ['en', 'es'];

export const SITE = {
  url: 'https://cimotrade.com',
  nombre: 'C.I. Motrade',
  email: 'sales@cimotrade.com',
  telefono: '+57 318 516 2999',
  whatsapp: '573185162999',
  gruppoUrl: 'https://moranogruppo.com/',
  descripcion: {
    en: 'International trading company connecting raw materials and finished products of the Colombian palm oil sector with the Americas, the Caribbean, the United States and Europe.',
    es: 'Comercializadora internacional que conecta materias primas y productos terminados del sector palmero colombiano con América, el Caribe, Estados Unidos y Europa.',
  },
};

export const GRUPO = [
  { nombre: 'Morano Gruppo', url: 'https://moranogruppo.com/' },
  { nombre: 'Morano USA', url: 'https://moranousa.com/' },
  { nombre: 'Morano Europe', url: 'https://moranoeurope.com/' },
];

/** Las direcciones son las de siempre: inglés en la raíz y español en /es/. */
export const ruta = (lang: Lang, p = '/') => (lang === 'en' ? p : `/es${p}`);
export const otro = (lang: Lang): Lang => (lang === 'en' ? 'es' : 'en');

export const wa = (texto: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`;

export const NAV: { p: string; label: Txt }[] = [
  { p: '/about-us/', label: { en: 'About us', es: 'Nosotros' } },
  { p: '/products/', label: { en: 'Products', es: 'Productos' } },
];

/** Rótulos de la interfaz. */
export const UI = {
  inicio: { en: 'Home', es: 'Inicio' },
  contacto: { en: 'Contact', es: 'Contacto' },
  cotizar: { en: 'Request a quote', es: 'Solicitar cotización' },
  menu: { en: 'Menu', es: 'Menú' },
  cerrar: { en: 'Close', es: 'Cerrar' },
  saltar: { en: 'Skip to content', es: 'Saltar al contenido' },
  principal: { en: 'Main', es: 'Principal' },
  parteDe: { en: 'Part of', es: 'Parte de' },
  whatsapp: { en: 'Chat on WhatsApp', es: 'Escribir por WhatsApp' },
  waCorto: { en: 'Write to us', es: 'Escríbanos' },
  waMensaje: {
    en: 'Hello C.I. Motrade, I would like information about your products.',
    es: 'Hola C.I. Motrade, quiero información sobre sus productos.',
  },
  // Enlace al otro idioma: siempre escrito en el idioma de destino.
  cambiar: { en: 'Español', es: 'English' },
  cambiarCorto: { en: 'ES', es: 'EN' },
} satisfies Record<string, Txt>;
