export const REGION_15_URL = "https://region-15-chiapas.vercel.app";

export interface NavStop {
  id: string;
  number: string;
  label: string;
  progress: number;
}

export interface IngredientSpec {
  id: string;
  name: string;
  percentage: string;
  perBatch: string;
  perJar40ml: string;
  role: string;
  originNote: string;
  swatch: string;
}

export interface PreparationStep {
  step: number;
  title: string;
  originalSummary: string;
  craftDetail: string;
  duration: string;
}

export interface NutritionRow {
  label: string;
  per100ml: string;
  perJar40ml: string;
  indent?: boolean;
  highlight?: boolean;
}

export const NAV_STOPS: NavStop[] = [
  { id: "inicio", number: "01", label: "Origen", progress: 0 },
  { id: "identidad", number: "02", label: "Misión y Visión", progress: 0.22 },
  { id: "aderezo", number: "03", label: "El Aderezo", progress: 0.44 },
  { id: "herencia", number: "04", label: "Rosario y Guayaba", progress: 0.68 },
  { id: "etiqueta", number: "05", label: "Etiqueta y Frasco", progress: 0.88 },
];

export const BRAND_INFO = {
  name: "Rosayaba",
  tagline: "¡Pura guayaba, puro sabor!",
  productName: "Aderezo Artesanal de Guayaba con Chipotle",
  jarVolumeMl: 40,
  jarWeightG: 45,
  origin: "Comitán de Domínguez, Chiapas · Región XV Meseta Comiteca Tojolabal",
  etymology:
    "Rosayaba une el legado literario de Rosario Castellanos —voz inmortal formada en Comitán— con la guayaba fresca de las huertas comitecas.",
  heroLead:
    "Un aderezo artesanal chiapaneco que funde el perfume dulce de la guayaba recién cosechada con el abrazo ahumado del chipotle, la miel de abeja local y el toque cítrico del limón.",
  mission: {
    core: "Elaborar un aderezo natural, rico y diferente, utilizando la guayaba de nuestra región para rescatar la gastronomía comiteca y apoyar a los productores locales.",
    enriched:
      "Trabajamos en pequeños lotes con fruta fresca de huertas familiares de la Meseta Comiteca Tojolabal, sin conservadores ni colorantes artificiales, transformando un fruto cotidiano de los patios chiapanecos en un aderezo gourmet de identidad auténtica.",
  },
  vision: {
    core: "Ofrecer un producto artesanal chiapaneco que siempre cuide la calidad, el sabor de origen y el trabajo de nuestra gente.",
    enriched:
      "Consolidarnos como un referente de la gastronomía artesanal del sureste mexicano, llevando el aroma de Comitán a mesas familiares y restaurantes mientras fortalecemos cadenas de comercio justo con agricultores de los 7 municipios de la Región XV.",
  },
  values: [
    {
      title: "Sabor de Origen",
      text: "Cada frasco de 40 ml concentra guayaba real de la Meseta Comiteca, miel pura y especias honestas sin saborizantes sintéticos.",
      accent: "#FFE04A",
    },
    {
      title: "Apoyo al Campo Local",
      text: "Adquirimos la cosecha directamente de huertas y solares de Comitán y municipios vecinos, dignificando el trabajo rural.",
      accent: "#939947",
    },
    {
      title: "Oficio Artesanal",
      text: "Selección manual de fruta, licuado controlado en pequeños lotes y verificación sensorial de consistencia y balance en cada tanda.",
      accent: "#E95543",
    },
    {
      title: "Memoria Comiteca",
      text: "Honramos la cultura tojolabal y la sensibilidad de Rosario Castellanos a través de una marca cálida, tradicional y profundamente chiapaneca.",
      accent: "#FF9781",
    },
  ],
};

