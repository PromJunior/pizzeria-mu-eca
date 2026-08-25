export type CategoryId = 'pizzas' | 'antipasti' | 'pastas' | 'vinos' | 'cocteles' | 'postres';

export interface ExtraOption {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  categoryId: CategoryId;
  name: string;
  italianName?: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
  dopCertified?: boolean;
  isVegetarian?: boolean;
  isSpicy?: boolean;
  isChefSpecial?: boolean;
  ingredients: string[];
  allergens: string[];
  pairingWine?: string;
  availableExtras?: ExtraOption[];
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  selectedExtras: ExtraOption[];
  specialNotes?: string;
  itemTotal: number;
}

export interface ReservationData {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  seatingArea: 'salon_principal' | 'terraza_nocturna' | 'mesa_horno' | 'cava_vip';
  occasion: 'romantica' | 'aniversario' | 'cumpleanos' | 'negocios' | 'celebracion' | 'casual';
  specialNotes?: string;
}

export interface PromoOffer {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  priceTag: string;
  daysActive: string;
  image: string;
  includes: string[];
}
