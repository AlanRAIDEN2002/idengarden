import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_BALCONY_GARDENS } from '../data/balconyGardens';
import { INITIAL_PLANT_GUIDES, INITIAL_PRODUCTS } from '../data/catalog';
import {
  buildBalconyEnquiryMessage,
  getGardenGalleryImages,
  getGardenPlantTotal,
  getMaintenanceIndicator,
  getPublishedBalconyGardens,
  getRelatedBalconyGardens,
  resolveGardenPlants,
} from './balconyGardens';
import {
  filterAndSortProducts,
  filterPlantGuides,
  formatINR,
  getProductGalleryImages,
  slugify,
} from './catalog';
import {
  addOrIncrementBalconyCartItem,
  addOrIncrementCartItem,
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculateCartCount,
  calculateCartSubtotal,
  resolveCartLines,
  updateCartItemQuantity,
} from './cart';

test('formatINR formats Indian Rupee values cleanly without decimals', () => {
  assert.equal(formatINR(1650), '₹1,650');
  assert.equal(formatINR(48000), '₹48,000');
});

test('slugify generates clean SEO-friendly slugs', () => {
  assert.equal(slugify('Fiddle Leaf Fig (10")'), 'fiddle-leaf-fig-10');
  assert.equal(slugify('  Easy Green Balcony  '), 'easy-green-balcony');
});

test('filterAndSortProducts filters by category, lifestyle, query and sorts by price', () => {
  const plants = filterAndSortProducts(INITIAL_PRODUCTS, { mainCategory: 'plants' });
  assert.ok(plants.length >= 5);
  assert.ok(plants.every((p) => p.mainCategory === 'plants'));

  const lowLight = filterAndSortProducts(INITIAL_PRODUCTS, {
    lifestyle: 'low-light-plants',
    sortBy: 'price-asc',
  });
  assert.ok(lowLight.length >= 2);
  for (let i = 1; i < lowLight.length; i += 1) {
    assert.ok(lowLight[i].price >= lowLight[i - 1].price);
  }

  const lecaSearch = filterAndSortProducts(INITIAL_PRODUCTS, { query: 'LECA' });
  assert.equal(lecaSearch.length, 1);
  assert.equal(lecaSearch[0].slug, 'expanded-clay-balls-leca');
});

test('filterPlantGuides filters encyclopedia guides by query and difficulty', () => {
  const beginner = filterPlantGuides(INITIAL_PLANT_GUIDES, '', 'Beginner Friendly');
  assert.ok(beginner.length >= 2);
  const monstera = filterPlantGuides(INITIAL_PLANT_GUIDES, 'monstera', 'all');
  assert.equal(monstera.length, 1);
});

test('cart calculations handle variants, increments, removals and WhatsApp order message', () => {
  const fiddle = INITIAL_PRODUCTS.find((p) => p.id === 'prod-fiddle-leaf-fig')!;
  let cart = addOrIncrementCartItem([], fiddle, 'v-teak-stand', 1);
  cart = addOrIncrementCartItem(cart, fiddle, 'v-teak-stand', 2);

  assert.equal(calculateCartCount(cart), 3);

  const lines = resolveCartLines(cart, INITIAL_PRODUCTS);
  assert.equal(lines.length, 1);
  assert.equal(lines[0].unitPrice, fiddle.price + 950);
  assert.equal(calculateCartSubtotal(lines), (fiddle.price + 950) * 3);

  const msg = buildWhatsAppOrderMessage({
    orderNumber: 'IDEN-1042',
    customerName: 'Aarav Rao',
    phone: '9845012345',
    locality: 'Indiranagar',
    address: '12th Main, HAL 2nd Stage',
    lines,
    subtotal: calculateCartSubtotal(lines),
  });
  assert.ok(msg.includes('IDEN-1042'));
  assert.ok(msg.includes('Aarav Rao'));
  assert.ok(msg.includes('Fiddle Leaf Fig'));

  const url = buildWhatsAppUrl('+91 80412 39876', msg);
  assert.ok(url.startsWith('https://wa.me/918041239876?text='));

  const emptied = updateCartItemQuantity(cart, fiddle.id, 'v-teak-stand', 0);
  assert.equal(emptied.length, 0);
});

test('getProductGalleryImages reads product.images array and falls back to single product.image', () => {
  const fiddle = INITIAL_PRODUCTS.find((p) => p.id === 'prod-fiddle-leaf-fig')!;
  const fiddleImages = getProductGalleryImages(fiddle);
  assert.ok(fiddleImages.length >= 4 && fiddleImages.length <= 5);
  assert.equal(fiddleImages[0], fiddle.image);

  assert.deepEqual(getProductGalleryImages({ image: '/only-one.jpg' }), ['/only-one.jpg']);
  assert.deepEqual(getProductGalleryImages({ image: '/only-one.jpg', images: [] }), [
    '/only-one.jpg',
  ]);
  assert.deepEqual(
    getProductGalleryImages({ image: '/main.jpg', images: ['  ', '/alt.jpg'] }),
    ['/alt.jpg']
  );
});

