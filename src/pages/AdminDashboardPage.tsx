import { useEffect, useState } from 'react';
import {
  BookOpen,
  CloudUpload,
  EyeOff,
  ImagePlus,
  LogOut,
  Package,
  Pencil,
  Plus,
  RefreshCw,
  ShoppingBag,
  Trash2,
  Trees,
  Upload,
  X,
} from 'lucide-react';
import { BalconyGardenAdminSection } from '../components/admin/BalconyGardenAdminSection';
import { BotanicalImage } from '../components/ui/BotanicalImage';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { IMAGES } from '../data/catalog';
import type {
  AvailabilityStatus,
  BalconyInquiry,
  MainCategory,
  PlantGuide,
  Product,
  SubCategory,
  WhatsAppOrder,
} from '../types/store';
import {
  formatINR,
  getProductGalleryImages,
  isProductVisible,
  shouldShowProductPrice,
  slugify,
  SUBCATEGORIES_BY_MAIN,
} from '../utils/catalog';
import { optimizeUploadedImage, replaceMainGalleryImage } from '../utils/imageUpload';

export type AdminTab = 'products' | 'balcony-gardens' | 'guides' | 'orders';

const IMAGE_CHOICES = [
  { label: 'Indoor Living (Fiddle & Pothos)', value: IMAGES.heroLiving },
  { label: 'Indoor Plants (Monstera & ZZ)', value: IMAGES.indoorPlants },
  { label: 'Balcony Escape', value: IMAGES.balconyEscape },
  { label: 'Pots & Planters Trio', value: IMAGES.potsPlanters },
  { label: 'Plant Care Essentials', value: IMAGES.plantCare },
];

