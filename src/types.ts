export type MenuCategory =
  | 'todas'
  | 'classicas'
  | 'especiais'
  | 'vegetarianas'
  | 'entradas'
  | 'bebidas';

export type PizzaSizeId = 'individual' | 'media' | 'familia';

export interface PizzaSizeOption {
  id: PizzaSizeId;
  label: string;
  diameter: string;
  slices: number;
  priceMultiplier: number;
}

export interface CrustOption {
  id: string;
  label: string;
  extraPrice: number;
}

export interface ExtraTopping {
  id: string;
  label: string;
  price: number;
}

export type PizzaVisualVariant =
  | 'abobora-pesto'
  | 'margherita'
  | 'diavola'
  | 'quattro-formaggi'
  | 'tartufo-funghi'
  | 'prosciutto-rucula'
  | 'burrata-pomodoro'
  | 'calabrese-cipolla'
  | 'focaccia'
  | 'tiramisu'
  | 'limonada';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'todas'>;
  categoryLabel: string;
  description: string;
  ingredients: string[];
  basePrice: number;
  originalPrice?: number;
  weightOrVolume: string;
  prepTimeMin: number;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  isDailyOffer?: boolean;
  isCustomizable: boolean;
  visualVariant: PizzaVisualVariant;
}

export interface CartItem {
  cartItemId: string;
  menuItem: MenuItem;
  size: PizzaSizeOption | null;
  crust: CrustOption | null;
  extras: ExtraTopping[];
  notes: string;
  quantity: number;
  unitPrice: number;
}

export interface ChefProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experienceYears: number;
  bio: string;
  initials: string;
}

export type DeliveryMode = 'delivery' | 'pickup';
export type PaymentMethod = 'mbway_card' | 'cash';

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  deliveryMode: DeliveryMode;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
}
