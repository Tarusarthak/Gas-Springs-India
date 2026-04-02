export interface Product {
  name: string;
  sku: string;
  category: string;
  force: number;
  stroke: number;
  mounting_type: string;
  material: string;
  application: string[];
  price: null;
  priceLabel: string;
}

export const PRODUCTS: Product[] = [
  {
    name: "Lift Gas Spring 100N 200mm",
    sku: "LIFT-100-200-EYELET",
    category: "Lift",
    force: 100,
    stroke: 200,
    mounting_type: "Eyelet",
    material: "Steel",
    application: ["Furniture", "Cabinet"],
    price: null,
    priceLabel: "On Request"
  },
  {
    name: "Lift Gas Spring 200N 300mm",
    sku: "LIFT-200-300-EYELET",
    category: "Lift",
    force: 200,
    stroke: 300,
    mounting_type: "Eyelet",
    material: "Steel",
    application: ["Bed", "Furniture"],
    price: null,
    priceLabel: "On Request"
  },
  {
    name: "Lift Gas Spring 500N 500mm",
    sku: "LIFT-500-500-METAL",
    category: "Lift",
    force: 500,
    stroke: 500,
    mounting_type: "Metal Ball",
    material: "Steel",
    application: ["Industrial", "Heavy Duty"],
    price: null,
    priceLabel: "On Request"
  },
  {
    name: "Cabinet Gas Spring 80N 150mm",
    sku: "CAB-080-150-NYLON",
    category: "Cabinet",
    force: 80,
    stroke: 150,
    mounting_type: "Nylon Ball",
    material: "Steel",
    application: ["Kitchen Cabinet"],
    price: null,
    priceLabel: "On Request"
  },
  {
    name: "Cabinet Gas Spring 120N 200mm",
    sku: "CAB-120-200-NYLON",
    category: "Cabinet",
    force: 120,
    stroke: 200,
    mounting_type: "Nylon Ball",
    material: "Steel",
    application: ["Overhead Cabinet"],
    price: null,
    priceLabel: "On Request"
  },
  {
    name: "Lockable Gas Spring 300N 100mm",
    sku: "LOCK-300-100-METAL",
    category: "Lockable",
    force: 300,
    stroke: 100,
    mounting_type: "Metal Ball",
    material: "Steel",
    application: ["Medical Equipment", "Chairs"],
    price: null,
    priceLabel: "On Request"
  },
  {
    name: "Lockable Gas Spring 500N 150mm",
    sku: "LOCK-500-150-METAL",
    category: "Lockable",
    force: 500,
    stroke: 150,
    mounting_type: "Metal Ball",
    material: "Steel",
    application: ["Industrial Equipment"],
    price: null,
    priceLabel: "On Request"
  },
  {
    name: "Damper Gas Spring 100N 250mm",
    sku: "DAMP-100-250",
    category: "Damper",
    force: 100,
    stroke: 250,
    mounting_type: "Eyelet",
    material: "Steel",
    application: ["Automobile"],
    price: null,
    priceLabel: "On Request"
  },
  {
    name: "Damper Gas Spring 200N 300mm",
    sku: "DAMP-200-300",
    category: "Damper",
    force: 200,
    stroke: 300,
    mounting_type: "Eyelet",
    material: "Steel",
    application: ["Vehicle Tailgate"],
    price: null,
    priceLabel: "On Request"
  },
  {
    name: "Bed Lift Mechanism 600N",
    sku: "BED-600",
    category: "Bed Lift",
    force: 600,
    stroke: 400,
    mounting_type: "Bracket",
    material: "Steel",
    application: ["Storage Bed"],
    price: null,
    priceLabel: "On Request"
  }
];

export const CATEGORY_ICONS: Record<string, string> = {
  Lift: "↑",
  Cabinet: "▣",
  Lockable: "⊕",
  Damper: "⊙",
  "Bed Lift": "⊟",
};

export const CATEGORY_COLORS: Record<string, string> = {
  Lift: "from-blue-600 to-blue-900",
  Cabinet: "from-cyan-600 to-cyan-900",
  Lockable: "from-indigo-600 to-indigo-900",
  Damper: "from-sky-600 to-sky-900",
  "Bed Lift": "from-violet-600 to-violet-900",
};
