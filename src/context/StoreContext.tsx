import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';
import {
  createInquiryInDb,
  createOrderInDb,
  deleteBalconyGardenFromDb,
  deleteGuideFromDb,
  deleteProductFromDb,
  loadAdminCatalogFromDb,
  loadPublicCatalogFromDb,
  saveBalconyGardenToDb,
  saveGuideToDb,
  saveProductToDb,
  seedInitialCatalogToDb,
  setBalconyGardenStatusInDb,
  updateInquiryStatusInDb,
  updateOrderStatusInDb,
} from '../services/firestoreRepository';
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
import { isProductVisible, shouldShowProductPrice } from '../utils/catalog';

interface ToastMessage {
  id: string;
  text: string;
}

export interface MutationResult {
  ok: boolean;
  error?: string;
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

  // Cloud Persistence Status
  isCatalogLoading: boolean;
  catalogSeeded: boolean;
  catalogError: string | null;
  isSeedingCatalog: boolean;
  refreshCatalog: () => Promise<void>;
  seedCatalogToCloud: () => Promise<MutationResult>;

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
  updateOrderStatus: (orderId: string, status: WhatsAppOrder['status']) => Promise<MutationResult>;
  submitBalconyInquiry: (inquiry: Omit<BalconyInquiry, 'id' | 'status' | 'createdAt'>) => BalconyInquiry;
  updateInquiryStatus: (inquiryId: string, status: BalconyInquiry['status']) => Promise<MutationResult>;

  // Admin CMS Mutations (confirmed by cloud database before updating state)
  saveProduct: (product: Product) => Promise<MutationResult>;
  deleteProduct: (productId: string) => Promise<MutationResult>;
  saveGuide: (guide: PlantGuide) => Promise<MutationResult>;
  deleteGuide: (guideId: string) => Promise<MutationResult>;
  saveBalconyGarden: (garden: BalconyGarden) => Promise<MutationResult>;
  deleteBalconyGarden: (gardenId: string) => Promise<MutationResult>;
  setBalconyGardenStatus: (gardenId: string, status: BalconyGarden['status']) => Promise<MutationResult>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function parseLocation(): { pathname: string; search: string } {
  if (typeof window === 'undefined') return { pathname: '/', search: '' };
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  };
}

