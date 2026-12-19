// Textos de C.I. Motrade en inglés y español. Vienen de la web actual del cliente
// (2026-12-15); solo se corrigió la redacción del español, que era traducción automática.
import type { Txt } from '../lib/site.ts';

export const HOME = {
  titulo: { en: ['Connecting markets,', 'delivering quality.'], es: ['Conectando mercados,', 'entregando calidad.'] },
  sub: {
    en: 'An international trading company for palm oil raw materials and finished products. From Colombia to the world.',
    es: 'Comercializadora internacional de materias primas y productos terminados de palma. De Colombia al mundo.',
  },
  franja: {
    en: ['Raw materials and finished products', 'Integrated logistics', 'Tailor-made fat blends', 'Traceability in every transaction'],
    es: ['Materias primas y productos terminados', 'Logística integral', 'Mezclas de grasas a la medida', 'Trazabilidad en cada operación'],
  },

  rutaTitulo: { en: ['From Colombia', 'to the most demanding markets.'], es: ['De Colombia', 'a los mercados más exigentes.'] },
  rutaTexto: {
    en: 'We connect finished products and raw materials from the palm oil sector with the United States, Central America, the Caribbean, South America, Europe, Africa and India.',
    es: 'Conectamos productos terminados y materias primas del sector palmero con Estados Unidos, Centroamérica, el Caribe, Sudamérica, Europa, África e India.',
  },

  quienesTitulo: {
    en: 'We transform production into expansion, partnerships into results, and opportunities into real growth.',
    es: 'Transformamos producción en expansión, alianzas en resultados y oportunidades en crecimiento real.',
  },
  quienes: {
    en: [
      'We operate with international standards, absolute compliance, and a logistics network that guarantees efficiency, traceability, and security in every transaction.',
      'We are driven by a clear vision: to bring the quality of our industry to the world and the best business opportunities to our country.',
    ],
    es: [
      'Operamos con estándares internacionales, cumplimiento absoluto y una red logística que garantiza eficiencia, trazabilidad y seguridad en cada operación.',
      'Nos mueve una visión clara: llevar la calidad de nuestra industria al mundo y traer al país las mejores oportunidades de negocio.',
    ],
  },

  productosTitulo: { en: ['Palm oil', 'and its derivatives.'], es: ['Aceite de palma', 'y sus derivados.'] },
  productosTexto: {
    en: 'Our specialty is providing tailored raw materials to meet your needs.',
    es: 'Nuestra especialidad es suministrar materias primas a la medida de sus necesidades.',
  },

  comoTitulo: { en: ['How we work', 'with our clients.'], es: ['Cómo trabajamos', 'con nuestros clientes.'] },
  como: [
    {
      titulo: { en: 'Tailored solutions', es: 'Soluciones a la medida' },
      texto: {
        en: 'We adjust the required fat profiles to align with each client’s processes and standards.',
        es: 'Ajustamos los perfiles de grasa requeridos a los procesos y estándares de cada cliente.',
      },
      foto: 'extractora',
      alt: { en: 'Inside a palm oil extraction plant in Colombia', es: 'Interior de una planta extractora de aceite de palma en Colombia' },
    },
    {
      titulo: { en: 'Safety in every process', es: 'Seguridad en cada proceso' },
      texto: {
        en: 'Our methods and outcomes remain consistent, reliable, and of the highest quality.',
        es: 'Nuestros métodos y resultados son consistentes, confiables y de la más alta calidad.',
      },
      foto: 'planta',
      alt: { en: 'Palm oil processing plant in Colombia', es: 'Planta de procesamiento de aceite de palma en Colombia' },
    },
    {
      titulo: { en: 'Global reach', es: 'Alcance global' },
      texto: {
        en: 'A broad network of shipping partners and a versatile, efficient international logistics system.',
        es: 'Una amplia red de aliados de transporte y un sistema logístico internacional versátil y eficiente.',
      },
      foto: 'contenedor',
      alt: { en: 'Forklift loading palletized product into a container', es: 'Montacargas cargando producto paletizado en un contenedor' },
    },
  ],

  distancia: { en: ['Bridging distances is part', 'of our daily work.'], es: ['Acortar distancias es parte', 'de nuestro trabajo diario.'] },

  procesoTitulo: { en: ['The export process,', 'from tank to ship.'], es: ['El proceso de exportación,', 'del tanque al buque.'] },
  proceso: [
    {
      titulo: { en: 'Storage', es: 'Almacenamiento' },
      texto: { en: 'Product in tanks, ready for dispatch.', es: 'Producto en tanques, listo para despacho.' },
      foto: 'tanques-planta',
      alt: { en: 'Palm oil storage tanks at the plant', es: 'Tanques de almacenamiento de aceite de palma en la planta' },
    },
    {
      titulo: { en: 'Transport', es: 'Transporte' },
      texto: { en: 'Our own transport fleet.', es: 'Flota de transporte propia.' },
      foto: 'cisternas',
      alt: { en: 'Tank trucks at the plant entrance', es: 'Carrotanques en la entrada de la planta' },
    },
    {
      titulo: { en: 'ISO tanks', es: 'ISO tanques' },
      texto: { en: 'Bulk liquids for export.', es: 'Líquidos a granel para exportación.' },
      foto: 'iso-tanque-patio',
      alt: { en: 'Reach stacker moving an ISO tank in a container yard', es: 'Grúa de patio moviendo un ISO tanque entre contenedores' },
    },
    {
      titulo: { en: 'Containers', es: 'Contenedores' },
      texto: { en: 'Handling and filling of containers.', es: 'Manejo y llenado de contenedores.' },
      foto: 'contenedor-cajas',
      alt: { en: 'Container loaded with boxes of finished product', es: 'Contenedor cargado con cajas de producto terminado' },
    },
    {
      titulo: { en: 'Port', es: 'Puerto' },
      texto: { en: 'We operate as port operators.', es: 'Actuamos como operadores portuarios.' },
      foto: 'puerto',
      alt: { en: 'Container ship leaving port, escorted by tugboats', es: 'Buque portacontenedores saliendo de puerto con remolcadores' },
    },
  ],
} as const;

