// ─── Shared Data ─────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  "Tablas",
  "Accesorios",
  "Ropa",
  "Calzado",
  "Marcas",
  "Eventos",
] as const;

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  oldPrice: number | null;
  img: string;
  tag: string | null;
  category: string;
  description: string;
  sizes: string[];
}

export interface CartItem extends Product {
  qty: number;
  size: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Baker Brand Logo Deck",
    brand: "Baker",
    price: 89.99,
    oldPrice: 109.99,
    img: "https://picsum.photos/seed/deck1/500/500",
    tag: "HOT",
    category: "TABLAS",
    description: "Tabla Baker clásica con logo estampado. Madera de arce canadiense de 7 capas, ideal para street y park. Concavidad media para máximo control.",
    sizes: ["7.75\"", "8.0\"", "8.25\"", "8.5\""],
  },
  {
    id: 2,
    name: "Zero Skull Complete",
    brand: "Zero",
    price: 149.0,
    oldPrice: null,
    img: "https://picsum.photos/seed/deck2/500/500",
    tag: "NUEVO",
    category: "TABLAS",
    description: "Completa Zero con gráfico de calavera. Incluye trucks, ruedas y rodamientos premium. Lista para destruir el pavimento desde el día 1.",
    sizes: ["8.0\"", "8.25\"", "8.5\""],
  },
  {
    id: 3,
    name: "Vans Old Skool Pro",
    brand: "Vans",
    price: 79.99,
    oldPrice: 99.99,
    img: "https://picsum.photos/seed/shoe1/500/500",
    tag: null,
    category: "CALZADO",
    description: "El ícono del skate. Suela waffle mejorada con UltraCush HD, gamuza duradera y refuerzo DURACAP en zonas de mayor desgaste.",
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
  },
  {
    id: 4,
    name: "Thrasher Hoodie Flame",
    brand: "Thrasher",
    price: 69.99,
    oldPrice: null,
    img: "https://picsum.photos/seed/hoodie1/500/500",
    tag: "SALE",
    category: "ROPA",
    description: "Hoodie oversize con el icónico logo en llamas de Thrasher Magazine. Algodón pesado 400gsm, capucha doble capa y bolsillo canguro.",
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: 5,
    name: "Spitfire Wheels 52mm",
    brand: "Spitfire",
    price: 34.99,
    oldPrice: 44.99,
    img: "https://picsum.photos/seed/wheel1/500/500",
    tag: null,
    category: "RUEDAS",
    description: "Ruedas Spitfire Formula Four con dureza 99a. La fórmula más avanzada para flat spots mínimos y velocidad constante.",
    sizes: ["52mm", "53mm", "54mm", "56mm"],
  },
  {
    id: 6,
    name: "Santa Cruz Classic Dot Deck",
    brand: "Santa Cruz",
    price: 94.99,
    oldPrice: null,
    img: "https://picsum.photos/seed/deck3/500/500",
    tag: "NUEVO",
    category: "TABLAS",
    description: "El clásico dot de Santa Cruz en arce americano 7-ply. Shape popsicle con tail pronunciado y concavidad moderada para transiciones y flip tricks.",
    sizes: ["8.0\"", "8.25\"", "8.375\""],
  },
  {
    id: 7,
    name: "Nike SB Dunk Low",
    brand: "Nike SB",
    price: 119.99,
    oldPrice: 139.99,
    img: "https://picsum.photos/seed/shoe2/500/500",
    tag: "HOT",
    category: "CALZADO",
    description: "Nike SB Dunk Low con Zoom Air en el talón. Lengüeta acolchada, suela vulcanizada y cuero de primera calidad para máximo agarre y durabilidad.",
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
  },
  {
    id: 8,
    name: "NDS Oversize Tee Black",
    brand: "Never Die",
    price: 44.99,
    oldPrice: null,
    img: "https://picsum.photos/seed/tee1/500/500",
    tag: null,
    category: "ROPA",
    description: "Camiseta oversize exclusiva Never Die Skateboarding. Algodón 100% orgánico 240gsm, corte drop shoulder con serigrafía artesanal.",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 9,
    name: "Independent Stage 11 Trucks",
    brand: "Independent",
    price: 54.99,
    oldPrice: 64.99,
    img: "https://picsum.photos/seed/truck1/500/500",
    tag: "SALE",
    category: "TRUCKS",
    description: "Trucks Independent Stage 11 con geometría rediseñada. El giro más rápido, el grind más limpio. Gravity casting para máxima resistencia.",
    sizes: ["129mm", "139mm", "144mm", "149mm", "159mm"],
  },
  {
    id: 10,
    name: "Bones Reds Bearings",
    brand: "Bones",
    price: 24.99,
    oldPrice: null,
    img: "https://picsum.photos/seed/bearing1/500/500",
    tag: null,
    category: "ACCESORIOS",
    description: "Rodamientos Bones Reds. Bolas de acero de alta velocidad, jaula de nylon resistente y sello de caucho removible. El estándar de la industria.",
    sizes: ["Set 8 pcs"],
  },
];

export interface EventData {
  date: string;
  title: string;
  place: string;
  type: string;
}

export const EVENTS: EventData[] = [
  {
    date: "14 JUN",
    title: "SKATE JAM NOCTURNO",
    place: "Parque Industrial, Bogotá",
    type: "SKATE",
  },
  {
    date: "28 JUN",
    title: "ARTE URBANO & MÚSICA",
    place: "Foro Negro, Medellín",
    type: "CULTURA",
  },
  {
    date: "12 JUL",
    title: "BATTLE OF THE BOARD",
    place: "Skatepark Sur, Cali",
    type: "COMPETENCIA",
  },
];

export interface CategoryData {
  label: string;
  img: string;
  big?: boolean;
}

export const CATEGORIES: CategoryData[] = [
  {
    label: "TABLAS",
    img: "/images/boards.png",
    big: true,
  },
  {
    label: "ROPA",
    img: "/images/apparel.png",
  },
  {
    label: "CALZADO",
    img: "/images/footwear.png",
  },
];

export const CATEGORIES_SECONDARY: CategoryData[] = [
  {
    label: "RUEDAS",
    img: "https://picsum.photos/seed/catwheel/400/300",
  },
  {
    label: "TRUCKS",
    img: "https://picsum.photos/seed/cattruck/400/300",
  },
  {
    label: "ACCESORIOS",
    img: "https://picsum.photos/seed/catbrand/400/300",
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "TIENDA",
    links: ["Tablas", "Ruedas", "Trucks", "Accesorios", "Ropa", "Calzado"],
  },
  {
    title: "INFO",
    links: ["Sobre nosotros", "Eventos", "Blog", "Contacto"],
  },
  {
    title: "AYUDA",
    links: ["Envíos", "Devoluciones", "Tallas", "FAQ"],
  },
];

export const STORE_INFO = {
  name: "Never Die Skateboarding",
  address: "Calle 18 # 19-34, Manizales, Caldas",
  instagram: "https://www.instagram.com/neverdiesk8company/",
  instagramHandle: "@neverdiesk8company",
  whatsapp: "https://api.whatsapp.com/send/?phone=573162502919&text=Hola+Never+Die",
  whatsappNumber: "+57 316 250 2919",
  freeShippingThreshold: 100000,
};