function formatReadableDbError(error: unknown, fallback: string): string {
  if (!(error instanceof Error)) return fallback;
  try {
    const parsed = JSON.parse(error.message) as { error?: string };
    if (parsed.error?.includes('Missing or insufficient permissions')) {
      return 'Permission denied by database security rules. Please confirm you are signed in with an authorized administrator account.';
    }
    if (parsed.error) {
      return parsed.error;
    }
  } catch {
    if (error.message.includes('Missing or insufficient permissions')) {
      return 'Permission denied by database security rules. Please confirm you are signed in with an authorized administrator account.';
    }
    return error.message || fallback;
  }
  return fallback;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { user, authReady, adminChecked, isAdmin } = useAuth();
  const [loc, setLoc] = useState(parseLocation);

  // Initial seed / local fallback shown read-only until cloud database is seeded
  const [products, setProducts] = useState<Product[]>(() => storeRepository.loadProducts());
  const [guides, setGuides] = useState<PlantGuide[]>(() => storeRepository.loadGuides());
  const [balconyGardens, setBalconyGardens] = useState<BalconyGarden[]>(() =>
    storeRepository.loadBalconyGardens()
  );
  const [orders, setOrders] = useState<WhatsAppOrder[]>([]);
  const [inquiries, setInquiries] = useState<BalconyInquiry[]>([]);

  // Buyer preferences remain stored locally per browser
  const [cart, setCart] = useState<CartItem[]>(() => storeRepository.loadCart());
  const [wishlist, setWishlist] = useState<string[]>(() => storeRepository.loadWishlist());

  // Cloud database sync state
  const [isCatalogLoading, setIsCatalogLoading] = useState(true);
  const [catalogSeeded, setCatalogSeeded] = useState(false);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [isSeedingCatalog, setIsSeedingCatalog] = useState(false);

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

  // Persist ONLY buyer preferences in localStorage
  useEffect(() => storeRepository.saveCart(cart), [cart]);
  useEffect(() => storeRepository.saveWishlist(wishlist), [wishlist]);

  const showToast = useCallback((text: string) => {
    const id = `${Date.now()}`;
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3400);
  }, []);

  const refreshCatalog = useCallback(async () => {
    setIsCatalogLoading(true);
    setCatalogError(null);
    try {
      if (isAdmin && adminChecked && user) {
        const snapshot = await loadAdminCatalogFromDb();
        setCatalogSeeded(snapshot.seeded);
        setOrders(snapshot.orders);
        setInquiries(snapshot.inquiries);
        if (snapshot.seeded) {
          setProducts(snapshot.products);
          setBalconyGardens(snapshot.balconyGardens);
          setGuides(snapshot.guides);
        } else {
          // Keep existing local catalog intact so the admin can review & migrate it once
          setProducts(storeRepository.loadProducts());
          setBalconyGardens(storeRepository.loadBalconyGardens());
          setGuides(storeRepository.loadGuides());
        }
      } else {
        const snapshot = await loadPublicCatalogFromDb();
        setCatalogSeeded(snapshot.seeded);
        setOrders([]);
        setInquiries([]);
        if (snapshot.seeded) {
          setProducts(snapshot.products);
          setBalconyGardens(snapshot.balconyGardens);
          setGuides(snapshot.guides);
        }
      }
    } catch (error) {
      setCatalogError(
        formatReadableDbError(
          error,
          'Could not reach the cloud database. Please check your connection and try reloading.'
        )
      );
    } finally {
      setIsCatalogLoading(false);
    }
  }, [isAdmin, adminChecked, user]);

  useEffect(() => {
    if (!authReady) return;
    if (user && !adminChecked) return;
    void refreshCatalog();
  }, [authReady, adminChecked, isAdmin, user, refreshCatalog]);

  const seedCatalogToCloud = useCallback(async (): Promise<MutationResult> => {
    if (!isAdmin || !user) {
      return { ok: false, error: 'Only an authenticated administrator can initialize the cloud database.' };
    }
    setIsSeedingCatalog(true);
    setCatalogError(null);
    try {
      const localProducts = storeRepository.loadProducts();
      const localGardens = storeRepository.loadBalconyGardens();
      const localGuides = storeRepository.loadGuides();
      await seedInitialCatalogToDb(localProducts, localGardens, localGuides, user.uid);
      await refreshCatalog();
      showToast('Initial catalog synced permanently to the cloud database');
      return { ok: true };
    } catch (error) {
      const message = formatReadableDbError(
        error,
        'Failed to save the initial catalog to the cloud database.'
      );
      setCatalogError(message);
      return { ok: false, error: message };
    } finally {
      setIsSeedingCatalog(false);
    }
  }, [isAdmin, user, refreshCatalog, showToast]);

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
      if (!isProductVisible(product) || !shouldShowProductPrice(product)) return;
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
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const orderNum = `IDEN-${Date.now().toString().slice(-4)}${randomSuffix.toString().slice(0, 2)}`;
      const created: WhatsAppOrder = {
        ...orderData,
        id: `ord-${Date.now()}-${randomSuffix}`,
        orderNumber: orderNum,
        status: 'New',
        createdAt: new Date().toISOString(),
      };
      if (isAdmin) {
        setOrders((prev) => [created, ...prev]);
      }
      void createOrderInDb(created).catch((error) => {
        console.error('Failed to persist WhatsApp order:', error);
      });
      return created;
    },
    [isAdmin]
  );

  const updateOrderStatus = useCallback(
    async (orderId: string, status: WhatsAppOrder['status']): Promise<MutationResult> => {
      if (!isAdmin) {
        return { ok: false, error: 'Administrator sign-in required to update orders.' };
      }
      try {
        await updateOrderStatusInDb(orderId, status);
        setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
        showToast(`Order marked as ${status}`);
        return { ok: true };
      } catch (error) {
        const message = formatReadableDbError(error, 'Could not update order status.');
        showToast(message);
        return { ok: false, error: message };
      }
    },
    [isAdmin, showToast]
  );

  const submitBalconyInquiry = useCallback(
    (inquiryData: Omit<BalconyInquiry, 'id' | 'status' | 'createdAt'>) => {
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const created: BalconyInquiry = {
        ...inquiryData,
        id: `inq-${Date.now()}-${randomSuffix}`,
        status: 'New',
        createdAt: new Date().toISOString(),
      };
      if (isAdmin) {
        setInquiries((prev) => [created, ...prev]);
      }
      void createInquiryInDb(created).catch((error) => {
        console.error('Failed to persist balcony inquiry:', error);
      });
      return created;
    },
    [isAdmin]
  );

  const updateInquiryStatus = useCallback(
    async (inquiryId: string, status: BalconyInquiry['status']): Promise<MutationResult> => {
      if (!isAdmin) {
        return { ok: false, error: 'Administrator sign-in required to update inquiries.' };
      }
      try {
        await updateInquiryStatusInDb(inquiryId, status);
        setInquiries((prev) => prev.map((i) => (i.id === inquiryId ? { ...i, status } : i)));
        showToast(`Inquiry marked as ${status}`);
        return { ok: true };
      } catch (error) {
        const message = formatReadableDbError(error, 'Could not update inquiry status.');
        showToast(message);
        return { ok: false, error: message };
      }
    },
    [isAdmin, showToast]
  );

  const guardCloudWrite = useCallback((): MutationResult | null => {
    if (!isAdmin || !user) {
      return { ok: false, error: 'Please sign in as an administrator before saving changes.' };
    }
    if (!catalogSeeded) {
      return {
        ok: false,
        error:
          'Cloud database is not initialized yet. Click "Sync Initial Catalog to Cloud Database" at the top of the dashboard first.',
      };
    }
    return null;
  }, [isAdmin, user, catalogSeeded]);

  const saveProduct = useCallback(
    async (product: Product): Promise<MutationResult> => {
      const guard = guardCloudWrite();
      if (guard) return guard;
      try {
        const saved = await saveProductToDb(product);
        setProducts((prev) => {
          const exists = prev.some((p) => p.id === saved.id);
          return exists ? prev.map((p) => (p.id === saved.id ? saved : p)) : [saved, ...prev];
        });
        showToast(`Saved “${saved.name}” to database`);
        return { ok: true };
      } catch (error) {
        const message = formatReadableDbError(
          error,
          'Could not save this product to the cloud database. Please try again.'
        );
        return { ok: false, error: message };
      }
    },
    [guardCloudWrite, showToast]
  );

  const deleteProduct = useCallback(
    async (productId: string): Promise<MutationResult> => {
      const guard = guardCloudWrite();
      if (guard) return guard;
      try {
        await deleteProductFromDb(productId);
        setProducts((prev) => prev.filter((p) => p.id !== productId));
        showToast('Removed product from database');
        return { ok: true };
      } catch (error) {
        const message = formatReadableDbError(error, 'Could not delete this product.');
        showToast(message);
        return { ok: false, error: message };
      }
    },
    [guardCloudWrite, showToast]
  );

  const saveGuide = useCallback(
    async (guide: PlantGuide): Promise<MutationResult> => {
      const guard = guardCloudWrite();
      if (guard) return guard;
      try {
        const saved = await saveGuideToDb(guide);
        setGuides((prev) => {
          const exists = prev.some((g) => g.id === saved.id);
          return exists ? prev.map((g) => (g.id === saved.id ? saved : g)) : [saved, ...prev];
        });
        showToast(`Saved guide “${saved.title}” to database`);
        return { ok: true };
      } catch (error) {
        const message = formatReadableDbError(
          error,
          'Could not save this plant care guide to the cloud database.'
        );
        return { ok: false, error: message };
      }
    },
    [guardCloudWrite, showToast]
  );

  const deleteGuide = useCallback(
    async (guideId: string): Promise<MutationResult> => {
      const guard = guardCloudWrite();
      if (guard) return guard;
      try {
        await deleteGuideFromDb(guideId);
        setGuides((prev) => prev.filter((g) => g.id !== guideId));
        showToast('Removed plant care guide from database');
        return { ok: true };
      } catch (error) {
        const message = formatReadableDbError(error, 'Could not delete this guide.');
        showToast(message);
        return { ok: false, error: message };
      }
    },
    [guardCloudWrite, showToast]
  );

  const saveBalconyGarden = useCallback(
    async (garden: BalconyGarden): Promise<MutationResult> => {
      const guard = guardCloudWrite();
      if (guard) return guard;
      try {
        const saved = await saveBalconyGardenToDb(garden);
        setBalconyGardens((prev) => {
          const exists = prev.some((g) => g.id === saved.id);
          return exists ? prev.map((g) => (g.id === saved.id ? saved : g)) : [saved, ...prev];
        });
        showToast(
          saved.status === 'Published'
            ? `Published “${saved.name}” to database`
            : `Saved “${saved.name}” as ${saved.status}`
        );
        return { ok: true };
      } catch (error) {
        const message = formatReadableDbError(
          error,
          'Could not save this balcony garden to the cloud database.'
        );
        return { ok: false, error: message };
      }
    },
    [guardCloudWrite, showToast]
  );

  const deleteBalconyGarden = useCallback(
    async (gardenId: string): Promise<MutationResult> => {
      const guard = guardCloudWrite();
      if (guard) return guard;
      try {
        await deleteBalconyGardenFromDb(gardenId);
        setBalconyGardens((prev) => prev.filter((g) => g.id !== gardenId));
        showToast('Deleted balcony garden from database');
        return { ok: true };
      } catch (error) {
        const message = formatReadableDbError(error, 'Could not delete this balcony garden.');
        showToast(message);
        return { ok: false, error: message };
      }
    },
    [guardCloudWrite, showToast]
  );

  const setBalconyGardenStatus = useCallback(
    async (gardenId: string, status: BalconyGarden['status']): Promise<MutationResult> => {
      const guard = guardCloudWrite();
      if (guard) return guard;
      try {
        await setBalconyGardenStatusInDb(gardenId, status);
        setBalconyGardens((prev) =>
          prev.map((g) =>
            g.id === gardenId ? { ...g, status, updatedAt: new Date().toISOString() } : g
          )
        );
        showToast(`Garden marked as ${status}`);
        return { ok: true };
      } catch (error) {
        const message = formatReadableDbError(error, 'Could not update garden status.');
        showToast(message);
        return { ok: false, error: message };
      }
    },
    [guardCloudWrite, showToast]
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
    isCatalogLoading,
    catalogSeeded,
    catalogError,
    isSeedingCatalog,
    refreshCatalog,
    seedCatalogToCloud,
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
