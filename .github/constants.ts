
import { Product, Coupon, Supplier } from './types';

export const SHIPPING_COST = 3500; // CRC
export const TAX_RATE = 0.13; // 13% IVA Costa Rica

export const COUNTRIES = [
  { name: 'Costa Rica', code: '+506' },
  { name: 'Panamá', code: '+507' },
  { name: 'Nicaragua', code: '+505' },
  { name: 'Estados Unidos', code: '+1' },
  { name: 'México', code: '+52' },
  { name: 'España', code: '+34' },
  { name: 'Colombia', code: '+57' },
  { name: 'Argentina', code: '+54' },
  { name: 'Chile', code: '+56' },
  { name: 'Perú', code: '+51' },
  { name: 'Ecuador', code: '+593' },
  { name: 'Guatemala', code: '+502' },
  { name: 'Honduras', code: '+504' },
  { name: 'El Salvador', code: '+503' },
  { name: 'Brasil', code: '+55' },
  { name: 'Canadá', code: '+1' },
  { name: 'Reino Unido', code: '+44' },
  { name: 'Francia', code: '+33' },
  { name: 'Alemania', code: '+49' },
  { name: 'Italia', code: '+39' },
  { name: 'Japón', code: '+81' },
  { name: 'China', code: '+86' }
];

export const CITIES: Record<string, string[]> = {
  'Costa Rica': [
    'San José', 'Alajuela', 'Cartago', 'Heredia', 'Guanacaste', 'Puntarenas', 'Limón'
  ],
  'Panamá': [
    'Ciudad de Panamá', 'Colón', 'David', 'Santiago', 'Chitré'
  ],
  'Nicaragua': [
    'Managua', 'León', 'Granada', 'Estelí', 'Masaya'
  ],
  'Estados Unidos': [
    'New York', 'Los Angeles', 'Miami', 'Chicago', 'Houston', 'San Francisco'
  ],
  'México': [
    'Ciudad de México', 'Guadalajara', 'Monterrey', 'Cancún', 'Puebla'
  ],
  'España': [
    'Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Bilbao'
  ],
  'Colombia': [
    'Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena'
  ]
};

export const INITIAL_SUPPLIERS: Supplier[] = [
  { id: 'sup-1', name: 'Maria G.', email: 'maria@test.com', phone: '8888-1111', joinedAt: new Date().toISOString() },
  { id: 'sup-2', name: 'Tienda Local', email: 'tienda@test.com', phone: '2222-3333', joinedAt: new Date().toISOString() },
  { id: 'sup-3', name: 'Juan Perez', email: 'juan@test.com', phone: '8888-5555', joinedAt: new Date().toISOString() },
  { id: 'sup-4', name: 'Ana S.', email: 'ana@test.com', note: 'Trae ropa de niños los lunes', joinedAt: new Date().toISOString() },
  { id: 'sup-5', name: 'Artesanos CR', email: 'artesanos@test.com', joinedAt: new Date().toISOString() },
];