/** Mercados del mapa de rutas (África e India los pidió el cliente el 2026-12-16). */
export const MERCADOS: { id: string; nombre: Txt }[] = [
  { id: 'usa', nombre: { en: 'United States', es: 'Estados Unidos' } },
  { id: 'centro', nombre: { en: 'Central America', es: 'Centroamérica' } },
  { id: 'caribe', nombre: { en: 'The Caribbean', es: 'El Caribe' } },
  { id: 'america', nombre: { en: 'South America', es: 'Sudamérica' } },
  { id: 'europa', nombre: { en: 'Europe', es: 'Europa' } },
  { id: 'africa', nombre: { en: 'Africa', es: 'África' } },
  { id: 'india', nombre: { en: 'India', es: 'India' } },
];

export const VALOR = {
  logistica: {
    titulo: { en: 'Integrated logistics', es: 'Logística integral' },
    texto: {
      en: 'We manage comprehensive logistics based on versatility, efficiency, and traceability, operating as port operators with our own transport fleet and expertise in container handling and filling.',
      es: 'Gestionamos una logística integral basada en versatilidad, eficiencia y trazabilidad, como operadores portuarios con flota de transporte propia y experiencia en el manejo y llenado de contenedores.',
    },
  },
  desarrollo: {
    titulo: { en: 'Specialized product development', es: 'Desarrollo de productos especializados' },
    texto: {
      en: 'We have the capability to research and develop specialized fat blends and products, offering differentiated oleochemicals for industries including food, plastics, cosmetics, and pharmaceuticals.',
      es: 'Tenemos la capacidad de investigar y desarrollar mezclas y productos grasos especializados, con oleoquímicos diferenciados para industrias como la alimentaria, la del plástico, la cosmética y la farmacéutica.',
    },
  },
} satisfies Record<string, { titulo: Txt; texto: Txt }>;