export const RECIPE_BATCH = {
  yieldLabel: "Lote artesanal de 240 ml (6 frascos de 40 ml)",
  shelfLife: "15 días en refrigeración (sin conservadores artificiales)",
  flavorProfile: "Agridulce frutal · Ahumado suave · Final cítrico cremoso",
  ingredients: [
    {
      id: "guayaba",
      name: "Guayaba fresca de la región",
      percentage: "59%",
      perBatch: "160 g de pulpa sin semillas",
      perJar40ml: "26.5 g",
      role: "Cuerpo frutal, dulzor natural, aroma floral y aporte sobresaliente de Vitamina C.",
      originNote: "Cosechada a mano en huertas y solares de Comitán de Domínguez.",
      swatch: "#FF9781",
    },
    {
      id: "miel",
      name: "Miel de abeja artesanal",
      percentage: "15%",
      perBatch: "40 g (2 cdas. soperas)",
      perJar40ml: "6.7 g",
      role: "Redondea la acidez del limón y suaviza el picor del chipotle con notas florales.",
      originNote: "Miel multiflora de apiarios de la Meseta Comiteca.",
      swatch: "#FFE04A",
    },
    {
      id: "mostaza",
      name: "Mostaza preparada",
      percentage: "11%",
      perBatch: "30 g (2 cdas. soperas)",
      perJar40ml: "5.0 g",
      role: "Aporta emulsión sedosa, carácter gastronómico y balance ácido-especiado.",
      originNote: "Ingrediente clave de textura (alérgeno declarado bajo NOM-051).",
      swatch: "#CFD55F",
    },
    {
      id: "limon",
      name: "Jugo de limón fresco",
      percentage: "8%",
      perBatch: "22 ml (aprox. 1½ limones)",
      perJar40ml: "3.7 ml",
      role: "Realza el perfume de la guayaba y funciona como conservador ácido natural.",
      originNote: "Exprimido al momento para preservar sus aceites esenciales.",
      swatch: "#939947",
    },
    {
      id: "chipotle",
      name: "Chile chipotle adobado",
      percentage: "7%",
      perBatch: "18 g (1½ chiles con adobo)",
      perJar40ml: "3.0 g",
      role: "Brinda profundidad ahumada y un picor cálido y amigable para toda la familia.",
      originNote: "Equilibrado para destacar la fruta sin opacar su dulzor.",
      swatch: "#E95543",
    },
  ] as IngredientSpec[],
  steps: [
    {
      step: 1,
      title: "Selección y preparación de la guayaba",
      originalSummary:
        "Primero, se lavaron y prepararon las guayabas para utilizarlas.",
      craftDetail:
        "Elegimos guayabas rosadas y amarillas en su punto exacto de madurez, las lavamos y desinfectamos cuidadosamente, retiramos pedúnculos y semillas para conservar únicamente la pulpa aromática.",
      duration: "10 min",
    },
    {
      step: 2,
      title: "Integración de ingredientes naturales",
      originalSummary:
        "Después, se colocaron en la licuadora junto con la mostaza, la miel, el jugo de limón y el chipotle.",
      craftDetail:
        "Incorporamos la pulpa fresca junto con las proporciones exactas de miel de abeja, mostaza preparada, jugo de limón recién exprimido y chile chipotle adobado.",
      duration: "5 min",
    },
    {
      step: 3,
      title: "Emulsión y licuado fino",
      originalSummary:
        "Posteriormente, se licuaron todos los ingredientes hasta obtener una mezcla homogénea y de consistencia suave.",
      craftDetail:
        "Licuamos a velocidad progresiva hasta integrar completamente las fibras de la guayaba y el chipotle, logrando un aderezo aterciopelado, brillante y sin grumos.",
      duration: "5 min",
    },
    {
      step: 4,
      title: "Control sensorial y envasado en 40 ml",
      originalSummary:
        "Finalmente, se verificó el sabor y la consistencia del aderezo para dejarlo listo para servir.",
      craftDetail:
        "Verificamos el equilibrio entre dulzor frutal, acidez y nota ahumada; envasamos en frasquitos mieleros de vidrio esterilizado de 40 ml y sellamos con su etiqueta NOM-051.",
      duration: "10 min",
    },
  ] as PreparationStep[],
  pairings: [
    {
      dish: "Ensaladas con pollo y queso de cabra",
      note: "El contraste agridulce eleva hojas verdes, nueces de Comitán y quesos frescos.",
    },
    {
      dish: "Alitas, costillas y carnes a la parrilla",
      note: "Funciona como glaseado brillante o dip ahumado con toque frutal.",
    },
    {
      dish: "Tabla de quesos chiapanecos y pan artesanal",
      note: "Acompaña quesillo, queso de bola o queso fresco con notas de miel y chipotle.",
    },
    {
      dish: "Tostadas, tacos dorados y vegetales rostizados",
      note: "Un chorrito despierta sabores cotidianos en segundos.",
    },
  ],
};

