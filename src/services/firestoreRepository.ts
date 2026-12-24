import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import type {
  BalconyGarden,
  BalconyInquiry,
  PlantGuide,
  Product,
  WhatsAppOrder,
} from '../types/store';

const COLLECTIONS = {
  admins: 'admins',
  products: 'products',
  privatePricing: 'product_pricing',
  balconyGardens: 'balcony_gardens',
  plantGuides: 'plant_guides',
  mediaAssets: 'media_assets',
  orders: 'orders',
  inquiries: 'inquiries',
  storeMeta: 'store_meta',
} as const;

const SEED_DOC_ID = 'catalog_seed';
const MEDIA_PREFIX = 'media://';
const MAX_MEDIA_DATA_URL_LENGTH = 445_000;

const mediaCache = new Map<string, string>();

function stripUndefined<T extends Record<string, unknown>>(obj: T): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== undefined) {
      out[key] = value;
    }
  }
  return out;
}

function normalizeImageRef(ref: string): string {
  const trimmed = (ref ?? '').trim();
  if (!trimmed) return '';
  return trimmed;
}

function extractContentType(dataUrl: string): 'image/jpeg' | 'image/webp' | 'image/png' {
  if (dataUrl.startsWith('data:image/webp;base64,')) return 'image/webp';
  if (dataUrl.startsWith('data:image/png;base64,')) return 'image/png';
  return 'image/jpeg';
}

export function isMediaRef(src: string): boolean {
  return typeof src === 'string' && src.startsWith(MEDIA_PREFIX);
}