export const ABOUT = {
  titulo: { en: ['Creating value', 'for our partners.'], es: ['Creamos valor', 'para nuestros aliados.'] },
  lead: {
    en: 'We are a marketer of raw materials, primarily vegetable fats and oils, along with other inputs for the oleochemical, soap, and food industries.',
    es: 'Comercializamos materias primas, principalmente grasas y aceites vegetales, junto con otros insumos para las industrias oleoquímica, jabonera y de alimentos.',
  },
  texto: {
    en: [
      'High-quality, tailor-made products, with reliable delivery and service excellence.',
      'Our focus is on creating value for our partners, both suppliers and clients. We rely on a broad network of shipping partners and a versatile, efficient international logistics system.',
    ],
    es: [
      'Productos de alta calidad y a la medida, con entregas confiables y un servicio excelente.',
      'Nuestro enfoque es crear valor para nuestros aliados, tanto proveedores como clientes. Contamos con una amplia red de aliados de transporte y un sistema logístico internacional versátil y eficiente.',
    ],
  },
  principios: [
    {
      titulo: { en: 'Mission', es: 'Misión' },
      texto: {
        en: 'To provide a transparent logistics process that ensures customer satisfaction and fosters long-term relationships, while generating efficiency.',
        es: 'Ofrecer un proceso logístico transparente que asegure la satisfacción del cliente, fomente relaciones de largo plazo y genere eficiencia.',
      },
    },
    {
      titulo: { en: 'Vision', es: 'Visión' },
      texto: {
        en: 'Generating value for our customers and business partners and, in doing so, becoming their main supplier of oils, fats, and other raw materials.',
        es: 'Generar valor para nuestros clientes y aliados comerciales y, al hacerlo, ser su principal proveedor de aceites, grasas y otras materias primas.',
      },
    },
    {
      titulo: { en: 'Added value', es: 'Valor agregado' },
      texto: {
        en: 'We are customer-centric, purpose-driven, and committed to creating positive service experiences.',
        es: 'Nos centramos en el cliente, trabajamos con propósito y nos comprometemos a crear experiencias de servicio positivas.',
      },
    },
    {
      titulo: { en: 'Social responsibility', es: 'Responsabilidad social' },
      texto: {
        en: 'We are committed to operations that minimize our ecological footprint as much as possible.',
        es: 'Nos comprometemos con operaciones que reduzcan al máximo nuestra huella ecológica.',
      },
    },
  ],
  compromisoTitulo: {
    en: ['Committed to quality', 'and customer satisfaction.'],
    es: ['Comprometidos con la calidad', 'y la satisfacción del cliente.'],
  },
  compromisos: {
    en: [
      ['Tailor-made products', 'We develop products specifically designed to meet each client’s unique needs. Our expertise allows us to precisely adjust the required fat profiles, ensuring solutions that align with each client’s processes and standards.'],
      ['Consistent methods', 'We ensure that our methods and outcomes remain consistent, reliable, and of the highest quality. This commitment builds trust and enhances efficiency in every collaboration.'],
    ],
    es: [
      ['Productos a la medida', 'Desarrollamos productos diseñados para las necesidades de cada cliente. Nuestra experiencia nos permite ajustar con precisión los perfiles de grasa requeridos, con soluciones que se adaptan a sus procesos y estándares.'],
      ['Métodos consistentes', 'Aseguramos que nuestros métodos y resultados sean consistentes, confiables y de la más alta calidad. Este compromiso genera confianza y mejora la eficiencia en cada colaboración.'],
    ],
  },
} as const;

export interface Producto {
  id: string;
  nombre: Txt;
  sigla?: string;
  /** Una línea para los listados. */
  uso: Txt;
  parrafos: { en: string[]; es: string[] };
  aplicaciones: Txt;
  /** Datos adicionales (solo POME los trae). */
  ficha?: { k: Txt; v: Txt }[];
}