test('INITIAL_BALCONY_GARDENS defines 10 curated gardens linked exclusively to existing Plant Wiki entries', () => {
  assert.equal(INITIAL_BALCONY_GARDENS.length, 10);
  const slugs = new Set(INITIAL_BALCONY_GARDENS.map((g) => g.slug));
  assert.equal(slugs.size, 10);

  for (const garden of INITIAL_BALCONY_GARDENS) {
    assert.ok(garden.plantAllocations.length >= 2, `${garden.name} must allocate plants`);
    const resolved = resolveGardenPlants(garden, INITIAL_PLANT_GUIDES);
    assert.equal(
      resolved.length,
      garden.plantAllocations.length,
      `Every plant in ${garden.name} must resolve to an existing Plant Wiki guide`
    );
    for (const plant of resolved) {
      assert.ok(plant.profileUrl.startsWith('/plant-journal/'));
      assert.ok(plant.commonName.length > 0);
      assert.ok(plant.botanicalName.length > 0);
    }
    assert.ok(getGardenPlantTotal(garden) > 0);
    assert.ok(getGardenGalleryImages(garden).length >= 3);
    assert.ok(!garden.careGuide.watering.toLowerCase().includes('maintenance-free'));
  }
});

test('balcony garden publishing, related gardens, maintenance indicator, and cart/WhatsApp resolution work end-to-end', () => {
  const minimalist = INITIAL_BALCONY_GARDENS.find((g) => g.slug === 'minimalist-balcony-garden')!;
  const draftGarden = { ...minimalist, id: 'bg-draft-test', slug: 'draft-test', status: 'Draft' as const };
  const published = getPublishedBalconyGardens([...INITIAL_BALCONY_GARDENS, draftGarden]);
  assert.equal(published.length, 10);
  assert.ok(!published.some((g) => g.id === 'bg-draft-test'));

  const related = getRelatedBalconyGardens(minimalist, INITIAL_BALCONY_GARDENS, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((g) => g.id !== minimalist.id));

  assert.equal(getMaintenanceIndicator('Easy').activeSteps, 1);
  assert.equal(getMaintenanceIndicator('Moderate').activeSteps, 2);
  assert.equal(getMaintenanceIndicator('Advanced').activeSteps, 3);

  const secondPkg = minimalist.packageOptions[1];
  let cart = addOrIncrementBalconyCartItem([], minimalist, secondPkg.id, 1);
  cart = addOrIncrementBalconyCartItem(cart, minimalist, secondPkg.id, 1);
  const lines = resolveCartLines(cart, INITIAL_PRODUCTS, INITIAL_BALCONY_GARDENS);
  assert.equal(lines.length, 1);
  assert.equal(lines[0].name, minimalist.name);
  assert.equal(lines[0].variantLabel, secondPkg.label);
  assert.equal(lines[0].unitPrice, minimalist.startingPrice + secondPkg.priceDelta);
  assert.equal(lines[0].quantity, 2);
  assert.equal(calculateCartSubtotal(lines), (minimalist.startingPrice + secondPkg.priceDelta) * 2);

  const enquiry = buildBalconyEnquiryMessage(minimalist, 'suitability');
  assert.ok(enquiry.includes(minimalist.name));
});

test('replaceMainGalleryImage replaces the previous main photo cleanly without duplicates', async () => {
  const { replaceMainGalleryImage } = await import('./imageUpload');
  assert.deepEqual(
    replaceMainGalleryImage(['/old-main.jpg', '/g2.jpg', '/g3.jpg'], '/old-main.jpg', 'data:image/jpeg;base64,NEW'),
    ['data:image/jpeg;base64,NEW', '/g2.jpg', '/g3.jpg']
  );
  assert.deepEqual(
    replaceMainGalleryImage(['/g1.jpg', '/g2.jpg'], '/other.jpg', '/g2.jpg'),
    ['/g2.jpg', '/g1.jpg']
  );
});