export async function uploadMediaAsset(dataUrl: string): Promise<string> {
  if (!dataUrl.startsWith('data:image/')) {
    return dataUrl;
  }
  if (dataUrl.length > MAX_MEDIA_DATA_URL_LENGTH) {
    throw new Error(
      'Uploaded image is too large to save to cloud storage. Please choose a smaller JPG or PNG.'
    );
  }
  const assetId = `img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const path = `${COLLECTIONS.mediaAssets}/${assetId}`;
  try {
    await setDoc(doc(db, COLLECTIONS.mediaAssets, assetId), {
      id: assetId,
      contentType: extractContentType(dataUrl),
      dataUrl,
      createdAt: serverTimestamp(),
    });
    const ref = `${MEDIA_PREFIX}${assetId}`;
    mediaCache.set(ref, dataUrl);
    return ref;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function resolveMediaAsset(src: string): Promise<string> {
  if (!isMediaRef(src)) return src;
  const cached = mediaCache.get(src);
  if (cached) return cached;

  const assetId = src.slice(MEDIA_PREFIX.length);
  if (!/^[a-zA-Z0-9_-]+$/.test(assetId)) return '';
  const path = `${COLLECTIONS.mediaAssets}/${assetId}`;
  try {
    const snap = await getDoc(doc(db, COLLECTIONS.mediaAssets, assetId));
    if (!snap.exists()) return '';
    const data = snap.data() as { dataUrl?: unknown };
    if (typeof data.dataUrl === 'string' && data.dataUrl.startsWith('data:image/')) {
      mediaCache.set(src, data.dataUrl);
      return data.dataUrl;
    }
    return '';
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function ensureUploadedImagesPersisted(images: string[]): Promise<string[]> {
  const result: string[] = [];
  for (const src of images) {
    const cleaned = normalizeImageRef(src);
    if (!cleaned) continue;
    if (cleaned.startsWith('data:image/')) {
      const ref = await uploadMediaAsset(cleaned);
      result.push(ref);
    } else {
      result.push(cleaned);
    }
  }
  return result;
}

function buildProductFirestoreDoc(product: Product): Record<string, unknown> {
  const showPrice = product.showPrice !== false;
  const hidden = product.hidden === true;
  const cleanPrice = Number.isFinite(product.price) && product.price >= 0 ? Math.round(product.price) : 0;

  return stripUndefined({
    id: product.id,
    slug: product.slug,
    name: product.name.trim(),
    botanicalName: product.botanicalName?.trim() || undefined,
    mainCategory: product.mainCategory,
    subCategory: product.subCategory,
    shortDescription: product.shortDescription.trim(),
    description: product.description.trim() || product.shortDescription.trim(),
    // When price is hidden publicly, keep public document price at 0 and real price in product_pricing
    price: showPrice ? cleanPrice : 0,
    showPrice,
    hidden,
    availability: product.availability,
    image: product.image,
    images: (product.images ?? [product.image]).slice(0, 16),
    imagePosition: product.imagePosition,
    imageClass: product.imageClass,
    featured: Boolean(product.featured),
    bestseller: Boolean(product.bestseller),
    lifestyleTags: (product.lifestyleTags ?? []).slice(0, 10),
    dimensions: product.dimensions,
    variants: (product.variants?.length ? product.variants : [{ id: 'v-std', label: 'Standard Planter', priceDelta: 0 }]).slice(0, 20),
    care: product.care,
    createdAt: product.createdAt || new Date().toISOString(),
    updatedAt: serverTimestamp(),
  });
}

function buildGardenFirestoreDoc(garden: BalconyGarden): Record<string, unknown> {
  return stripUndefined({
    id: garden.id,
    slug: garden.slug,
    name: garden.name.trim(),
    categoryLabel: garden.categoryLabel.trim(),
    shortDescription: garden.shortDescription.trim(),
    startingPrice: Number.isFinite(garden.startingPrice) ? Math.round(garden.startingPrice) : 0,
    balconySize: garden.balconySize ?? '',
    plantCount: Number.isFinite(garden.plantCount) ? Math.max(0, Math.round(garden.plantCount)) : 0,
    sunlightRequirement: garden.sunlightRequirement ?? '',
    maintenanceDifficulty: garden.maintenanceDifficulty,
    availability: garden.availability,
    status: garden.status,
    mainImage: garden.mainImage,
    mainImagePosition: garden.mainImagePosition,
    mainImageClass: garden.mainImageClass,
    galleryImages: (garden.galleryImages ?? []).slice(0, 16),
    packageOptions: (garden.packageOptions ?? []).slice(0, 15),
    about: garden.about,
    plantAllocations: (garden.plantAllocations ?? []).slice(0, 40),
    potsAndPlanters: (garden.potsAndPlanters ?? []).slice(0, 30),
    growingMaterials: (garden.growingMaterials ?? []).slice(0, 30),
    accessories: (garden.accessories ?? []).slice(0, 30),
    installationAndSetup: (garden.installationAndSetup ?? []).slice(0, 30),
    careGuide: garden.careGuide,
    suitability: garden.suitability,
    relatedGardenSlugs: (garden.relatedGardenSlugs ?? []).slice(0, 12),
    createdAt: garden.createdAt || new Date().toISOString(),
    updatedAt: serverTimestamp(),
  });
}

function buildGuideFirestoreDoc(guide: PlantGuide): Record<string, unknown> {
  return stripUndefined({
    id: guide.id,
    slug: guide.slug,
    title: guide.title.trim(),
    commonName: guide.commonName?.trim() || undefined,
    botanicalName: guide.botanicalName.trim(),
    summary: guide.summary.trim(),
    sunlight: guide.sunlight.trim(),
    watering: guide.watering.trim(),
    soil: guide.soil.trim(),
    humidityAndClimate: guide.humidityAndClimate ?? '',
    bengaluruTip: guide.bengaluruTip ?? '',
    difficulty: guide.difficulty,
    readTime: guide.readTime.trim() || '4 min read',
    image: guide.image,
    imagePosition: guide.imagePosition,
    relatedProductSlugs: (guide.relatedProductSlugs ?? []).slice(0, 20),
    updatedAt: serverTimestamp(),
  });
}

function toIsoString(val: unknown): string {
  if (typeof val === 'string') return val;
  if (val && typeof val === 'object' && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  return new Date().toISOString();
}

export async function checkIsAdminUser(uid: string, email: string | null, emailVerified: boolean): Promise<boolean> {
  if (!uid || !emailVerified) return false;
  if (email && email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  const path = `${COLLECTIONS.admins}/${uid}`;
  try {
    const snap = await getDoc(doc(db, COLLECTIONS.admins, uid));
    return snap.exists() && snap.data()?.role === 'admin';
  } catch {
    return false;
  }
}

export interface PublicCatalogSnapshot {
  seeded: boolean;
  products: Product[];
  balconyGardens: BalconyGarden[];
  guides: PlantGuide[];
}

export async function loadPublicCatalogFromDb(): Promise<PublicCatalogSnapshot> {
  let seeded = false;
  try {
    const metaSnap = await getDoc(doc(db, COLLECTIONS.storeMeta, SEED_DOC_ID));
    seeded = metaSnap.exists() && metaSnap.data()?.seeded === true;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${COLLECTIONS.storeMeta}/${SEED_DOC_ID}`);
  }

  if (!seeded) {
    return {
      seeded: false,
      products: [],
      balconyGardens: [],
      guides: [],
    };
  }

  try {
    const [prodSnap, gardenSnap, guideSnap] = await Promise.all([
      getDocs(query(collection(db, COLLECTIONS.products), where('hidden', '==', false), limit(200))),
      getDocs(query(collection(db, COLLECTIONS.balconyGardens), where('status', '==', 'Published'), limit(100))),
      getDocs(query(collection(db, COLLECTIONS.plantGuides), limit(200))),
    ]);

    const products = prodSnap.docs.map((d) => {
      const raw = d.data() as Record<string, unknown>;
      return {
        ...raw,
        id: d.id,
        showPrice: typeof raw.showPrice === 'boolean' ? raw.showPrice : true,
        hidden: raw.hidden === true,
        price: typeof raw.price === 'number' ? raw.price : 0,
      } as Product;
    });

    const balconyGardens = gardenSnap.docs.map((d) => ({
      ...(d.data() as Omit<BalconyGarden, 'id' | 'updatedAt'>),
      id: d.id,
      updatedAt: toIsoString(d.data().updatedAt),
    }));

    const guides = guideSnap.docs.map((d) => ({
      ...(d.data() as Omit<PlantGuide, 'id' | 'updatedAt'>),
      id: d.id,
      updatedAt: toIsoString(d.data().updatedAt),
    }));

    return { seeded: true, products, balconyGardens, guides };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTIONS.products);
  }
}