export const MATERIAS: Producto[] = [
  {
    id: 'pome',
    nombre: { en: 'POME oil', es: 'Aceite POME' },
    sigla: 'ISCC',
    uso: { en: 'Biofuels, soap, fertilizers', es: 'Biocombustibles, jabonería, fertilizantes' },
    parrafos: {
      en: [
        'A residual oil mixed with the wastewater generated as effluent from palm oil production at the extraction plant.',
        'It has high acidity and moisture content due to oxidation in industrial effluent treatment lagoons. Its characteristic color is dark reddish-brown.',
      ],
      es: [
        'Aceite residual mezclado con las aguas que salen como efluente de la producción de aceite de palma en la extractora.',
        'Tiene alta acidez y humedad por la oxidación en las lagunas de tratamiento de efluente industrial. Su color característico es rojizo oscuro a marrón.',
      ],
    },
    aplicaciones: {
      en: 'Primarily used for the production of biofuels, soap, fertilizers, and organic compost.',
      es: 'Se usa principalmente para producir biocombustibles, jabones, fertilizantes y abonos orgánicos.',
    },
    ficha: [
      { k: { en: 'Certification', es: 'Certificación' }, v: { en: 'The product is ISCC certified.', es: 'El producto cuenta con certificación ISCC.' } },
      {
        k: { en: 'Handling', es: 'Manejo' },
        v: {
          en: 'Non-flammable product. In case of spillage, wash with water and detergent. Direct contact does not pose a health risk.',
          es: 'Producto no inflamable. En caso de derrame, lave con agua y detergente. El contacto directo no genera riesgo para la salud.',
        },
      },
      {
        k: { en: 'Legal', es: 'Requisitos legales' },
        v: {
          en: 'Complies with all applicable national regulatory requirements and those of the destination countries.',
          es: 'Cumple todos los requisitos regulatorios nacionales y los aplicables en los países de destino.',
        },
      },
    ],
  },
  {
    id: 'cpo',
    nombre: { en: 'Crude palm oil', es: 'Aceite de palma crudo' },
    sigla: 'CPO',
    uso: { en: 'Edible oils, margarines, biodiesel', es: 'Aceites comestibles, margarinas, biodiésel' },
    parrafos: {
      en: [
        'Extracted from the mesocarp of the palm fruit and its varieties through mechanical or solvent extraction.',
        'It has a balanced 1:1 ratio of palmitic to oleic acid, which provides excellent oxidative stability and eliminates the need for hydrogenation. It also contains high levels of vitamin A (carotenes) and vitamin E.',
      ],
      es: [
        'Se extrae del mesocarpio del fruto de la palma y sus variedades por extracción mecánica o con solventes.',
        'Tiene una proporción equilibrada 1:1 entre ácido palmítico y ácido oleico, que le da excelente estabilidad oxidativa y elimina la necesidad de hidrogenarlo. Además, contiene altos niveles de vitamina A (carotenos) y vitamina E.',
      ],
    },
    aplicaciones: {
      en: 'Raw material for edible oils and fats (liquid oils and margarines), animal feed concentrates, soaps, biodiesel, and other products. It can be fractionated into stearin and olein, each with multiple industrial applications.',
      es: 'Materia prima para aceites y grasas comestibles (aceites líquidos y margarinas), concentrados para animales, jabones, biodiésel y otros productos. Puede fraccionarse en estearina y oleína, cada una con múltiples aplicaciones industriales.',
    },
  },
  {
    id: 'stearin',
    nombre: { en: 'Palm stearin', es: 'Estearina de palma' },
    uso: { en: 'Bakery fats, shortenings, soaps, candles', es: 'Grasas de panadería, shortenings, jabones, velas' },
    parrafos: {
      en: [
        'Solid at room temperature, it is obtained by fractionating refined, bleached, and deodorized oil after a controlled-temperature crystallization process.',
        'It is free of trans fats.',
      ],
      es: [
        'Sólida a temperatura ambiente, se obtiene al fraccionar el aceite refinado, blanqueado y desodorizado tras una cristalización a temperatura controlada.',
        'Es libre de grasas trans.',
      ],
    },
    aplicaciones: {
      en: 'Formulation of margarines, bakery fats, and shortenings, and industrial processes such as cosmetics, soaps, detergents, candles, and lubricating greases.',
      es: 'Formulación de margarinas, grasas de panadería y shortenings, y procesos industriales como cosméticos, jabones, detergentes, velas y grasas lubricantes.',
    },
  },
  {
    id: 'pko',
    nombre: { en: 'Crude palm kernel oil', es: 'Aceite de palmiste crudo' },
    sigla: 'PKO',
    uso: { en: 'Soaps, cosmetics, confectionery fats', es: 'Jabones, cosméticos, grasas de confitería' },
    parrafos: {
      en: ['Extracted from the kernel of the oil palm fruit (Elaeis guineensis Jacq.) and its varieties through mechanical or solvent extraction.'],
      es: ['Se extrae de la almendra del fruto de la palma de aceite (Elaeis guineensis Jacq.) y sus variedades por extracción mecánica o con solventes.'],
    },
    aplicaciones: {
      en: 'Raw material for soaps, cosmetics, cleaning products, and the oleochemical industry at large. It substitutes coconut oil thanks to their similar fatty acid composition, and is used in specialty fats for margarines, confectionery, and ice cream.',
      es: 'Materia prima para jabones, cosméticos, productos de limpieza y la industria oleoquímica en general. Sustituye al aceite de coco por su composición similar de ácidos grasos y se usa en grasas especiales para margarinas, confitería y helados.',
    },
  },
  // En la web anterior los textos de «Fatty oils» y «Special blends» estaban cruzados
  // (en los dos idiomas): aquí cada descripción va con su producto.
  {
    id: 'fatty-oils',
    nombre: { en: 'Fatty oils', es: 'Aceites grasos' },
    uso: { en: 'Candles, dyes, soaps, oleochemicals', es: 'Velas, tintes, jabones, oleoquímica' },
    parrafos: {
      en: ['Byproducts of the physical refining of palm oil.'],
      es: ['Subproductos de la refinación física del aceite de palma.'],
    },
    aplicaciones: {
      en: 'Raw materials for candles, textile dyes, soaps, and detergents. The calcium soaps derived from this product serve as a nutritional supplement in cattle feed. In the oleochemical industry, they are a base for fatty alcohols and their derivatives.',
      es: 'Materia prima para velas, tintes textiles, jabones y detergentes. Los jabones de calcio derivados de este producto sirven como suplemento nutricional para el ganado. En la industria oleoquímica son base para alcoholes grasos y sus derivados.',
    },
  },
  {
    id: 'special-blends',
    nombre: { en: 'Special blends', es: 'Mezclas especiales' },
    uso: { en: 'Formulated to the client’s proportions', es: 'En las proporciones que pida el cliente' },
    parrafos: {
      en: ['The result of blending the assorted products in the proportions requested by the customer.'],
      es: ['Resultado de mezclar los distintos productos en las proporciones que solicita el cliente.'],
    },
    aplicaciones: {
      en: 'Their use varies according to each customer’s plans. They are most often used in the production of detergents.',
      es: 'Su uso varía según los planes de cada cliente. Lo más frecuente es la producción de detergentes.',
    },
  },
  {
    id: 'rbd',
    nombre: { en: 'Refined palm oil', es: 'Aceite de palma refinado' },
    sigla: 'RBD',
    uso: { en: 'Liquid oils, margarines, bakery fats', es: 'Aceites líquidos, margarinas, grasas de panadería' },
    parrafos: {
      en: [
        'Obtained from the mesocarp of the oil palm fruit (Elaeis guineensis Jacq.) and its varieties through mechanical or solvent extraction. It then undergoes physical or chemical refining to remove free fatty acids, color, moisture, and impurities.',
        'A versatile and stable raw material with high nutritional value.',
      ],
      es: [
        'Se obtiene del mesocarpio del fruto de la palma de aceite (Elaeis guineensis Jacq.) y sus variedades por extracción mecánica o con solventes. Luego pasa por refinación física o química para retirar ácidos grasos libres, color, humedad e impurezas.',
        'Es una materia prima versátil y estable, con alto valor nutricional.',
      ],
    },
    aplicaciones: {
      en: 'Edible oils and fats, mainly liquid oils, margarines, and specialty bakery fats. It can be fractionated into stearin and olein, both with a wide range of industrial applications.',
      es: 'Aceites y grasas comestibles, principalmente aceites líquidos, margarinas y grasas especiales de panadería. Puede fraccionarse en estearina y oleína, ambas con una amplia gama de aplicaciones industriales.',
    },
  },
];

