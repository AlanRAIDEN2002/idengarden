import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { storeRepository } from '../services/storeRepository';
import type {
  BalconyGarden,
  BalconyInquiry,
  CartItem,
  PlantGuide,
  Product,
  WhatsAppOrder,
} from '../types/store';
import {
  addOrIncrementBalconyCartItem,
  addOrIncrementCartItem,
  calculateCartSubtotal,
  resolveCartLines,
  updateCartItemQuantity,
  type ResolvedCartLine,
} from '../utils/cart';
import { shouldShowProductPrice } from '../utils/catalog';

interface ToastMessage {
  id: string;
  text: string;
}

interface StoreContextValue {
  // Navigation
  pathname: string;
  searchParams: URLSearchParams;
  navigate: (to: string) => void;

  // Data
  products: Product[];
  guides: PlantGuide[];
  balconyGardens: BalconyGarden[];
  cart: CartItem[];
  cartLines: ResolvedCartLine[];
  cartCount: number;
  cartSubtotal: number;
  wishlist: string[];
  orders: WhatsAppOrder[];
  inquiries: BalconyInquiry[];

  // UI Overlays
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  activePolicy: string | null;
  setActivePolicy: (policy: string | null) => void;
  toast: ToastMessage | null;
  showToast: (text: string) => void;

  // Cart & Wishlist Actions
  addToCart: (product: Product, variantId?: string, quantity?: number, openDrawer?: boolean) => void;
  addBalconyGardenToCart: (
    garden: BalconyGarden,
    packageOptionId?: string,
    quantity?: number,
    openDrawer?: boolean
  ) => void;
  setItemQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;

  // Orders & Inquiries
  recordOrder: (order: Omit<WhatsAppOrder, 'id' | 'orderNumber' | 'status' | 'createdAt'>) => WhatsAppOrder;
  updateOrderStatus: (orderId: string, status: WhatsAppOrder['status']) => void;
  submitBalconyInquiry: (inquiry: Omit<BalconyInquiry, 'id' | 'status' | 'createdAt'>) => BalconyInquiry;
  updateInquiryStatus: (inquiryId: string, status: BalconyInquiry['status']) => void;