export interface AdminCatalogSnapshot extends PublicCatalogSnapshot {
  orders: WhatsAppOrder[];
  inquiries: BalconyInquiry[];
}

export async function loadAdminCatalogFromDb(): Promise<AdminCatalogSnapshot> {
  let seeded = false;
  try {
    const metaSnap = await getDoc(doc(db, COLLECTIONS.storeMeta, SEED_DOC_ID));
    seeded = metaSnap.exists() && metaSnap.data()?.seeded === true;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${COLLECTIONS.storeMeta}/${SEED_DOC_ID}`);
  }

  try {
    const [prodSnap, pricingSnap, gardenSnap, guideSnap, orderSnap, inquirySnap] = await Promise.all([
      getDocs(query(collection(db, COLLECTIONS.products), limit(250))),
      getDocs(query(collection(db, COLLECTIONS.privatePricing), limit(250))),
      getDocs(query(collection(db, COLLECTIONS.balconyGardens), limit(150))),
      getDocs(query(collection(db, COLLECTIONS.plantGuides), limit(250))),
      getDocs(query(collection(db, COLLECTIONS.orders), limit(200))),
      getDocs(query(collection(db, COLLECTIONS.inquiries), limit(200))),
    ]);

    const privatePriceMap = new Map<string, number>();
    for (const d of pricingSnap.docs) {
      const data = d.data() as { price?: unknown };
      if (typeof data.price === 'number') {
        privatePriceMap.set(d.id, data.price);
      }
    }

    const products = prodSnap.docs.map((d) => {
      const raw = d.data() as Record<string, unknown>;
      const showPrice = typeof raw.showPrice === 'boolean' ? raw.showPrice : true;
      const privatePrice = privatePriceMap.get(d.id);
      const price = !showPrice && typeof privatePrice === 'number'
        ? privatePrice
        : typeof raw.price === 'number'
          ? raw.price
          : 0;
      return {
        ...raw,
        id: d.id,
        showPrice,
        hidden: raw.hidden === true,
        price,
      } as Product;
    });

    const balconyGardens = gardenSnap.docs.map((d) => ({
      ...(d.data() as Omit<BalconyGarden, 'id' | 'updatedAt'>),
      id: d.id,
      updatedAt: toIsoString(d.data().updatedAt),
    }));

    const guides = guideSnap.docs.map((d) => ({
      ...(d.data() as Omit<PlantGuide, 'id' | 'updatedAt'>),
      id: d.id,
      updatedAt: toIsoString(d.data().updatedAt),
    }));

    const orders = orderSnap.docs
      .map((d) => ({
        ...(d.data() as Omit<WhatsAppOrder, 'id' | 'createdAt'>),
        id: d.id,
        createdAt: toIsoString(d.data().createdAt),
      }))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    const inquiries = inquirySnap.docs
      .map((d) => ({
        ...(d.data() as Omit<BalconyInquiry, 'id' | 'createdAt'>),
        id: d.id,
        createdAt: toIsoString(d.data().createdAt),
      }))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    return { seeded, products, balconyGardens, guides, orders, inquiries };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admin_catalog');
  }
}

export async function saveProductToDb(product: Product): Promise<Product> {
  const uploadedMainList = await ensureUploadedImagesPersisted([product.image]);
  const mainImage = uploadedMainList[0] ?? product.image;
  const rawGallery = product.images?.length ? product.images : [mainImage];
  const uploadedGallery = await ensureUploadedImagesPersisted(rawGallery);
  const normalizedGallery = [
    mainImage,
    ...uploadedGallery.filter((src) => src && src !== mainImage),
  ].slice(0, 16);

  const normalizedProduct: Product = {
    ...product,
    image: mainImage,
    images: normalizedGallery,
    showPrice: product.showPrice !== false,
    hidden: product.hidden === true,
    price: Math.round(product.price),
  };

  const batch = writeBatch(db);
  const prodRef = doc(db, COLLECTIONS.products, normalizedProduct.id);
  const priceRef = doc(db, COLLECTIONS.privatePricing, normalizedProduct.id);

  batch.set(prodRef, buildProductFirestoreDoc(normalizedProduct));
  if (normalizedProduct.showPrice === false) {
    batch.set(priceRef, {
      productId: normalizedProduct.id,
      price: normalizedProduct.price,
      updatedAt: serverTimestamp(),
    });
  } else {
    batch.delete(priceRef);
  }

  try {
    await batch.commit();
    return normalizedProduct;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${COLLECTIONS.products}/${normalizedProduct.id}`);
  }
}