export function AdminDashboardPage({ initialTab = 'products' }: { initialTab?: AdminTab }) {
  const { user, signOutUser } = useAuth();
  const {
    products,
    balconyGardens,
    guides,
    orders,
    inquiries,
    isCatalogLoading,
    catalogSeeded,
    catalogError,
    isSeedingCatalog,
    refreshCatalog,
    seedCatalogToCloud,
    saveProduct,
    deleteProduct,
    saveGuide,
    deleteGuide,
    updateOrderStatus,
    updateInquiryStatus,
    navigate,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [seedError, setSeedError] = useState('');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Product Editor State
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [pName, setPName] = useState('');
  const [pBotanical, setPBotanical] = useState('');
  const [pMainCategory, setPMainCategory] = useState<MainCategory>('plants');
  const [pSubCategory, setPSubCategory] = useState<SubCategory>('Indoor Plants');
  const [pPrice, setPPrice] = useState('1450');
  const [pAvailability, setPAvailability] = useState<AvailabilityStatus>('In Stock');
  const [pImage, setPImage] = useState<string>(IMAGES.indoorPlants);
  const [pGalleryImages, setPGalleryImages] = useState<string[]>([IMAGES.indoorPlants]);
  const [pGalleryPresetToAdd, setPGalleryPresetToAdd] = useState<string>(IMAGES.indoorPlants);
  const [isUploadingProductMain, setIsUploadingProductMain] = useState(false);
  const [isUploadingProductGallery, setIsUploadingProductGallery] = useState(false);
  const [isSavingProduct, setIsSavingProduct] = useState(false);
  const [pShortDesc, setPShortDesc] = useState('');
  const [pDesc, setPDesc] = useState('');
  const [pBestseller, setPBestseller] = useState(true);
  const [pShowPrice, setPShowPrice] = useState(true);
  const [pHidden, setPHidden] = useState(false);
  const [pDirty, setPDirty] = useState(false);
  const [pError, setPError] = useState('');
  const [pStatusMessage, setPStatusMessage] = useState('');

  // Guide Editor State
  const [editingGuideId, setEditingGuideId] = useState<string | null>(null);
  const [gTitle, setGTitle] = useState('');
  const [gBotanical, setGBotanical] = useState('');
  const [gDifficulty, setGDifficulty] = useState<PlantGuide['difficulty']>('Beginner Friendly');
  const [gReadTime, setGReadTime] = useState('4 min read');
  const [gSummary, setGSummary] = useState('');
  const [gSunlight, setGSunlight] = useState('');
  const [gWatering, setGWatering] = useState('');
  const [gSoil, setGSoil] = useState('');
  const [gBengaluruTip, setGBengaluruTip] = useState('');
  const [gImage, setGImage] = useState<string>(IMAGES.indoorPlants);
  const [isUploadingGuideImage, setIsUploadingGuideImage] = useState(false);
  const [isSavingGuide, setIsSavingGuide] = useState(false);
  const [gDirty, setGDirty] = useState(false);
  const [gError, setGError] = useState('');
  const [gStatusMessage, setGStatusMessage] = useState('');

  // Warn before closing/reloading tab if unsaved edits exist
  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!pDirty && !gDirty) return;
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [pDirty, gDirty]);

  const handleTabSwitch = (nextTab: AdminTab) => {
    if (nextTab === activeTab) return;
    setActiveTab(nextTab);
    const pathMap: Record<AdminTab, string> = {
      products: '/admin/products',
      'balcony-gardens': '/admin/balcony-gardens',
      guides: '/admin/guides',
      orders: '/admin/orders',
    };
    window.history.replaceState({}, '', pathMap[nextTab]);
  };

  const handleSeedCatalog = async () => {
    setSeedError('');
    const res = await seedCatalogToCloud();
    if (!res.ok) {
      setSeedError(res.error ?? 'Could not initialize the cloud database.');
    }
  };

  const handleLogout = async () => {
    if ((pDirty || gDirty) && !window.confirm('You have unsaved changes. Sign out anyway?')) {
      return;
    }
    await signOutUser();
    navigate('/admin/login');
  };

  const resetProductForm = () => {
    setEditingProductId(null);
    setPName('');
    setPBotanical('');
    setPMainCategory('plants');
    setPSubCategory('Indoor Plants');
    setPPrice('1450');
    setPAvailability('In Stock');
    setPImage(IMAGES.indoorPlants);
    setPGalleryImages([IMAGES.indoorPlants]);
    setPGalleryPresetToAdd(IMAGES.indoorPlants);
    setPShortDesc('');
    setPDesc('');
    setPBestseller(true);
    setPShowPrice(true);
    setPHidden(false);
    setPDirty(false);
    setPError('');
    setPStatusMessage('');
  };

  const loadProductForEdit = (product: Product) => {
    if (
      pDirty &&
      editingProductId !== product.id &&
      !window.confirm('Discard unsaved product edits and open another item?')
    ) {
      return;
    }
    const gallery = getProductGalleryImages(product);
    setEditingProductId(product.id);
    setPName(product.name);
    setPBotanical(product.botanicalName ?? '');
    setPMainCategory(product.mainCategory);
    setPSubCategory(product.subCategory);
    setPPrice(String(product.price));
    setPAvailability(product.availability);
    setPImage(product.image);
    setPGalleryImages(gallery.length > 0 ? gallery : [product.image]);
    setPShortDesc(product.shortDescription);
    setPDesc(product.description);
    setPBestseller(product.bestseller);
    setPShowPrice(shouldShowProductPrice(product));
    setPHidden(!isProductVisible(product));
    setPDirty(false);
    setPError('');
    setPStatusMessage(`Editing “${product.name}” — upload or edit fields below, then click Update Product.`);
  };

  const handleProductMainPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingProductMain(true);
    setPError('');
    try {
      const dataUrl = await optimizeUploadedImage(file);
      setPImage((previousMain) => {
        setPGalleryImages((prev) => replaceMainGalleryImage(prev, previousMain, dataUrl));
        return dataUrl;
      });
      setPDirty(true);
      setPStatusMessage(
        editingProductId
          ? 'New main product photo ready. Click “Update Product” to save this change.'
          : 'Main product photo uploaded. Fill in the product details and click “Publish to Catalogue”.'
      );
    } catch (err) {
      setPError(
        err instanceof Error
          ? err.message
          : 'Could not process that image file. Please try another JPG or PNG.'
      );
    } finally {
      setIsUploadingProductMain(false);
      e.target.value = '';
    }
  };

  const handleProductGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setIsUploadingProductGallery(true);
    setPError('');
    try {
      const uploaded = await Promise.all(files.map((f) => optimizeUploadedImage(f)));
      setPGalleryImages((prev) => {
        const next = [...prev];
        for (const src of uploaded) {
          if (!next.includes(src)) next.push(src);
        }
        return next;
      });
      setPDirty(true);
      setPStatusMessage(`Added ${uploaded.length} gallery photo(s). Click save to persist.`);
    } catch (err) {
      setPError(
        err instanceof Error ? err.message : 'One or more gallery photos could not be read.'
      );
    } finally {
      setIsUploadingProductGallery(false);
      e.target.value = '';
    }
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isUploadingProductMain || isUploadingProductGallery || isSavingProduct) {
      setPError('Please wait a moment for the current upload or save to finish.');
      return;
    }

    const numericPrice = Number(pPrice);
    if (!pName.trim() || !pShortDesc.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) {
      setPError('Please provide a product name, short description, and valid price in INR.');
      return;
    }

    const existing = editingProductId ? products.find((p) => p.id === editingProductId) : null;
    const mainPhotoChanged = !existing || pImage !== existing.image;
    const normalizedGallery = [
      pImage,
      ...pGalleryImages.filter((src) => src && src !== pImage),
    ];

    const nextProduct: Product = {
      id: existing ? existing.id : `prod-${Date.now()}`,
      slug: existing ? existing.slug : `${slugify(pName)}-${Date.now().toString().slice(-4)}`,
      name: pName.trim(),
      botanicalName: pBotanical.trim() || undefined,
      mainCategory: pMainCategory,
      subCategory: pSubCategory,
      shortDescription: pShortDesc.trim(),
      description: pDesc.trim() || pShortDesc.trim(),
      price: Math.round(numericPrice),
      showPrice: pShowPrice,
      hidden: pHidden,
      availability: pAvailability,
      image: pImage,
      imagePosition: mainPhotoChanged
        ? 'center center'
        : (existing?.imagePosition ?? 'center center'),
      imageClass: mainPhotoChanged ? undefined : existing?.imageClass,
      images: normalizedGallery,
      featured: true,
      bestseller: pBestseller,
      lifestyleTags: existing?.lifestyleTags ?? ['easy-care-greenery'],
      dimensions: existing?.dimensions ?? 'Standard studio size',
      variants: existing?.variants ?? [{ id: 'v-std', label: 'Standard Planter', priceDelta: 0 }],
      care: existing?.care,
      createdAt: existing?.createdAt ?? new Date().toISOString(),
    };

    setIsSavingProduct(true);
    setPError('');
    setPStatusMessage('');
    const result = await saveProduct(nextProduct);
    setIsSavingProduct(false);

    if (!result.ok) {
      setPError(result.error ?? 'Failed to save product to the cloud database.');
      return;
    }

    resetProductForm();
    setPStatusMessage(
      existing
        ? `Saved updates for “${nextProduct.name}” to the cloud database.`
        : `Published “${nextProduct.name}” to the cloud database.`
    );
  };

  const resetGuideForm = () => {
    setEditingGuideId(null);
    setGTitle('');
    setGBotanical('');
    setGDifficulty('Beginner Friendly');
    setGReadTime('4 min read');
    setGSummary('');
    setGSunlight('');
    setGWatering('');
    setGSoil('');
    setGBengaluruTip('');
    setGImage(IMAGES.indoorPlants);
    setGDirty(false);
    setGError('');
    setGStatusMessage('');
  };

  const loadGuideForEdit = (guide: PlantGuide) => {
    if (
      gDirty &&
      editingGuideId !== guide.id &&
      !window.confirm('Discard unsaved guide edits and open another guide?')
    ) {
      return;
    }
    setEditingGuideId(guide.id);
    setGTitle(guide.title);
    setGBotanical(guide.botanicalName);
    setGDifficulty(guide.difficulty);
    setGReadTime(guide.readTime);
    setGSummary(guide.summary);
    setGSunlight(guide.sunlight);
    setGWatering(guide.watering);
    setGSoil(guide.soil);
    setGBengaluruTip(guide.bengaluruTip);
    setGImage(guide.image);
    setGDirty(false);
    setGError('');
    setGStatusMessage(`Editing “${guide.title}”.`);
  };

  const handleGuideImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingGuideImage(true);
    setGError('');
    try {
      const dataUrl = await optimizeUploadedImage(file);
      setGImage(dataUrl);
      setGDirty(true);
      setGStatusMessage('Cover photo ready. Click save to publish it permanently.');
    } catch (err) {
      setGError(
        err instanceof Error ? err.message : 'Could not process that image file.'
      );
    } finally {
      setIsUploadingGuideImage(false);
      e.target.value = '';
    }
  };

  const handleGuideSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isUploadingGuideImage || isSavingGuide) return;
    if (!gTitle.trim() || !gSummary.trim() || !gSunlight.trim() || !gWatering.trim()) {
      setGError('Please fill in the title, summary, sunlight, and watering guidance.');
      return;
    }

    const existing = editingGuideId ? guides.find((g) => g.id === editingGuideId) : null;
    const nextGuide: PlantGuide = {
      id: existing ? existing.id : `guide-${Date.now()}`,
      slug: existing ? existing.slug : `${slugify(gTitle)}-${Date.now().toString().slice(-3)}`,
      title: gTitle.trim(),
      commonName: existing?.commonName,
      botanicalName: gBotanical.trim() || 'Botanical Care Guide',
      summary: gSummary.trim(),
      sunlight: gSunlight.trim(),
      watering: gWatering.trim(),
      soil: gSoil.trim() || 'Well-draining aerated potting mix with cocopeat and perlite.',
      humidityAndClimate:
        existing?.humidityAndClimate ??
        'Comfortable in typical indoor humidity; wipe foliage occasionally.',
      bengaluruTip:
        gBengaluruTip.trim() ||
        'Adjust watering slightly slower during cool winter mornings and monsoon weeks.',
      difficulty: gDifficulty,
      readTime: gReadTime.trim() || '4 min read',
      image: gImage,
      imagePosition: gImage !== existing?.image ? 'center center' : existing?.imagePosition,
      relatedProductSlugs: existing?.relatedProductSlugs ?? [],
      updatedAt: new Date().toISOString(),
    };

    setIsSavingGuide(true);
    setGError('');
    setGStatusMessage('');
    const result = await saveGuide(nextGuide);
    setIsSavingGuide(false);
    if (!result.ok) {
      setGError(result.error ?? 'Failed to save guide to the cloud database.');
      return;
    }
    resetGuideForm();
    setGStatusMessage(
      existing
        ? `Saved updates for “${nextGuide.title}” to the cloud database.`
        : `Published “${nextGuide.title}” to the cloud database.`
    );
  };

  const handleDeleteProduct = async (product: Product) => {
    if (!window.confirm(`Delete “${product.name}” permanently from the database?`)) return;
    const res = await deleteProduct(product.id);
    if (!res.ok) {
      setPError(res.error ?? 'Could not delete product.');
    }
  };

  const handleDeleteGuide = async (guide: PlantGuide) => {
    if (!window.confirm(`Delete “${guide.title}” permanently from the database?`)) return;
    const res = await deleteGuide(guide.id);
    if (!res.ok) {
      setGError(res.error ?? 'Could not delete guide.');
    }
  };

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 pb-14 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-1.5">
            IDEN Management Console
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal">
            Botanical CMS & Orders
          </h1>
          <p className="text-sm text-charcoal/70 mt-1.5">
            Manage live products, Plant Journal guides, WhatsApp orders, and balcony inquiries.
            {user?.email && (
              <span className="ml-2 text-xs text-forest font-medium">
                Signed in as {user.email}
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
          <button
            type="button"
            disabled={isCatalogLoading}
            onClick={() => void refreshCatalog()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-charcoal/20 text-xs font-semibold text-charcoal hover:border-forest hover:text-forest transition-colors cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isCatalogLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Reload Data</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="px-4 py-2.5 rounded-full border border-charcoal/20 text-xs font-semibold text-charcoal hover:border-forest hover:text-forest transition-colors cursor-pointer"
          >
            View Live Storefront →
          </button>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-charcoal text-soft-white text-xs font-semibold hover:bg-terracotta transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* Cloud Database Status / One-Time Migration Banner */}
      {(catalogError || seedError) && (
        <div
          role="alert"
          className="rounded-2xl bg-terracotta/10 border border-terracotta/25 px-5 py-4 text-xs font-medium text-terracotta"
        >
          {seedError || catalogError}
        </div>
      )}

      {!isCatalogLoading && !catalogSeeded && (
        <div className="rounded-3xl bg-forest/8 border border-forest/20 px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-forest flex items-center gap-2">
              <CloudUpload className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>One-Time Setup: Sync Your Catalog to the Cloud Database</span>
            </p>
            <p className="text-xs text-charcoal/75 max-w-2xl leading-relaxed">
              Your existing {products.length} products, {balconyGardens.length} balcony gardens, and{' '}
              {guides.length} guides (including any edits currently saved in this browser) are ready
              to be saved permanently so updates persist across all devices and visitors.
            </p>
          </div>
          <button
            type="button"
            disabled={isSeedingCatalog}
            onClick={() => void handleSeedCatalog()}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-forest text-soft-white text-xs font-semibold hover:bg-forest/90 transition-colors cursor-pointer disabled:opacity-60"
          >
            <CloudUpload className="w-4 h-4" aria-hidden="true" />
            <span>
              {isSeedingCatalog
                ? 'Syncing Catalog to Database…'
                : 'Sync Initial Catalog to Cloud Database'}
            </span>
          </button>
        </div>
      )}

      {/* Overview Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Catalogue Items', value: products.length },
          { label: 'Balcony Gardens', value: balconyGardens.length },
          { label: 'Plant Journal Guides', value: guides.length },
          { label: 'WhatsApp Orders', value: orders.length },
          { label: 'Balcony Inquiries', value: inquiries.length },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-soft-white rounded-2xl border border-charcoal/8 p-5"
          >
            <p className="text-xs text-charcoal/60">{stat.label}</p>
            <p className="font-serif text-3xl font-semibold text-charcoal mt-1 tabular-nums">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Tab Bar */}
      <div
        className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-soft-white border border-charcoal/10"
        role="tablist"
        aria-label="Admin dashboard sections"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'products'}
          onClick={() => handleTabSwitch('products')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'products'
              ? 'bg-forest text-soft-white'
              : 'text-charcoal/75 hover:bg-ivory'
          }`}
        >
          <Package className="w-4 h-4" aria-hidden="true" />
          <span>Products CMS ({products.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'balcony-gardens'}
          onClick={() => handleTabSwitch('balcony-gardens')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'balcony-gardens'
              ? 'bg-forest text-soft-white'
              : 'text-charcoal/75 hover:bg-ivory'
          }`}
        >
          <Trees className="w-4 h-4" aria-hidden="true" />
          <span>Balcony Garden Management ({balconyGardens.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'guides'}
          onClick={() => handleTabSwitch('guides')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'guides'
              ? 'bg-forest text-soft-white'
              : 'text-charcoal/75 hover:bg-ivory'
          }`}
        >
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>Plant Journal CMS ({guides.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'orders'}
          onClick={() => handleTabSwitch('orders')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'orders'
              ? 'bg-forest text-soft-white'
              : 'text-charcoal/75 hover:bg-ivory'
          }`}
        >
          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          <span>Orders & Inquiries ({orders.length + inquiries.length})</span>
        </button>
      </div>

      {/* TAB: BALCONY GARDEN MANAGEMENT */}
      {activeTab === 'balcony-gardens' && <BalconyGardenAdminSection />}

      {/* TAB 1: PRODUCTS CMS */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Add/Edit Product Form */}
          <form
            onSubmit={(e) => void handleProductSubmit(e)}
            onChange={() => setPDirty(true)}
            className="lg:col-span-5 bg-soft-white rounded-3xl border border-charcoal/8 p-6 space-y-4"
            noValidate
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                {editingProductId ? 'Edit Product' : 'Add New Product'}
              </h2>
              {editingProductId && (
                <button
                  type="button"
                  onClick={resetProductForm}
                  className="text-xs font-semibold text-terracotta hover:underline cursor-pointer"
                >
                  Cancel edit
                </button>
              )}
            </div>

            {pError && (
              <p role="alert" className="text-xs font-medium text-terracotta bg-terracotta/10 px-3.5 py-2.5 rounded-xl">
                {pError}
              </p>
            )}

            {pStatusMessage && !pError && (
              <p role="status" className="text-xs font-medium text-forest bg-forest/8 px-3.5 py-2.5 rounded-xl">
                {pStatusMessage}
              </p>
            )}

            <div>
              <label htmlFor="cms-p-name" className="block text-xs font-semibold text-charcoal mb-1">
                Product Name *
              </label>
              <input
                id="cms-p-name"
                type="text"
                required
                value={pName}
                onChange={(e) => {
                  setPName(e.target.value);
                  setPDirty(true);
                }}
                placeholder="e.g. Rubber Plant in Sand Ceramic"
                className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="cms-p-main" className="block text-xs font-semibold text-charcoal mb-1">
                  Main Category
                </label>
                <select
                  id="cms-p-main"
                  value={pMainCategory}
                  onChange={(e) => {
                    const nextMain = e.target.value as MainCategory;
                    setPMainCategory(nextMain);
                    setPSubCategory(SUBCATEGORIES_BY_MAIN[nextMain][0]);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs font-medium text-charcoal"
                >
                  <option value="plants">Plants</option>
                  <option value="balcony-collections">Balcony Collections</option>
                  <option value="pots-and-planters">Pots & Planters</option>
                  <option value="plant-care">Plant Care</option>
                </select>
              </div>
              <div>
                <label htmlFor="cms-p-sub" className="block text-xs font-semibold text-charcoal mb-1">
                  Subcategory
                </label>
                <select
                  id="cms-p-sub"
                  value={pSubCategory}
                  onChange={(e) => setPSubCategory(e.target.value as SubCategory)}
                  className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs font-medium text-charcoal"
                >
                  {SUBCATEGORIES_BY_MAIN[pMainCategory].map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="cms-p-price" className="block text-xs font-semibold text-charcoal mb-1">
                  Price (INR ₹) *
                </label>
                <input
                  id="cms-p-price"
                  type="number"
                  min={1}
                  required
                  value={pPrice}
                  onChange={(e) => setPPrice(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="cms-p-avail" className="block text-xs font-semibold text-charcoal mb-1">
                  Availability
                </label>
                <select
                  id="cms-p-avail"
                  value={pAvailability}
                  onChange={(e) => setPAvailability(e.target.value as AvailabilityStatus)}
                  className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs font-medium text-charcoal"
                >
                  <option value="In Stock">In Stock</option>
                  <option value="Made to Order">Made to Order</option>
                  <option value="Limited Stock">Limited Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="cms-p-botanical" className="block text-xs font-semibold text-charcoal mb-1">
                Botanical Name
              </label>
              <input
                id="cms-p-botanical"
                type="text"
                value={pBotanical}
                onChange={(e) => setPBotanical(e.target.value)}
                placeholder="e.g. Ficus elastica"
                className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal"
              />
            </div>

            {/* Product Photography: Main + Gallery Upload */}
            <div className="pt-4 border-t border-charcoal/8 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                  Product Photography
                </p>
                {pImage.startsWith('data:') && (
                  <span className="text-[11px] font-semibold text-terracotta">
                    Custom uploaded photo active
                  </span>
                )}
              </div>

              {!editingProductId && (
                <p className="text-[11px] text-charcoal/65 bg-ivory/80 border border-charcoal/8 rounded-xl px-3 py-2">
                  To change the photo of an existing product, click its <strong>Edit (pencil)</strong> icon in the Active Catalogue list on the right first.
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <div className="sm:col-span-4 aspect-[4/3] rounded-xl overflow-hidden bg-warm-beige/30 border border-charcoal/10">
                  <BotanicalImage
                    src={pImage}
                    alt="Main product preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-8 space-y-2">
                  <label
                    htmlFor="cms-p-image"
                    className="block text-xs font-semibold text-charcoal"
                  >
                    Main Product Photo
                  </label>
                  <select
                    id="cms-p-image"
                    value={IMAGE_CHOICES.some((img) => img.value === pImage) ? pImage : ''}
                    onChange={(e) => {
                      if (!e.target.value) return;
                      const chosen = e.target.value;
                      setPImage((previousMain) => {
                        setPGalleryImages((prev) =>
                          replaceMainGalleryImage(prev, previousMain, chosen)
                        );
                        return chosen;
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs font-medium text-charcoal"
                  >
                    <option value="">
                      {pImage.startsWith('data:')
                        ? 'Custom uploaded photo (selected)'
                        : 'Choose studio product photo…'}
                    </option>
                    {IMAGE_CHOICES.map((img) => (
                      <option key={img.value} value={img.value}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-charcoal/15 bg-ivory hover:border-forest text-xs font-semibold text-charcoal cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                    <span>{isUploadingProductMain ? 'Processing photo…' : 'Upload Main Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={isUploadingProductMain}
                      onChange={handleProductMainPhotoUpload}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-charcoal">
                    Gallery Photos ({pGalleryImages.length})
                  </span>
                  <div className="flex items-center gap-2">
                    <select
                      aria-label="Add studio photo to product gallery"
                      value={pGalleryPresetToAdd}
                      onChange={(e) => setPGalleryPresetToAdd(e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg bg-ivory border border-charcoal/15 text-[11px] text-charcoal max-w-[155px]"
                    >
                      {IMAGE_CHOICES.map((img) => (
                        <option key={img.value} value={img.value}>
                          {img.label}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        if (!pGalleryImages.includes(pGalleryPresetToAdd)) {
                          setPGalleryImages((prev) => [...prev, pGalleryPresetToAdd]);
                        }
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-forest/10 text-forest text-[11px] font-semibold hover:bg-forest hover:text-soft-white transition-colors cursor-pointer"
                    >
                      + Add
                    </button>
                    <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-charcoal/15 bg-ivory hover:border-forest text-[11px] font-semibold text-charcoal cursor-pointer">
                      <ImagePlus className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                      <span>{isUploadingProductGallery ? 'Uploading…' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        disabled={isUploadingProductGallery}
                        onChange={handleProductGalleryUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {pGalleryImages.map((src, idx) => (
                    <div
                      key={`${src.slice(0, 48)}-${idx}`}
                      className="relative w-16 h-16 rounded-xl overflow-hidden border border-charcoal/15 bg-ivory"
                    >
                      <BotanicalImage src={src} alt={`Product gallery ${idx + 1}`} className="w-full h-full object-cover" />
                      {pGalleryImages.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setPGalleryImages((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label={`Remove product gallery image ${idx + 1}`}
                          className="absolute top-1 right-1 w-5 h-5 rounded-full bg-charcoal/75 text-soft-white flex items-center justify-center hover:bg-terracotta cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="cms-p-short" className="block text-xs font-semibold text-charcoal mb-1">
                Short Description *
              </label>
              <input
                id="cms-p-short"
                type="text"
                required
                value={pShortDesc}
                onChange={(e) => setPShortDesc(e.target.value)}
                placeholder="One-line card summary"
                className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal"
              />
            </div>

            <div>
              <label htmlFor="cms-p-desc" className="block text-xs font-semibold text-charcoal mb-1">
                Detailed Description
              </label>
              <textarea
                id="cms-p-desc"
                rows={3}
                value={pDesc}
                onChange={(e) => setPDesc(e.target.value)}
                placeholder="Full botanical and styling details..."
                className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-medium text-charcoal cursor-pointer">
              <input
                type="checkbox"
                checked={pBestseller}
                onChange={(e) => setPBestseller(e.target.checked)}
                className="rounded border-charcoal/30 accent-forest"
              />
              <span>Feature in Homepage “Green Favourites”</span>
            </label>

            <div className="flex items-center justify-between gap-4 rounded-2xl bg-ivory border border-charcoal/10 px-4 py-3">
              <div className="min-w-0">
                <label
                  htmlFor="cms-p-show-price"
                  className="block text-xs font-semibold text-charcoal cursor-pointer"
                >
                  Show Price on Website
                </label>
                <p
                  className={`text-[11px] mt-0.5 font-medium ${
                    pShowPrice ? 'text-forest' : 'text-terracotta'
                  }`}
                >
                  {pShowPrice
                    ? 'Visible publicly on cards and product pages'
                    : 'Hidden completely on the public website'}
                </p>
              </div>
              <button
                id="cms-p-show-price"
                type="button"
                role="switch"
                aria-checked={pShowPrice}
                aria-label="Show Price on Website"
                onClick={() => {
                  setPShowPrice((prev) => !prev);
                  setPDirty(true);
                }}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-transparent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-ivory cursor-pointer ${
                  pShowPrice ? 'bg-forest' : 'bg-charcoal/25'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-4.5 w-4.5 transform rounded-full bg-soft-white shadow-sm transition-transform ${
                    pShowPrice ? 'translate-x-5.5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-2xl bg-ivory border border-charcoal/10 px-4 py-3">
              <div className="min-w-0">
                <label
                  htmlFor="cms-p-hidden"
                  className="block text-xs font-semibold text-charcoal cursor-pointer"
                >
                  Hide Product from Website
                </label>
                <p
                  className={`text-[11px] mt-0.5 font-medium ${
                    pHidden ? 'text-terracotta' : 'text-forest'
                  }`}
                >
                  {pHidden
                    ? 'Hidden completely on the public website (admin-only)'
                    : 'Visible across shop, search, and product pages'}
                </p>
              </div>
              <button
                id="cms-p-hidden"
                type="button"
                role="switch"
                aria-checked={pHidden}
                aria-label="Hide Product from Website"
                onClick={() => {
                  setPHidden((prev) => !prev);
                  setPDirty(true);
                }}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-transparent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-ivory cursor-pointer ${
                  pHidden ? 'bg-terracotta' : 'bg-charcoal/25'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-4.5 w-4.5 transform rounded-full bg-soft-white shadow-sm transition-transform ${
                    pHidden ? 'translate-x-5.5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <button
              type="submit"
              disabled={isUploadingProductMain || isUploadingProductGallery || isSavingProduct}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-forest text-soft-white text-sm font-semibold hover:bg-forest/90 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>
                {isSavingProduct
                  ? 'Saving to Database…'
                  : editingProductId
                    ? 'Update Product'
                    : 'Publish to Catalogue'}
              </span>
            </button>
          </form>

          {/* Product Inventory Table */}
          <div className="lg:col-span-7 bg-soft-white rounded-3xl border border-charcoal/8 overflow-hidden">
            <div className="px-6 py-4 border-b border-charcoal/8 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Active Catalogue ({products.length})
              </h2>
            </div>
            <div className="divide-y divide-charcoal/8 max-h-[680px] overflow-y-auto">
              {products.map((product) => {
                const priceVisible = shouldShowProductPrice(product);
                const visibleOnSite = isProductVisible(product);
                return (
                  <div
                    key={product.id}
                    className={`px-5 sm:px-6 py-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4 hover:bg-ivory/50 transition-colors ${
                      visibleOnSite ? '' : 'opacity-80 bg-ivory/40'
                    }`}
                  >
                    <div className="w-11 h-11 rounded-xl overflow-hidden bg-warm-beige/30 border border-charcoal/10 shrink-0">
                      <BotanicalImage
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-charcoal truncate">{product.name}</p>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-charcoal/60 mt-0.5">
                        <span>{product.subCategory}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-forest">{product.availability}</span>
                        {!visibleOnSite && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-charcoal">
                              <EyeOff className="w-3 h-3" aria-hidden="true" />
                              <span>Hidden from website</span>
                            </span>
                          </>
                        )}
                        {!priceVisible && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-terracotta">
                              <EyeOff className="w-3 h-3" aria-hidden="true" />
                              <span>Price hidden</span>
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4 shrink-0 ml-auto">
                      <div className="text-right">
                        <span
                          className={`block text-sm font-semibold tabular-nums ${
                            priceVisible ? 'text-charcoal' : 'text-charcoal/55 line-through decoration-charcoal/35'
                          }`}
                        >
                          {formatINR(product.price)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => loadProductForEdit(product)}
                          aria-label={`Edit ${product.name}`}
                          className="w-9 h-9 rounded-full bg-ivory hover:bg-warm-beige/60 flex items-center justify-center text-charcoal cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteProduct(product)}
                          aria-label={`Delete ${product.name}`}
                          className="w-9 h-9 rounded-full bg-ivory hover:bg-terracotta/15 hover:text-terracotta flex items-center justify-center text-charcoal/70 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PLANT JOURNAL CMS */}
      {activeTab === 'guides' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={(e) => void handleGuideSubmit(e)}
            onChange={() => setGDirty(true)}
            className="lg:col-span-5 bg-soft-white rounded-3xl border border-charcoal/8 p-6 space-y-4"
            noValidate
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                {editingGuideId ? 'Edit Care Guide' : 'New Plant Care Guide'}
              </h2>
              {editingGuideId && (
                <button
                  type="button"
                  onClick={resetGuideForm}
                  className="text-xs font-semibold text-terracotta hover:underline cursor-pointer"
                >
                  Cancel edit
                </button>
              )}
            </div>

            {gError && (
              <p role="alert" className="text-xs font-medium text-terracotta bg-terracotta/10 px-3.5 py-2.5 rounded-xl">
                {gError}
              </p>
            )}

            {gStatusMessage && !gError && (
              <p role="status" className="text-xs font-medium text-forest bg-forest/8 px-3.5 py-2.5 rounded-xl">
                {gStatusMessage}
              </p>
            )}

            <div>
              <label htmlFor="cms-g-title" className="block text-xs font-semibold text-charcoal mb-1">
                Guide Title *
              </label>
              <input
                id="cms-g-title"
                type="text"
                required
                value={gTitle}
                onChange={(e) => setGTitle(e.target.value)}
                placeholder="e.g. Caring for Snake Plants in Shaded Corners"
                className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="cms-g-botanical" className="block text-xs font-semibold text-charcoal mb-1">
                  Plant / Botanical Name
                </label>
                <input
                  id="cms-g-botanical"
                  type="text"
                  value={gBotanical}
                  onChange={(e) => setGBotanical(e.target.value)}
                  placeholder="e.g. Dracaena trifasciata"
                  className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal"
                />
              </div>
              <div>
                <label htmlFor="cms-g-diff" className="block text-xs font-semibold text-charcoal mb-1">
                  Difficulty
                </label>
                <select
                  id="cms-g-diff"
                  value={gDifficulty}
                  onChange={(e) => setGDifficulty(e.target.value as PlantGuide['difficulty'])}
                  className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs font-medium text-charcoal"
                >
                  <option value="Beginner Friendly">Beginner Friendly</option>
                  <option value="Easy">Easy</option>
                  <option value="Moderate">Moderate</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="cms-g-summary" className="block text-xs font-semibold text-charcoal mb-1">
                Summary *
              </label>
              <input
                id="cms-g-summary"
                type="text"
                required
                value={gSummary}
                onChange={(e) => setGSummary(e.target.value)}
                placeholder="Concise introduction to this plant guide"
                className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal"
              />
            </div>

            <div>
              <label htmlFor="cms-g-sun" className="block text-xs font-semibold text-charcoal mb-1">
                Sunlight Guidance *
              </label>
              <textarea
                id="cms-g-sun"
                rows={2}
                required
                value={gSunlight}
                onChange={(e) => setGSunlight(e.target.value)}
                placeholder="Window orientation and light preferences"
                className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal"
              />
            </div>

            <div>
              <label htmlFor="cms-g-water" className="block text-xs font-semibold text-charcoal mb-1">
                Watering Guidance *
              </label>
              <textarea
                id="cms-g-water"
                rows={2}
                required
                value={gWatering}
                onChange={(e) => setGWatering(e.target.value)}
                placeholder="Watering cadence and soil dryness cue"
                className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal"
              />
            </div>

            <div>
              <label htmlFor="cms-g-soil" className="block text-xs font-semibold text-charcoal mb-1">
                Soil & Drainage
              </label>
              <input
                id="cms-g-soil"
                type="text"
                value={gSoil}
                onChange={(e) => setGSoil(e.target.value)}
                placeholder="Recommended potting mix and clay balls"
                className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal"
              />
            </div>

            <div>
              <label htmlFor="cms-g-tip" className="block text-xs font-semibold text-charcoal mb-1">
                Seasonal Climate Tip
              </label>
              <input
                id="cms-g-tip"
                type="text"
                value={gBengaluruTip}
                onChange={(e) => setGBengaluruTip(e.target.value)}
                placeholder="Seasonal care note for warm and rainy months"
                className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal"
              />
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cms-g-read" className="block text-xs font-semibold text-charcoal mb-1">
                    Read Time
                  </label>
                  <input
                    id="cms-g-read"
                    type="text"
                    value={gReadTime}
                    onChange={(e) => {
                      setGReadTime(e.target.value);
                      setGDirty(true);
                    }}
                    className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
                  />
                </div>
                <div>
                  <label htmlFor="cms-g-img" className="block text-xs font-semibold text-charcoal mb-1">
                    Cover Photograph
                  </label>
                  <select
                    id="cms-g-img"
                    value={IMAGE_CHOICES.some((img) => img.value === gImage) ? gImage : ''}
                    onChange={(e) => {
                      if (!e.target.value) return;
                      setGImage(e.target.value);
                      setGDirty(true);
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs font-medium text-charcoal"
                  >
                    <option value="">Custom uploaded photo</option>
                    {IMAGE_CHOICES.map((img) => (
                      <option key={img.value} value={img.value}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-16 h-12 rounded-xl overflow-hidden bg-warm-beige/30 border border-charcoal/10 shrink-0">
                  <BotanicalImage src={gImage} alt="Guide cover preview" className="w-full h-full object-cover" />
                </div>
                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-charcoal/15 bg-ivory hover:border-forest text-xs font-semibold text-charcoal cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                  <span>{isUploadingGuideImage ? 'Processing…' : 'Upload Cover Photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={isUploadingGuideImage}
                    onChange={handleGuideImageUpload}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isUploadingGuideImage || isSavingGuide}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-forest text-soft-white text-sm font-semibold hover:bg-forest/90 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>
                {isSavingGuide
                  ? 'Saving to Database…'
                  : editingGuideId
                    ? 'Update Guide'
                    : 'Publish to Plant Journal'}
              </span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-soft-white rounded-3xl border border-charcoal/8 overflow-hidden">
            <div className="px-6 py-4 border-b border-charcoal/8">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Published Plant Journal ({guides.length})
              </h2>
            </div>
            <div className="divide-y divide-charcoal/8">
              {guides.map((guide) => (
                <div
                  key={guide.id}
                  className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-ivory/50 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-charcoal truncate">{guide.title}</p>
                    <p className="text-xs text-charcoal/60 mt-0.5">
                      {guide.botanicalName} · {guide.difficulty} · {guide.readTime}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => loadGuideForEdit(guide)}
                      aria-label={`Edit ${guide.title}`}
                      className="w-9 h-9 rounded-full bg-ivory hover:bg-warm-beige/60 flex items-center justify-center text-charcoal cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteGuide(guide)}
                      aria-label={`Delete ${guide.title}`}
                      className="w-9 h-9 rounded-full bg-ivory hover:bg-terracotta/15 hover:text-terracotta flex items-center justify-center text-charcoal/70 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ORDERS & BALCONY INQUIRIES */}
      {activeTab === 'orders' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* WhatsApp Orders */}
          <div className="bg-soft-white rounded-3xl border border-charcoal/8 overflow-hidden">
            <div className="px-6 py-4 border-b border-charcoal/8">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                WhatsApp Orders ({orders.length})
              </h2>
            </div>
            {orders.length === 0 ? (
              <p className="p-8 text-sm text-charcoal/65 text-center">
                No WhatsApp orders recorded yet. Complete a bag checkout on the storefront to see it
                here.
              </p>
            ) : (
              <div className="divide-y divide-charcoal/8">
                {orders.map((order) => (
                  <div key={order.id} className="p-6 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-terracotta">{order.orderNumber}</p>
                        <p className="text-sm font-semibold text-charcoal">{order.customerName}</p>
                        <p className="text-xs text-charcoal/65">
                          {order.phone} · {order.locality}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-charcoal tabular-nums">
                          {formatINR(order.subtotal)}
                        </p>
                        <select
                          aria-label={`Status for order ${order.orderNumber}`}
                          value={order.status}
                          onChange={(e) =>
                            void updateOrderStatus(order.id, e.target.value as WhatsAppOrder['status'])
                          }
                          className="mt-1 px-2.5 py-1 rounded-lg bg-ivory border border-charcoal/15 text-xs font-medium text-charcoal"
                        >
                          <option value="New">New</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Scheduled">Scheduled</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </div>
                    </div>
                    <ul className="text-xs text-charcoal/75 space-y-1 bg-ivory/70 rounded-xl p-3">
                      {order.items.map((item, idx) => (
                        <li key={idx}>
                          {item.name} ({item.variantLabel}) × {item.quantity}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Balcony Consultation Inquiries */}
          <div className="bg-soft-white rounded-3xl border border-charcoal/8 overflow-hidden">
            <div className="px-6 py-4 border-b border-charcoal/8">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Balcony Inquiries ({inquiries.length})
              </h2>
            </div>
            {inquiries.length === 0 ? (
              <p className="p-8 text-sm text-charcoal/65 text-center">
                No balcony consultation requests yet. Submissions from Balcony Gardens or Contact
                appear here.
              </p>
            ) : (
              <div className="divide-y divide-charcoal/8">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="p-6 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-charcoal">{inq.customerName}</p>
                        <p className="text-xs text-charcoal/65">
                          {inq.phone} · {inq.locality}
                        </p>
                      </div>
                      <select
                        aria-label={`Status for inquiry from ${inq.customerName}`}
                        value={inq.status}
                        onChange={(e) =>
                          void updateInquiryStatus(inq.id, e.target.value as BalconyInquiry['status'])
                        }
                        className="px-2.5 py-1 rounded-lg bg-ivory border border-charcoal/15 text-xs font-medium text-charcoal"
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Site Visit Scheduled">Site Visit Scheduled</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                    <p className="text-xs text-forest font-medium">
                      {inq.preferredCollection} · {inq.balconySize} · {inq.sunlightExposure}
                    </p>
                    {inq.notes && (
                      <p className="text-xs text-charcoal/75 bg-ivory/70 rounded-xl p-3">
                        {inq.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