export const INITIAL_USERS = [
  {
    name: "Cliente Demo",
    email: "cliente@demo.com",
    role: "customer",
    // Hash SHA-256 for '123'
    password: "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3" 
  },
  {
    name: "Juan Perez",
    email: "juan@test.com",
    role: "customer",
    // Hash SHA-256 for '123'
    password: "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3" 
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Vestido Floral Vintage",
    category: "mujer",
    subcategory: "vestidos",
    price: 25000,
    costPrice: 15000,
    supplier: "Maria G.",
    condition: "Usado - Como nuevo",
    image: "https://picsum.photos/400/600?random=1",
    colorImages: {
      "Rojo": "https://picsum.photos/400/600?random=101", 
      "Blanco": "https://picsum.photos/400/600?random=102"
    },
    sizes: ["S", "M", "L"],
    colors: ["Rojo", "Blanco"],
    stock: 5,
    description: "Hermoso vestido floral de los años 90, perfecto estado de conservación.",
    isFeatured: true
  },
  {
    id: 2,
    name: "Chaqueta Denim Reciclada",
    category: "mujer",
    subcategory: "abrigos",
    price: 38500,
    costPrice: 20000,
    supplier: "Tienda Local",
    condition: "Nuevo (Con etiqueta)",
    image: "https://picsum.photos/400/600?random=2",
    sizes: ["M", "L", "XL"],
    colors: ["Azul"],
    stock: 3,
    description: "Chaqueta customizada con parches ecológicos.",
    isFeatured: true
  },
  {
    id: 3,
    name: "Camisa Lino Beige",
    category: "hombre",
    subcategory: "camisas",
    price: 18000,
    costPrice: 8000,
    supplier: "Juan Perez",
    condition: "Usado - Buen estado",
    image: "https://picsum.photos/400/600?random=3",
    sizes: ["L", "XL"],
    colors: ["Beige"],
    stock: 8,
    description: "Fresco y elegante, ideal para verano.",
    isFeatured: true
  },
  {
    id: 4,
    name: "Zapatillas Lona Verde",
    category: "nino",
    subcategory: "nino",
    price: 12500,
    costPrice: 5000,
    supplier: "Ana S.",
    condition: "Nuevo (Con etiqueta)",
    image: "https://picsum.photos/400/600?random=4",
    // Added sample 3D model for demonstration
    model3d: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/MaterialsVariantsShoe/glTF-Binary/MaterialsVariantsShoe.glb",
    sizes: ["30", "32", "34"],
    colors: ["Verde"],
    stock: 10,
    description: "Zapatillas cómodas para el día a día. Incluye visualización 3D.",
  },
  {
    id: 5,
    name: "Bolso Cuero Vegano",
    category: "accesorios",
    subcategory: "bolsos",
    price: 45000,
    costPrice: 30000,
    supplier: "Artesanos CR",
    condition: "Nuevo (Con etiqueta)",
    image: "https://picsum.photos/400/600?random=5",
    sizes: ["Única"],
    colors: ["Marrón"],
    stock: 2,
    description: "Hecho con materiales sostenibles de alta calidad.",
    isFeatured: true
  },
  {
    id: 6,
    name: "Set Juguetes Madera",
    category: "nino",
    subcategory: "juguetes",
    price: 22000,
    costPrice: 12000,
    supplier: "EcoToys",
    condition: "Usado - Aceptable",
    image: "https://picsum.photos/400/600?random=6",
    sizes: ["Única"],
    colors: ["Multicolor"],
    stock: 4,
    description: "Juguetes educativos en perfecto estado.",
  },
  {
    id: 7,
    name: "Lámpara Bambú",
    category: "hogar",
    subcategory: "decoracion",
    price: 15500,
    costPrice: 8000,
    supplier: "DecoHome",
    condition: "Nuevo (Con etiqueta)",
    image: "https://picsum.photos/400/600?random=7",
    sizes: ["Única"],
    colors: ["Natural"],
    stock: 6,
    description: "Lámpara artesanal de bambú sostenible.",
    isFeatured: true
  },
  {
    id: 8,
    name: "Vestido Noche Gala",
    category: "eventos",
    subcategory: "vestidos",
    price: 65000,
    costPrice: 40000,
    supplier: "Elena R.",
    condition: "Usado - Como nuevo",
    image: "https://picsum.photos/400/600?random=8",
    sizes: ["M"],
    colors: ["Negro"],
    stock: 1,
    description: "Vestido elegante para ocasiones especiales.",
    isFeatured: true
  }
];

export const CATEGORIES = [
  { label: 'Todo', value: '' },
  { label: 'Eventos', value: 'eventos' },
  { label: 'Mujer', value: 'mujer' },
  { label: 'Hombre', value: 'hombre' },
  { label: 'Niña', value: 'nina' },
  { label: 'Niño', value: 'nino' },
  { label: 'Juguetes', value: 'juguetes' },
  { label: 'Accesorios', value: 'accesorios' },
  { label: 'Bisutería', value: 'bisuteria' },
  { label: 'Bolsos', value: 'bolsos' },
  { label: 'Hogar', value: 'hogar' },
];

// Standardized colors to prevent typos and ensure consistency
export const STANDARD_COLORS = [
  { name: 'Negro', hex: '#000000' },
  { name: 'Blanco', hex: '#FFFFFF' },
  { name: 'Rojo', hex: '#EF4444' },
  { name: 'Azul', hex: '#3B82F6' },
  { name: 'Verde', hex: '#22C55E' },
  { name: 'Amarillo', hex: '#EAB308' },
  { name: 'Rosa', hex: '#EC4899' },
  { name: 'Morado', hex: '#A855F7' },
  { name: 'Naranja', hex: '#F97316' },
  { name: 'Gris', hex: '#6B7280' },
  { name: 'Marrón', hex: '#78350F' },
  { name: 'Beige', hex: '#F5F5DC' },
  { name: 'Dorado', hex: '#FFD700' },
  { name: 'Plateado', hex: '#C0C0C0' },
  { name: 'Multicolor', hex: 'linear-gradient(to right, red, orange, yellow, green, blue, indigo, violet)' },
  { name: 'Natural', hex: '#E6D5AC' },
  { name: 'Unico', hex: 'transparent' }
];

export const PREDEFINED_SIZES = [
  "XS", "S", "M", "L", "XL", "XXL", 
  "Única", 
  "36", "37", "38", "39", "40", "41", "42", "43", "44",
  "2T", "3T", "4T", "5T"
];

// Coupons Configuration
export const VALID_COUPONS: Coupon[] = [
  { code: 'BIENVENIDA', type: 'percentage', value: 10 },
  { code: 'SEGUNDAVIDA', type: 'percentage', value: 15, minPurchase: 30000 },
  { code: 'VERANO2024', type: 'fixed', value: 5000, minPurchase: 20000 },
  { code: 'EZIO', type: 'percentage', value: 20 }
];
