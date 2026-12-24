import { INITIAL_BALCONY_GARDENS } from '../data/balconyGardens';
import { INITIAL_PLANT_GUIDES, INITIAL_PRODUCTS } from '../data/catalog';
import type {
  BalconyGarden,
  BalconyInquiry,
  CartItem,
  PlantGuide,
  Product,
  WhatsAppOrder,
} from '../types/store';

/**
 * Supabase-ready repository abstraction layer.
 * Currently backed by localStorage for zero-backend prototyping;
 * swap method bodies with @supabase/supabase-js queries when ready.
 */
const STORAGE_KEYS = {
  products: 'iden_catalog_products_v1',
  guides: 'iden_plant_guides_v1',
  balconyGardens: 'iden_balcony_gardens_v1',
  cart: 'iden_shopping_bag_v1',
  wishlist: 'iden_wishlist_v1',
  orders: 'iden_whatsapp_orders_v1',
  inquiries: 'iden_balcony_inquiries_v1',
} as const;

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): boolean {
  if (typeof window === 'undefined') return true;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export const storeRepository = {
  loadProducts(): Product[] {
    const stored = safeRead<Product[] | null>(STORAGE_KEYS.products, null);
    if (!stored || !Array.isArray(stored) || stored.length === 0) {
      return INITIAL_PRODUCTS;
    }
    return stored.map((item) => {
      const normalizedShowPrice = typeof item.showPrice === 'boolean' ? item.showPrice : true;
      const base = item.showPrice === normalizedShowPrice ? item : { ...item, showPrice: normalizedShowPrice };
      if (base.images && base.images.length > 0) return base;
      const seed = INITIAL_PRODUCTS.find((p) => p.id === base.id);
      return seed?.images ? { ...base, images: seed.images } : base;
    });
  },
  saveProducts(products: Product[]): boolean {
    return safeWrite(STORAGE_KEYS.products, products);
  },
  loadGuides(): PlantGuide[] {
    const stored = safeRead<PlantGuide[] | null>(STORAGE_KEYS.guides, null);
    if (!stored || !Array.isArray(stored) || stored.length === 0) {
      return INITIAL_PLANT_GUIDES;
    }
    const existingIds = new Set(stored.map((g) => g.id));
    const hydrated = stored.map((item) => {
      if (item.commonName) return item;
      const seed = INITIAL_PLANT_GUIDES.find((g) => g.id === item.id);
      return seed?.commonName ? { ...item, commonName: seed.commonName } : item;
    });
    const missingSeeds = INITIAL_PLANT_GUIDES.filter((seed) => !existingIds.has(seed.id));
    return [...hydrated, ...missingSeeds];
  },
  saveGuides(guides: PlantGuide[]): void {
    safeWrite(STORAGE_KEYS.guides, guides);
  },
  loadBalconyGardens(): BalconyGarden[] {
    const stored = safeRead<BalconyGarden[] | null>(STORAGE_KEYS.balconyGardens, null);
    if (!stored || !Array.isArray(stored) || stored.length === 0) {
      return INITIAL_BALCONY_GARDENS;
    }
    return stored;
  },
  saveBalconyGardens(gardens: BalconyGarden[]): boolean {
    return safeWrite(STORAGE_KEYS.balconyGardens, gardens);
  },
  loadCart(): CartItem[] {
    return safeRead<CartItem[]>(STORAGE_KEYS.cart, []);
  },
  saveCart(cart: CartItem[]): void {
    safeWrite(STORAGE_KEYS.cart, cart);
  },
  loadWishlist(): string[] {
    return safeRead<string[]>(STORAGE_KEYS.wishlist, []);
  },
  saveWishlist(ids: string[]): void {
    safeWrite(STORAGE_KEYS.wishlist, ids);
  },
  loadOrders(): WhatsAppOrder[] {
    return safeRead<WhatsAppOrder[]>(STORAGE_KEYS.orders, []);
  },
  saveOrders(orders: WhatsAppOrder[]): void {
    safeWrite(STORAGE_KEYS.orders, orders);
  },
  loadInquiries(): BalconyInquiry[] {
    return safeRead<BalconyInquiry[]>(STORAGE_KEYS.inquiries, []);
  },
  saveInquiries(inquiries: BalconyInquiry[]): void {
    safeWrite(STORAGE_KEYS.inquiries, inquiries);
  },
};
