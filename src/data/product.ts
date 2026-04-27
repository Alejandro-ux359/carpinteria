import type { Product } from "../types";

export const products: Product[] = [
  {
    id: 1,
    title: "Llavero Home",
    shortDescription: "Llavero artesanal con diseño de hogar.",
    longDescription:
      "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable.",
    image: "/products/llaveroHome.webp",
    images: [
      {
        src: "/products/llaveroHome.webp",
        title: "Llavero Home",
        shortDescription: "Diseño clásico de hogar.",
        longDescription:
          "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
      {
        src: "/products/llaveroCoffee.webp",
        title: "Llavero Coffee",
        shortDescription: "Para amantes del café.",
        longDescription:
          "Llavero con forma de taza de café. Madera de nogal con acabado al óleo. Pieza única artesanal. Incluye anillo metálico. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
      {
        src: "/products/llaveroCasa.webp",
        title: "Llavero Casa",
        shortDescription: "Miniatura de casa rústica.",
        longDescription:
          "Llavero con forma de casa rústica. Madera de pino tallada a mano. Acabado envejecido con cera natural. Incluye cadena de acero. Medidas: 6cm x 4cm.",
        price: 18,
        category: "Llaveros",
      },
      {
        src: "/products/llaveroBuho.webp",
        title: "Llavero Búho",
        shortDescription: "Búho artesanal en madera.",
        longDescription:
          "Llavero con forma de búho tallado en madera de olivo. Cada pieza tiene vetas únicas. Ojos pintados a mano. Incluye anillo de acero. Medidas: 5cm x 5cm.",
        price: 20,
        category: "Llaveros",
      },
    ],
    rating: 4.8,
    reviews: 24,
    price: 15,
    category: "Llaveros",
  },
  {
    id: 2,
    title: "Mesa de Centro Rústica",
    shortDescription: "Acabado envejecido con resina epóxica de alta calidad.",
    longDescription:
      "Mesa de centro con acabado envejecido. Madera de pino tratado con resina epóxica. Perfecta para salas y espacios de estar. Dimensiones: 120cm x 60cm x 45cm.",
    image: "/products/estante.webp",
    images: [
      {
        src: "/products/estante.webp",
        title: "Llavero Home",
        shortDescription: "Diseño clásico de hogar.",
        longDescription:
          "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
      {
        src: "/products/subestantecorazon.webp",
        title: "Llavero Home",
        shortDescription: "Diseño clásico de hogar.",
        longDescription:
          "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
    ],
    rating: 5.0,
    reviews: 18,
    price: 180,
    category: "Mesas",
  },
  {
    id: 3,
    title: "Mesa Auxiliar de Nogal",
    shortDescription:
      "Compacta en nogal americano, ideal para espacios reducidos.",
    longDescription:
      "Mesa auxiliar compacta en nogal americano. Acabado al óleo natural que resalta las vetas. Peso: 8kg. Dimensiones: 50cm x 50cm x 55cm.",
    image: "/products/portaCuchillo.webp",
    rating: 4.3,
    reviews: 12,
    price: 120,
    category: "Mesas",
  },
  {
    id: 4,
    title: "Mesa de Jardín de Cedro",
    shortDescription:
      "Resistente a la intemperie con cedro rojo y tratamiento UV.",
    longDescription:
      "Mesa de exterior resistente a la intemperie. Cedro rojo con tratamiento UV. Capacidad de 6 personas. Dimensiones: 150cm x 90cm x 75cm.",
    image: "/products/portavino.webp",

    rating: 4.6,
    reviews: 15,
    price: 350,
    category: "Mesas",
  },
  {
    id: 5,
    title: "Mesa Extensible de Roble",
    shortDescription: "Mecanismo oculto, capacidad de 6 a 10 personas.",
    longDescription:
      "Mesa extensible con mecanismo oculto. Roble macizo con acabado lacado. Dimensiones cerrada: 160cm x 90cm. Extendida: 220cm x 90cm.",
    image: "/products/repisa.webp",
    images: [
      {
        src: "/products/repisa.webp",
        title: "Escritorio con Estantería",
        shortDescription: "Con estantería superior.",
        longDescription:
          "Escritorio con estantería integrada superior. Caoba con acabado satinado. Dimensiones: 140cm x 70cm x 120cm.",
        price: 650,
        category: "Mesas",
      },
      {
        src: "/products/subRepisa.webp",
        title: "Escritorio Ejecutivo",
        shortDescription: "Caoba satinado.",
        longDescription:
          "Escritorio amplio en caoba con acabado satinado. 3 cajones con guías metálicas. Dimensiones: 140cm x 70cm x 76cm.",
        price: 520,
        category: "Mesas",
      },
      {
        src: "/products/subRepisa1.webp",
        title: "Escritorio Compacto",
        shortDescription: "Versión reducida.",
        longDescription:
          "Escritorio compacto en caoba. 2 cajones. Ideal para espacios pequeños. Dimensiones: 100cm x 60cm x 76cm.",
        price: 380,
        category: "Mesas",
      },
    ],
    rating: 4.9,
    reviews: 31,
    price: 680,
    category: "Mesas",
  },
  {
    id: 6,
    title: "Mesa de Escritorio Ejecutiva",
    shortDescription: "Caoba con acabado satinado y cajones ocultos.",
    longDescription:
      "Escritorio amplio con cajones ocultos. Madera de caoba con acabado satinado. 3 cajones con guías metálicas. Dimensiones: 140cm x 70cm x 76cm.",
    image: "/products/tostonesRellenos.webp",
    rating: 4.7,
    reviews: 20,
    price: 520,
    category: "Mesas",
  },
  {
    id: 7,
    title: "Mesa de Noche Minimalista",
    shortDescription: "Diseño limpio con un cajón y repisa inferior.",
    longDescription:
      "Mesa de noche con diseño limpio. Un cajón y repisa inferior. Madera de pino con acabado natural. Dimensiones: 45cm x 35cm x 50cm.",
    image: "/products/tostones.webp",
    rating: 4.4,
    reviews: 9,
    price: 95,
    category: "Mesas",
  },
  {
    id: 8,
    title: "Mesa Plegable de Pino",
    shortDescription: "Multifuncional, perfecta para espacios pequeños.",
    longDescription:
      "Mesa plegable multifuncional. Se pliega completamente. Pino tratado con acabado mate. Abierta: 100cm x 60cm x 75cm. Plegada: 100cm x 60cm x 8cm.",
    image: "/products/portaMovilCorazon.webp",
    images: [
      {
        src: "/products/portaMovilCorazon.webp",
        title: "Mesa Plegable Estándar",
        shortDescription: "Tamaño estándar.",
        longDescription:
          "Mesa plegable estándar en pino. Abierta: 100cm x 60cm x 75cm. Plegada: 100cm x 60cm x 8cm.",
        price: 110,
        category: "Mesas",
      },
      {
        src: "/products/portaMovil2Corazon.webp",
        title: "Mesa Plegable Grande",
        shortDescription: "Tamaño familiar.",
        longDescription:
          "Mesa plegable grande para 6 personas. Pino tratado. Abierta: 150cm x 75cm x 75cm.",
        price: 160,
        category: "Mesas",
      },
    ],
    rating: 4.2,
    reviews: 7,
    price: 110,
    category: "Mesas",
  },
  {
    id: 9,
    title: "Llavero Home",
    shortDescription: "Llavero artesanal con diseño de hogar.",
    longDescription:
      "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable.",
    image: "/products/bandejaComida.webp",
    rating: 4.8,
    reviews: 24,
    price: 15,
    category: "Llaveros",
  },
  {
    id: 10,
    title: "Mesa de Centro Rústica",
    shortDescription: "Acabado envejecido con resina epóxica de alta calidad.",
    longDescription:
      "Mesa de centro con acabado envejecido. Madera de pino tratado con resina epóxica. Perfecta para salas y espacios de estar. Dimensiones: 120cm x 60cm x 45cm.",
    image: "/products/cortinero.webp",
    images: [
      {
        src: "/products/cortinero.webp",
        title: "Llavero Home",
        shortDescription: "Diseño clásico de hogar.",
        longDescription:
          "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
      {
        src: "/products/cortinero1.webp",
        title: "Llavero Home",
        shortDescription: "Diseño clásico de hogar.",
        longDescription:
          "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
    ],
    rating: 5.0,
    reviews: 18,
    price: 180,
    category: "Mesas",
  },
  {
    id: 11,
    title: "Mesa Auxiliar de Nogal",
    shortDescription:
      "Compacta en nogal americano, ideal para espacios reducidos.",
    longDescription:
      "Mesa auxiliar compacta en nogal americano. Acabado al óleo natural que resalta las vetas. Peso: 8kg. Dimensiones: 50cm x 50cm x 55cm.",
    image: "/products/cortinerodeadorno.webp",
    rating: 4.3,
    images: [
      {
        src: "/products/cortinerodeadorno.webp",
        title: "Llavero Home",
        shortDescription: "Diseño clásico de hogar.",
        longDescription:
          "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
      {
        src: "/products/cortinerodeadorno1.webp",
        title: "Llavero Home",
        shortDescription: "Diseño clásico de hogar.",
        longDescription:
          "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
    ],
    reviews: 12,
    price: 120,
    category: "Mesas",
  },
  {
    id: 12,
    title: "Mesa de Jardín de Cedro",
    shortDescription:
      "Resistente a la intemperie con cedro rojo y tratamiento UV.",
    longDescription:
      "Mesa de exterior resistente a la intemperie. Cedro rojo con tratamiento UV. Capacidad de 6 personas. Dimensiones: 150cm x 90cm x 75cm.",
    image: "/products/cortineroHoja.webp",
    images: [
      {
        src: "/products/cortineroHoja.webp",
        title: "Llavero Home",
        shortDescription: "Diseño clásico de hogar.",
        longDescription:
          "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
      {
        src: "/products/cortineroHoja1.webp",
        title: "Llavero Home",
        shortDescription: "Diseño clásico de hogar.",
        longDescription:
          "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
    ],
    rating: 4.6,
    reviews: 15,
    price: 350,
    category: "Mesas",
  },
  {
    id: 13,
    title: "Mesa Extensible de Roble",
    shortDescription: "Mecanismo oculto, capacidad de 6 a 10 personas.",
    longDescription:
      "Mesa extensible con mecanismo oculto. Roble macizo con acabado lacado. Dimensiones cerrada: 160cm x 90cm. Extendida: 220cm x 90cm.",
    image: "/products/hiloAguja.webp",

    rating: 4.9,
    reviews: 31,
    price: 680,
    category: "Mesas",
  },
  {
    id: 14,
    title: "Mesa de Escritorio Ejecutiva",
    shortDescription: "Caoba con acabado satinado y cajones ocultos.",
    longDescription:
      "Escritorio amplio con cajones ocultos. Madera de caoba con acabado satinado. 3 cajones con guías metálicas. Dimensiones: 140cm x 70cm x 76cm.",
    image: "/products/portaMovil.webp",
    rating: 4.7,
    images: [
      {
        src: "/products/portaMovil.webp",
        title: "Llavero Home",
        shortDescription: "Diseño clásico de hogar.",
        longDescription:
          "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
      {
        src: "/products/portaMovil1.webp",
        title: "Llavero Home",
        shortDescription: "Diseño clásico de hogar.",
        longDescription:
          "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
    ],
    reviews: 20,
    price: 520,
    category: "Mesas",
  },
  {
    id: 15,
    title: "Mesa de Noche Minimalista",
    shortDescription: "Diseño limpio con un cajón y repisa inferior.",
    longDescription:
      "Mesa de noche con diseño limpio. Un cajón y repisa inferior. Madera de pino con acabado natural. Dimensiones: 45cm x 35cm x 50cm.",
    image: "/products/portamovilVacio.webp",
    rating: 4.4,
    reviews: 9,
    price: 95,
    category: "Mesas",
  },
  {
    id: 16,
    title: "Mesa Plegable de Pino",
    shortDescription: "Multifuncional, perfecta para espacios pequeños.",
    longDescription:
      "Mesa plegable multifuncional. Se pliega completamente. Pino tratado con acabado mate. Abierta: 100cm x 60cm x 75cm. Plegada: 100cm x 60cm x 8cm.",
    image: "/products/portaVinodetras.webp",
    images: [
      {
        src: "/products/portaVinodetras.webp",
        title: "Mesa Plegable Estándar",
        shortDescription: "Tamaño estándar.",
        longDescription:
          "Mesa plegable estándar en pino. Abierta: 100cm x 60cm x 75cm. Plegada: 100cm x 60cm x 8cm.",
        price: 110,
        category: "Mesas",
      },
      {
        src: "/products/portaVino1.webp",
        title: "Mesa Plegable Grande",
        shortDescription: "Tamaño familiar.",
        longDescription:
          "Mesa plegable grande para 6 personas. Pino tratado. Abierta: 150cm x 75cm x 75cm.",
        price: 160,
        category: "Mesas",
      },
      {
        src: "/products/portaVino2.webp",
        title: "Mesa Plegable Grande",
        shortDescription: "Tamaño familiar.",
        longDescription:
          "Mesa plegable grande para 6 personas. Pino tratado. Abierta: 150cm x 75cm x 75cm.",
        price: 160,
        category: "Mesas",
      },
    ],
    rating: 4.2,
    reviews: 7,
    price: 110,
    category: "Mesas",
  },
  {
    id: 17,
    title: "Mesa de Jardín de Cedro",
    shortDescription:
      "Resistente a la intemperie con cedro rojo y tratamiento UV.",
    longDescription:
      "Mesa de exterior resistente a la intemperie. Cedro rojo con tratamiento UV. Capacidad de 6 personas. Dimensiones: 150cm x 90cm x 75cm.",
    image: "/products/repisaAdornos_cleaned.webp",
    images: [
      {
        src: "/products/repisaAdornos_cleaned.webp",
        title: "Mesa Plegable Estándar",
        shortDescription: "Tamaño estándar.",
        longDescription:
          "Mesa plegable estándar en pino. Abierta: 100cm x 60cm x 75cm. Plegada: 100cm x 60cm x 8cm.",
        price: 110,
        category: "Mesas",
      },
      {
        src: "/products/repisaAdornos1_cleaned.webp",
        title: "Mesa Plegable Grande",
        shortDescription: "Tamaño familiar.",
        longDescription:
          "Mesa plegable grande para 6 personas. Pino tratado. Abierta: 150cm x 75cm x 75cm.",
        price: 160,
        category: "Mesas",
      },
      {
        src: "/products/repisaAdornos2_cleaned.webp",
        title: "Mesa Plegable Grande",
        shortDescription: "Tamaño familiar.",
        longDescription:
          "Mesa plegable grande para 6 personas. Pino tratado. Abierta: 150cm x 75cm x 75cm.",
        price: 160,
        category: "Mesas",
      },
    ],
    rating: 4.6,
    reviews: 15,
    price: 350,
    category: "Mesas",
  },
  {
    id: 18,
    title: "Mesa de Jardín de Cedro",
    shortDescription:
      "Resistente a la intemperie con cedro rojo y tratamiento UV.",
    longDescription:
      "Mesa de exterior resistente a la intemperie. Cedro rojo con tratamiento UV. Capacidad de 6 personas. Dimensiones: 150cm x 90cm x 75cm.",
    image: "/products/repisaAdornosentera_cleaned.webp",
    images: [
      {
        src: "/products/repisaAdornosentera_cleaned.webp",
        title: "Mesa Plegable Estándar",
        shortDescription: "Tamaño estándar.",
        longDescription:
          "Mesa plegable estándar en pino. Abierta: 100cm x 60cm x 75cm. Plegada: 100cm x 60cm x 8cm.",
        price: 110,
        category: "Mesas",
      },
      {
        src: "/products/repisaAdornosentera1_cleaned.webp",
        title: "Mesa Plegable Grande",
        shortDescription: "Tamaño familiar.",
        longDescription:
          "Mesa plegable grande para 6 personas. Pino tratado. Abierta: 150cm x 75cm x 75cm.",
        price: 160,
        category: "Mesas",
      },
      {
        src: "/products/repisaAdornosentera2_cleaned.webp",
        title: "Mesa Plegable Grande",
        shortDescription: "Tamaño familiar.",
        longDescription:
          "Mesa plegable grande para 6 personas. Pino tratado. Abierta: 150cm x 75cm x 75cm.",
        price: 160,
        category: "Mesas",
      },
    ],
    rating: 4.6,
    reviews: 15,
    price: 350,
    category: "Mesas",
  },
  {
    id: 19,
    title: "Mesa de Jardín de Cedro",
    shortDescription:
      "Resistente a la intemperie con cedro rojo y tratamiento UV.",
    longDescription:
      "Mesa de exterior resistente a la intemperie. Cedro rojo con tratamiento UV. Capacidad de 6 personas. Dimensiones: 150cm x 90cm x 75cm.",
    image: "/products/repisadeGafas_cleaned.webp",

    rating: 4.6,
    reviews: 15,
    price: 350,
    category: "Mesas",
  },
  {
    id: 20,
    title: "Mesa de Jardín de Cedro",
    shortDescription:
      "Resistente a la intemperie con cedro rojo y tratamiento UV.",
    longDescription:
      "Mesa de exterior resistente a la intemperie. Cedro rojo con tratamiento UV. Capacidad de 6 personas. Dimensiones: 150cm x 90cm x 75cm.",
    image: "/products/repisaNevera_cleaned.webp",

    rating: 4.6,
    reviews: 15,
    price: 350,
    category: "Mesas",
  },
  {
    id: 21,
    title: "Mesa de Jardín de Cedro",
    shortDescription:
      "Resistente a la intemperie con cedro rojo y tratamiento UV.",
    longDescription:
      "Mesa de exterior resistente a la intemperie. Cedro rojo con tratamiento UV. Capacidad de 6 personas. Dimensiones: 150cm x 90cm x 75cm.",
    image: "/products/repisaParaEquipos_cleaned.webp",

    rating: 4.6,
    reviews: 15,
    price: 350,
    category: "Mesas",
  },
  {
    id: 22,
    title: "Mesa de Jardín de Cedro",
    shortDescription:
      "Resistente a la intemperie con cedro rojo y tratamiento UV.",
    longDescription:
      "Mesa de exterior resistente a la intemperie. Cedro rojo con tratamiento UV. Capacidad de 6 personas. Dimensiones: 150cm x 90cm x 75cm.",
    image: "/products/reposaObjeto.webp",

    rating: 4.6,
    reviews: 15,
    price: 350,
    category: "Mesas",
  },
  {
    id: 23,
    title: "Mesa de Jardín de Cedro",
    shortDescription:
      "Resistente a la intemperie con cedro rojo y tratamiento UV.",
    longDescription:
      "Mesa de exterior resistente a la intemperie. Cedro rojo con tratamiento UV. Capacidad de 6 personas. Dimensiones: 150cm x 90cm x 75cm.",
    image: "/products/tablaDePicar_cleaned.webp",
    images: [
      {
        src: "/products/tablaDePicar_cleaned.webp",
        title: "Llavero Home",
        shortDescription: "Diseño clásico de hogar.",
        longDescription:
          "Llavero tallado a mano en madera de cedro. Diseño exclusivo con forma de casa. Acabado natural con cera protectora. Incluye anillo de acero inoxidable. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
      {
        src: "/products/tablaDePicar1_cleaned.webp",
        title: "Llavero Coffee",
        shortDescription: "Para amantes del café.",
        longDescription:
          "Llavero con forma de taza de café. Madera de nogal con acabado al óleo. Pieza única artesanal. Incluye anillo metálico. Medidas: 5cm x 4cm.",
        price: 15,
        category: "Llaveros",
      },
      {
        src: "/products/tablaDePicar2_cleaned.webp",
        title: "Llavero Casa",
        shortDescription: "Miniatura de casa rústica.",
        longDescription:
          "Llavero con forma de casa rústica. Madera de pino tallada a mano. Acabado envejecido con cera natural. Incluye cadena de acero. Medidas: 6cm x 4cm.",
        price: 18,
        category: "Llaveros",
      },
    ],
    rating: 4.6,
    reviews: 15,
    price: 350,
    category: "Mesas",
  },
];

export const WHATSAPP_NUMBER = "5356877959";

export const categories = [
  "Todas",
  "Mesas",
  "Estanterías",
  "Bancos y Sillas",
  "Almacenamiento",
  "Decoración",
  "Infantiles",
  "Llaveros",
];
