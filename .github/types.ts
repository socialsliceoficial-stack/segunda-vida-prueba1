
export interface Variant {
  id: string; // unique string like "color-size"
  color: string;
  size: string;
  stock: number;
}

export interface AiImages {
  // Source Images (Uploaded by User)
  sourceFront?: string;
  sourceBack?: string;
  sourceTag?: string;

  // Generated Images (By AI)
  studioFront?: string;
  studioBack?: string;
  modelMale?: string;
  modelFemale?: string;
}

export interface Product {
  id: number;
  name: string;
  category: string; // 'mujer', 'hombre', 'nino', 'juguetes', 'accesorios'
  subcategory?: string;
  price: number; // Selling Price (Public)
  costPrice?: number; // New: Cost Price (Amount to pay to supplier)
  supplier?: string; // New: Name of the person/supplier who owns the item
  discount?: number; // Percentage 0-100
  condition: 'Nuevo (Con etiqueta)' | 'Usado - Como nuevo' | 'Usado - Buen estado' | 'Usado - Aceptable';
  
  image: string; // Main display image (defaults to studioFront if available)
  images?: AiImages; // New: Container for the AI photo pack

  model3d?: string; // New: URL to .glb or .gltf file
  colorImages?: Record<string, string>; // Key: Color Name, Value: Image URL
  sizes: string[];
  colors: string[];
  variants?: Variant[]; // New: Specific combinations
  stock: number; // Global fallback stock or sum of variants
  description: string;
  isFeatured?: boolean;
}

export interface Supplier {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  note?: string;
  joinedAt: string;
  // Auth fields
  username?: string;
  password?: string;
}

export interface CartItem extends Product {
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface User {
  email: string;
  role: 'admin' | 'customer' | 'superadmin';
  name?: string;
}

export interface ShippingDetails {
  firstName: string;
  lastName: string;
  email: string; // New
  country: string; // New
  phoneCode: string; // New
  phone: string;
  secondaryPhone?: string; // New
  backupContactName?: string; // New
  address: string;
  city: string;
  zip: string;
}

export interface Coupon {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minPurchase?: number;
}

export interface OrderStatusLog {
  status: string;
  date: string;
  note: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  
  userEmail?: string; // CAMPO NUEVO: Identifica al dueño de la cuenta (login) independientemente del email de envío

  // Financials
  subtotal: number; // Items price sum
  discountAmount: number;
  tax: number; // IVA
  shippingCost: number;
  total: number; // Final to pay

  discountApplied?: {
    code: string;
    amount: number;
  };
  
  // Updated Statuses for Logistics Workflow
  status: 'Pendiente' | 'Procesando' | 'Enviado a Segunda Vida' | 'Recibido en Centro' | 'En Revisión' | 'Enviado al Cliente' | 'Entregado' | 'Sin Stock' | 'Problemas' | 'Cancelado';
  statusHistory?: OrderStatusLog[]; // Track changes

  shippingDetails: ShippingDetails;
  paymentMethod: 'SINPE Móvil' | 'PayPal';
  paymentDetails?: {
    bank?: string;
    otherBank?: string; // For "Otro" option
    senderName?: string; // Person who made the transfer
    referenceNumber?: string; // Unique transaction ID
    transactionDate?: string; // When the transfer happened
    proofImage?: string; // Base64 image of the receipt
  };
}

export interface WishlistItem {
  id: number;
  addedAt: string;
}

// --- TICKET SYSTEM TYPES ---

export type TicketCategory = 'mejora' | 'bug' | 'devolucion' | 'reembolso' | 'soporte_general' | 'producto';
export type TicketPriority = 'baja' | 'media' | 'alta';
export type TicketStatus = 'abierto' | 'en_proceso' | 'resuelto' | 'cerrado';

export interface TicketMessage {
  id: string;
  userId: string; // Email or ID of sender
  userName: string;
  role: 'customer' | 'admin' | 'superadmin' | 'supplier';
  message: string;
  date: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  
  createdBy: string; // User email
  createdByName: string;
  
  // Routing
  targetRole: 'superadmin' | 'supplier';
  targetSupplierName?: string; // If targeted to a specific supplier
  relatedOrderId?: string; // Optional context
  relatedProductId?: number; // Optional context

  // Closure Feedback (New)
  closureReason?: string;
  closureFeedback?: string;
  rating?: number; // 1 to 5

  createdAt: string;
  updatedAt: string;
  messages: TicketMessage[];
}