export async function deleteProductFromDb(productId: string): Promise<void> {
  const batch = writeBatch(db);
  batch.delete(doc(db, COLLECTIONS.products, productId));
  batch.delete(doc(db, COLLECTIONS.privatePricing, productId));
  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${COLLECTIONS.products}/${productId}`);
  }
}

export async function saveBalconyGardenToDb(garden: BalconyGarden): Promise<BalconyGarden> {
  const uploadedMain = await ensureUploadedImagesPersisted([garden.mainImage]);
  const mainImage = uploadedMain[0] ?? garden.mainImage;
  const uploadedGallery = await ensureUploadedImagesPersisted(
    garden.galleryImages?.length ? garden.galleryImages : [mainImage]
  );
  const normalizedGarden: BalconyGarden = {
    ...garden,
    mainImage,
    galleryImages: [mainImage, ...uploadedGallery.filter((s) => s && s !== mainImage)].slice(0, 16),
    updatedAt: new Date().toISOString(),
  };

  const path = `${COLLECTIONS.balconyGardens}/${normalizedGarden.id}`;
  try {
    await setDoc(doc(db, COLLECTIONS.balconyGardens, normalizedGarden.id), buildGardenFirestoreDoc(normalizedGarden));
    return normalizedGarden;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteBalconyGardenFromDb(gardenId: string): Promise<void> {
  const path = `${COLLECTIONS.balconyGardens}/${gardenId}`;
  try {
    await deleteDoc(doc(db, COLLECTIONS.balconyGardens, gardenId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function setBalconyGardenStatusInDb(
  gardenId: string,
  status: BalconyGarden['status']
): Promise<void> {
  const path = `${COLLECTIONS.balconyGardens}/${gardenId}`;
  try {
    await updateDoc(doc(db, COLLECTIONS.balconyGardens, gardenId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveGuideToDb(guide: PlantGuide): Promise<PlantGuide> {
  const uploaded = await ensureUploadedImagesPersisted([guide.image]);
  const normalizedGuide: PlantGuide = {
    ...guide,
    image: uploaded[0] ?? guide.image,
    updatedAt: new Date().toISOString(),
  };
  const path = `${COLLECTIONS.plantGuides}/${normalizedGuide.id}`;
  try {
    await setDoc(doc(db, COLLECTIONS.plantGuides, normalizedGuide.id), buildGuideFirestoreDoc(normalizedGuide));
    return normalizedGuide;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteGuideFromDb(guideId: string): Promise<void> {
  const path = `${COLLECTIONS.plantGuides}/${guideId}`;
  try {
    await deleteDoc(doc(db, COLLECTIONS.plantGuides, guideId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function createOrderInDb(order: WhatsAppOrder): Promise<void> {
  const path = `${COLLECTIONS.orders}/${order.id}`;
  try {
    await setDoc(doc(db, COLLECTIONS.orders, order.id), {
      id: order.id,
      orderNumber: order.orderNumber,
      customerName: order.customerName.trim().slice(0, 140),
      phone: order.phone.trim().slice(0, 32),
      locality: order.locality.trim().slice(0, 160),
      address: order.address.trim().slice(0, 600),
      notes: (order.notes ?? '').trim().slice(0, 1000),
      items: order.items.slice(0, 50),
      subtotal: Math.max(0, Math.round(order.subtotal)),
      status: 'New',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateOrderStatusInDb(
  orderId: string,
  status: WhatsAppOrder['status']
): Promise<void> {
  const path = `${COLLECTIONS.orders}/${orderId}`;
  try {
    await updateDoc(doc(db, COLLECTIONS.orders, orderId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function createInquiryInDb(inquiry: BalconyInquiry): Promise<void> {
  const path = `${COLLECTIONS.inquiries}/${inquiry.id}`;
  try {
    await setDoc(doc(db, COLLECTIONS.inquiries, inquiry.id), {
      id: inquiry.id,
      customerName: inquiry.customerName.trim().slice(0, 140),
      phone: inquiry.phone.trim().slice(0, 32),
      locality: inquiry.locality.trim().slice(0, 160),
      balconySize: inquiry.balconySize.trim().slice(0, 120),
      sunlightExposure: inquiry.sunlightExposure,
      preferredCollection: inquiry.preferredCollection.trim().slice(0, 160),
      notes: (inquiry.notes ?? '').trim().slice(0, 1500),
      status: 'New',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateInquiryStatusInDb(
  inquiryId: string,
  status: BalconyInquiry['status']
): Promise<void> {
  const path = `${COLLECTIONS.inquiries}/${inquiryId}`;
  try {
    await updateDoc(doc(db, COLLECTIONS.inquiries, inquiryId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function seedInitialCatalogToDb(
  products: Product[],
  gardens: BalconyGarden[],
  guides: PlantGuide[],
  adminUid: string
): Promise<void> {
  const migratedProducts: Product[] = [];
  for (const p of products) {
    const [mainImg] = await ensureUploadedImagesPersisted([p.image]);
    const gal = await ensureUploadedImagesPersisted(p.images?.length ? p.images : [mainImg ?? p.image]);
    migratedProducts.push({
      ...p,
      image: mainImg ?? p.image,
      images: gal.slice(0, 16),
      showPrice: p.showPrice !== false,
      hidden: p.hidden === true,
    });
  }

  const migratedGardens: BalconyGarden[] = [];
  for (const g of gardens) {
    const [mainImg] = await ensureUploadedImagesPersisted([g.mainImage]);
    const gal = await ensureUploadedImagesPersisted(g.galleryImages?.length ? g.galleryImages : [mainImg ?? g.mainImage]);
    migratedGardens.push({
      ...g,
      mainImage: mainImg ?? g.mainImage,
      galleryImages: gal.slice(0, 16),
    });
  }

  const migratedGuides: PlantGuide[] = [];
  for (const guide of guides) {
    const [img] = await ensureUploadedImagesPersisted([guide.image]);
    migratedGuides.push({
      ...guide,
      image: img ?? guide.image,
    });
  }

  const batch = writeBatch(db);
  for (const p of migratedProducts) {
    batch.set(doc(db, COLLECTIONS.products, p.id), buildProductFirestoreDoc(p));
    if (p.showPrice === false) {
      batch.set(doc(db, COLLECTIONS.privatePricing, p.id), {
        productId: p.id,
        price: Math.round(p.price),
        updatedAt: serverTimestamp(),
      });
    }
  }
  for (const g of migratedGardens) {
    batch.set(doc(db, COLLECTIONS.balconyGardens, g.id), buildGardenFirestoreDoc(g));
  }
  for (const guide of migratedGuides) {
    batch.set(doc(db, COLLECTIONS.plantGuides, guide.id), buildGuideFirestoreDoc(guide));
  }
  batch.set(doc(db, COLLECTIONS.storeMeta, SEED_DOC_ID), {
    seeded: true,
    seededAt: serverTimestamp(),
    seededBy: adminUid,
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${COLLECTIONS.storeMeta}/${SEED_DOC_ID}`);
  }
}