test('WhatsApp widget config and helpers use official IDEN TERRA number and exclude photography references', async () => {
  const { WHATSAPP_WIDGET_CONFIG } = await import('../config/whatsapp');
  const { buildWidgetWhatsAppUrl, formatMessageTimestamp, normalizeWhatsAppNumber } = await import(
    './whatsapp'
  );

  assert.equal(normalizeWhatsAppNumber('+91 7592 903 260'), '917592903260');
  assert.equal(WHATSAPP_WIDGET_CONFIG.phoneNumber, '917592903260');
  assert.equal(WHATSAPP_WIDGET_CONFIG.businessName, 'IDEN TERRA');
  assert.equal(WHATSAPP_WIDGET_CONFIG.subtitle, 'Botanical Lifestyle & Garden Studio');

  const url = buildWidgetWhatsAppUrl(
    WHATSAPP_WIDGET_CONFIG.phoneNumber,
    WHATSAPP_WIDGET_CONFIG.prefilledMessage
  );
  assert.ok(url && url.startsWith('https://wa.me/917592903260?text='));
  assert.equal(buildWidgetWhatsAppUrl('', 'Hello'), null);

  assert.equal(formatMessageTimestamp(new Date('2026-12-20T09:05:00')), '9:05 AM');
  assert.equal(formatMessageTimestamp(new Date('2026-12-20T00:12:00')), '12:12 AM');
  assert.equal(formatMessageTimestamp(new Date('2026-12-20T12:30:00')), '12:30 PM');
  assert.equal(formatMessageTimestamp(new Date('2026-12-20T15:08:00')), '3:08 PM');

  const combinedCopy = [
    WHATSAPP_WIDGET_CONFIG.businessName,
    WHATSAPP_WIDGET_CONFIG.subtitle,
    WHATSAPP_WIDGET_CONFIG.welcomeMessage,
    WHATSAPP_WIDGET_CONFIG.prefilledMessage,
    WHATSAPP_WIDGET_CONFIG.ctaLabel,
    WHATSAPP_WIDGET_CONFIG.footerSubtitle,
  ]
    .join(' ')
    .toLowerCase();

  for (const banned of ['photography', 'photo album', 'picture frame', 'camera']) {
    assert.ok(!combinedCopy.includes(banned), `Unexpected prohibited term: ${banned}`);
  }
});

test('shouldShowProductPrice defaults to true and sorts hidden-price products last', async () => {
  const { shouldShowProductPrice } = await import('./catalog');
  assert.equal(shouldShowProductPrice({}), true);
  assert.equal(shouldShowProductPrice({ showPrice: undefined }), true);
  assert.equal(shouldShowProductPrice({ showPrice: true }), true);
  assert.equal(shouldShowProductPrice({ showPrice: false }), false);

  const sample = INITIAL_PRODUCTS.slice(0, 3).map((p, idx) =>
    idx === 1 ? { ...p, price: 100, showPrice: false } : { ...p, price: 500 + idx * 1000, showPrice: true }
  );

  const asc = filterAndSortProducts(sample, { sortBy: 'price-asc' });
  assert.equal(asc[asc.length - 1].showPrice, false);

  const desc = filterAndSortProducts(sample, { sortBy: 'price-desc' });
  assert.equal(desc[desc.length - 1].showPrice, false);
});

test('storeRepository.loadProducts normalizes legacy products missing showPrice to true while preserving false', async () => {
  const { storeRepository } = await import('../services/storeRepository');
  const originalWindow = (globalThis as Record<string, unknown>).window;
  const memory = new Map<string, string>();
  const mockProducts = [
    { ...INITIAL_PRODUCTS[0], showPrice: undefined },
    { ...INITIAL_PRODUCTS[1], showPrice: false },
  ];
  memory.set('iden_catalog_products_v1', JSON.stringify(mockProducts));

  (globalThis as Record<string, unknown>).window = {
    localStorage: {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, val: string) => {
        memory.set(key, val);
      },
    },
  };

  try {
    const loaded = storeRepository.loadProducts();
    assert.equal(loaded[0].showPrice, true);
    assert.equal(loaded[1].showPrice, false);
  } finally {
    (globalThis as Record<string, unknown>).window = originalWindow;
  }
});

test('resolveCartLines excludes products whose price is hidden', () => {
  const fiddle = INITIAL_PRODUCTS.find((p) => p.id === 'prod-fiddle-leaf-fig')!;
  const cart = addOrIncrementCartItem([], fiddle, undefined, 2);
  const hiddenProducts = INITIAL_PRODUCTS.map((p) =>
    p.id === fiddle.id ? { ...p, showPrice: false } : p
  );
  assert.equal(resolveCartLines(cart, hiddenProducts).length, 0);
  assert.equal(resolveCartLines(cart, INITIAL_PRODUCTS).length, 1);
});

test('isProductVisible excludes hidden products from public catalog, search, and cart while keeping includeHidden for admin', async () => {
  const { isProductVisible } = await import('./catalog');
  assert.equal(isProductVisible({}), true);
  assert.equal(isProductVisible({ hidden: false }), true);
  assert.equal(isProductVisible({ hidden: true }), false);

  const fiddle = INITIAL_PRODUCTS.find((p) => p.id === 'prod-fiddle-leaf-fig')!;
  const withHidden = INITIAL_PRODUCTS.map((p) =>
    p.id === fiddle.id ? { ...p, hidden: true } : p
  );

  const publicList = filterAndSortProducts(withHidden, {});
  assert.equal(publicList.length, INITIAL_PRODUCTS.length - 1);
  assert.ok(!publicList.some((p) => p.id === fiddle.id));

  const searchResult = filterAndSortProducts(withHidden, { query: fiddle.name });
  assert.equal(searchResult.length, 0);

  const adminList = filterAndSortProducts(withHidden, { includeHidden: true });
  assert.equal(adminList.length, INITIAL_PRODUCTS.length);
  assert.ok(adminList.some((p) => p.id === fiddle.id));

  const cart = addOrIncrementCartItem([], fiddle, undefined, 1);
  assert.equal(resolveCartLines(cart, withHidden).length, 0);
});