  // Admin CMS Mutations
  saveProduct: (product: Product) => boolean;
  deleteProduct: (productId: string) => void;
  saveGuide: (guide: PlantGuide) => void;
  deleteGuide: (guideId: string) => void;
  saveBalconyGarden: (garden: BalconyGarden) => boolean;
  deleteBalconyGarden: (gardenId: string) => void;
  setBalconyGardenStatus: (gardenId: string, status: BalconyGarden['status']) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function parseLocation(): { pathname: string; search: string } {
  if (typeof window === 'undefined') return { pathname: '/', search: '' };
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [loc, setLoc] = useState(parseLocation);
  const [products, setProducts] = useState<Product[]>(() => storeRepository.loadProducts());
  const [guides, setGuides] = useState<PlantGuide[]>(() => storeRepository.loadGuides());
  const [balconyGardens, setBalconyGardens] = useState<BalconyGarden[]>(() =>
    storeRepository.loadBalconyGardens()
  );
  const [cart, setCart] = useState<CartItem[]>(() => storeRepository.loadCart());
  const [wishlist, setWishlist] = useState<string[]>(() => storeRepository.loadWishlist());
  const [orders, setOrders] = useState<WhatsAppOrder[]>(() => storeRepository.loadOrders());
  const [inquiries, setInquiries] = useState<BalconyInquiry[]>(() => storeRepository.loadInquiries());

  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Sync URL with browser back/forward
  useEffect(() => {
    const onPopState = () => setLoc(parseLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Persist repository collections
  useEffect(() => {
    storeRepository.saveProducts(products);
  }, [products]);
  useEffect(() => storeRepository.saveGuides(guides), [guides]);
  useEffect(() => {
    storeRepository.saveBalconyGardens(balconyGardens);
  }, [balconyGardens]);
  useEffect(() => storeRepository.saveCart(cart), [cart]);
  useEffect(() => storeRepository.saveWishlist(wishlist), [wishlist]);
  useEffect(() => storeRepository.saveOrders(orders), [orders]);
  useEffect(() => storeRepository.saveInquiries(inquiries), [inquiries]);

  const showToast = useCallback((text: string) => {
    const id = `${Date.now()}`;
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3200);
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    window.history.pushState({}, '', `${url.pathname}${url.search}`);
    setLoc({ pathname: url.pathname, search: url.search });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const searchParams = useMemo(() => new URLSearchParams(loc.search), [loc.search]);

  const cartLines = useMemo(
    () => resolveCartLines(cart, products, balconyGardens),
    [cart, products, balconyGardens]
  );
  const cartCount = useMemo(
    () => cartLines.reduce((sum, line) => sum + Math.max(0, line.quantity), 0),
    [cartLines]
  );
  const cartSubtotal = useMemo(() => calculateCartSubtotal(cartLines), [cartLines]);

  const addToCart = useCallback(
    (product: Product, variantId?: string, quantity = 1, openDrawer = false) => {
      if (!shouldShowProductPrice(product)) return;
      setCart((prev) => addOrIncrementCartItem(prev, product, variantId, quantity));
      showToast(`Added ${product.name} to your bag`);
      if (openDrawer) setCartOpen(true);
    },
    [showToast]
  );

  const addBalconyGardenToCart = useCallback(
    (garden: BalconyGarden, packageOptionId?: string, quantity = 1, openDrawer = false) => {
      setCart((prev) => addOrIncrementBalconyCartItem(prev, garden, packageOptionId, quantity));
      showToast(`Added ${garden.name} to your bag`);
      if (openDrawer) setCartOpen(true);
    },
    [showToast]
  );

  const setItemQuantity = useCallback(
    (productId: string, variantId: string, quantity: number) => {
      setCart((prev) => updateCartItemQuantity(prev, productId, variantId, quantity));
    },
    []
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(exists ? 'Removed from saved plants' : 'Saved to your wishlist');
        return next;
      });
    },
    [showToast]
  );

  const recordOrder = useCallback(
    (orderData: Omit<WhatsAppOrder, 'id' | 'orderNumber' | 'status' | 'createdAt'>) => {
      const orderNum = `IDEN-${1041 + orders.length}`;
      const created: WhatsAppOrder = {
        ...orderData,
        id: `ord-${Date.now()}`,
        orderNumber: orderNum,
        status: 'New',
        createdAt: new Date().toISOString(),
      };
      setOrders((prev) => [created, ...prev]);
      return created;
    },
    [orders.length]
  );

  const updateOrderStatus = useCallback((orderId: string, status: WhatsAppOrder['status']) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  }, []);

  const submitBalconyInquiry = useCallback(
    (inquiryData: Omit<BalconyInquiry, 'id' | 'status' | 'createdAt'>) => {
      const created: BalconyInquiry = {
        ...inquiryData,
        id: `inq-${Date.now()}`,
        status: 'New',
        createdAt: new Date().toISOString(),
      };
      setInquiries((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const updateInquiryStatus = useCallback(
    (inquiryId: string, status: BalconyInquiry['status']) => {
      setInquiries((prev) => prev.map((i) => (i.id === inquiryId ? { ...i, status } : i)));
    },
    []
  );

  const saveProduct = useCallback(
    (product: Product): boolean => {
      const exists = products.some((p) => p.id === product.id);
      const next = exists
        ? products.map((p) => (p.id === product.id ? product : p))
        : [product, ...products];
      setProducts(next);
      const persisted = storeRepository.saveProducts(next);
      if (!persisted) {
        showToast(
          'Updated in this session, but browser storage is full — try smaller or fewer uploaded photos.'
        );
        return false;
      }
      showToast(`Saved "${product.name}" to catalog`);
      return true;
    },
    [products, showToast]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      showToast('Removed item from catalog');
    },
    [showToast]
  );

  const saveGuide = useCallback(
    (guide: PlantGuide) => {
      setGuides((prev) => {
        const exists = prev.some((g) => g.id === guide.id);
        return exists ? prev.map((g) => (g.id === guide.id ? guide : g)) : [guide, ...prev];
      });
      showToast(`Saved guide "${guide.title}"`);
    },
    [showToast]
  );

  const deleteGuide = useCallback(
    (guideId: string) => {
      setGuides((prev) => prev.filter((g) => g.id !== guideId));
      showToast('Removed plant care guide');
    },
    [showToast]
  );

  const saveBalconyGarden = useCallback(
    (garden: BalconyGarden): boolean => {
      const exists = balconyGardens.some((g) => g.id === garden.id);
      const next = exists
        ? balconyGardens.map((g) => (g.id === garden.id ? garden : g))
        : [garden, ...balconyGardens];
      setBalconyGardens(next);
      const persisted = storeRepository.saveBalconyGardens(next);
      if (!persisted) {
        showToast(
          'Updated in this session, but browser storage is full — try smaller or fewer uploaded photos.'
        );
        return false;
      }
      showToast(
        garden.status === 'Published'
          ? `Published "${garden.name}"`
          : `Saved "${garden.name}" as ${garden.status}`
      );
      return true;
    },
    [balconyGardens, showToast]
  );

  const deleteBalconyGarden = useCallback(
    (gardenId: string) => {
      setBalconyGardens((prev) => prev.filter((g) => g.id !== gardenId));
      showToast('Deleted balcony garden');
    },
    [showToast]
  );

  const setBalconyGardenStatus = useCallback(
    (gardenId: string, status: BalconyGarden['status']) => {
      setBalconyGardens((prev) =>
        prev.map((g) =>
          g.id === gardenId ? { ...g, status, updatedAt: new Date().toISOString() } : g
        )
      );
      showToast(`Garden marked as ${status}`);
    },
    [showToast]
  );

  const value: StoreContextValue = {
    pathname: loc.pathname,
    searchParams,
    navigate,
    products,
    guides,
    balconyGardens,
    cart,
    cartLines,
    cartCount,
    cartSubtotal,
    wishlist,
    orders,
    inquiries,
    isCartOpen,
    setCartOpen,
    isSearchOpen,
    setSearchOpen,
    activePolicy,
    setActivePolicy,
    toast,
    showToast,
    addToCart,
    addBalconyGardenToCart,
    setItemQuantity,
    clearCart,
    toggleWishlist,
    recordOrder,
    updateOrderStatus,
    submitBalconyInquiry,
    updateInquiryStatus,
    saveProduct,
    deleteProduct,
    saveGuide,
    deleteGuide,
    saveBalconyGarden,
    deleteBalconyGarden,
    setBalconyGardenStatus,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