export const TERMINADOS: Producto[] = [
  {
    id: 'margarines',
    nombre: { en: 'Margarines and spreads', es: 'Margarinas y esparcibles' },
    uso: { en: 'Spreads, creams, baking, puff pastry', es: 'Untables, cremas, panadería, hojaldre' },
    parrafos: {
      en: [
        'Margaric fat is a blend of stearic and palmitic acids.',
        'The hardening process modifies the melting point of the oil to achieve a specific solid fat profile through hydrogenation, interesterification, or fractionation.',
      ],
      es: [
        'La grasa margárica es una mezcla de ácidos esteárico y palmítico.',
        'El proceso de endurecimiento modifica el punto de fusión del aceite para lograr un perfil específico de grasa sólida mediante hidrogenación, interesterificación o fraccionamiento.',
      ],
    },
    aplicaciones: {
      en: 'Margarines for spreads, creams, baking applications, and puff pastry.',
      es: 'Margarinas para untar, cremas, panadería, repostería y hojaldre.',
    },
  },
  {
    id: 'shortening',
    nombre: { en: 'Dietary fats (shortening)', es: 'Grasas alimentarias (shortening)' },
    uso: { en: 'Special fried foods', es: 'Frituras especiales' },
    parrafos: {
      en: ['A vegetable-based fat for food applications, solid at room temperature.'],
      es: ['Grasa de origen vegetal para uso alimentario, sólida a temperatura ambiente.'],
    },
    aplicaciones: {
      en: 'Ingredient for fried foods and other culinary preparations.',
      es: 'Ingrediente para frituras y otras preparaciones culinarias.',
    },
  },
  {
    id: 'olein',
    nombre: { en: 'Palm olein', es: 'Oleína de palma' },
    uso: { en: 'Industrial frying, edible liquid oils', es: 'Fritura industrial, aceites líquidos comestibles' },
    parrafos: {
      en: [
        'Obtained from the first fractionation of the oil after a controlled-temperature crystallization process, followed by bleaching and physical refining.',
        'It is highly stable at elevated temperatures, which makes it the preferred choice for industrial frying.',
      ],
      es: [
        'Se obtiene del primer fraccionamiento del aceite tras una cristalización a temperatura controlada, seguido de blanqueo y refinación física.',
        'Es muy estable a temperaturas elevadas, por eso es la opción preferida para la fritura industrial.',
      ],
    },
    aplicaciones: {
      en: 'Edible liquid oils, pure or blended with other vegetable oils; a variety of dried and frozen foods; margarines, creams, and confectionery.',
      es: 'Aceites líquidos comestibles, puros o mezclados con otros aceites vegetales; variedad de alimentos secos y congelados; margarinas, cremas y confitería.',
    },
  },
];

export const CATEGORIAS = [
  { id: 'raw-materials', nombre: { en: 'Raw materials', es: 'Materias primas' }, lista: MATERIAS },
  { id: 'finished-products', nombre: { en: 'Finished products', es: 'Productos terminados' }, lista: TERMINADOS },
] satisfies { id: string; nombre: Txt; lista: Producto[] }[];