export const ROSARIO_TRIBUTE = {
  name: "Rosario Castellanos Figueroa",
  years: "1925 – 1974",
  roles: "Poeta · Novelista · Ensayista · Dramaturga · Diplomática",
  origin: "Formada en Comitán de Domínguez, Chiapas",
  portrait: "/images/rosario-castellanos.webp",
  summary:
    "Creció en Comitán, Chiapas, entre el mundo ladino de las haciendas y la realidad indígena de la Meseta Comiteca Tojolabal —un diálogo cultural que marcó profundamente su obra maestra «Balún Canán» y su defensa de la dignidad humana.",
  whyOurName:
    "Nombramos nuestra empresa «Rosayaba» como un homenaje vivo a Rosario Castellanos: unir su memoria literaria comiteca con la guayaba de los patios que inspiraron su infancia.",
  quote:
    "«Balún Canán es la memoria viva de Comitán: tierra de nueve estrellas, huertas perfumadas y palabras que perduran.»",
};

export const GUAYABA_SCIENCE = {
  scientificName: "Psidium guajava",
  originImage: "/images/frutales-guayaba.webp",
  cards: [
    {
      eyebrow: "Forma de Siembra",
      title: "Semilla, esqueje o injerto",
      detail:
        "Se siembra mediante semilla, esqueje o injerto en suelos bien drenados, con clima cálido a semicálido y abundante exposición solar —condiciones ideales de la Meseta Comiteca.",
    },
    {
      eyebrow: "Tiempo de Cosecha",
      title: "2 cosechas manuales al año",
      detail:
        "El árbol comienza a dar sus primeros frutos entre los 2 y 3 años de vida; a partir de entonces se cosecha cuidadosamente a mano dos veces al año.",
    },
    {
      eyebrow: "Propiedades Nutricionales",
      title: "Rica en Vitamina C, A y Potasio",
      detail:
        "Destaca por su altísima concentración natural de Vitamina C (hasta 4 veces más que un cítrico), además de Vitamina A, potasio, antioxidantes y fibra dietética.",
    },
    {
      eyebrow: "Propiedades Médicas",
      title: "Digestión y sistema inmune",
      detail:
        "Tradicionalmente valorada en Chiapas porque favorece una digestión saludable gracias a su fibra y fortalece las defensas naturales del sistema inmunológico.",
    },
  ],
};

export const NUTRITION_NOM051 = {
  normReference: "NOM-051-SCFI/SSA1-2010",
  sealsSummary: "2 SELLOS (Exceso Azúcares · Exceso Sodio)",
  miniSealReason:
    "Al ser un frasco de 40 ml con superficie principal de exhibición menor a 40 cm², la NOM-051 establece el uso del octágono numérico compacto «2 SELLOS».",
  allergens: "CONTIENE: MOSTAZA.",
  rows: [
    { label: "Contenido energético", per100ml: "108 kcal (456 kJ)", perJar40ml: "49 kcal (205 kJ)", highlight: true },
    { label: "Proteínas", per100ml: "1.4 g", perJar40ml: "0.6 g" },
    { label: "Grasas totales", per100ml: "1.1 g", perJar40ml: "0.5 g" },
    { label: "Grasas saturadas", per100ml: "0.1 g", perJar40ml: "0.04 g", indent: true },
    { label: "Grasas trans", per100ml: "0 mg", perJar40ml: "0 mg", indent: true },
    { label: "Hidratos de carbono disponibles", per100ml: "23.2 g", perJar40ml: "10.4 g", highlight: true },
    { label: "Azúcares totales", per100ml: "19.6 g", perJar40ml: "8.8 g", indent: true },
    { label: "Azúcares añadidos (miel/adobo)", per100ml: "12.5 g", perJar40ml: "5.6 g", indent: true },
    { label: "Fibra dietética", per100ml: "3.2 g", perJar40ml: "1.4 g" },
    { label: "Sodio", per100ml: "325 mg", perJar40ml: "146 mg" },
    { label: "Vitamina C natural", per100ml: "135 mg", perJar40ml: "61 mg", highlight: true },
  ] as NutritionRow[],
};
