import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LIFESTYLE_COLLECTIONS } from '../data/catalog';
import type { LifestyleSlug, MainCategory, SubCategory } from '../types/store';
import {
  filterAndSortProducts,
  getMainCategoryLabel,
  SUBCATEGORIES_BY_MAIN,
} from '../utils/catalog';
import { ProductCard } from '../components/ui/ProductCard';

const MAIN_CATEGORIES: Array<{ id: MainCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All Collections' },
  { id: 'plants', label: 'Plants' },
  { id: 'balcony-collections', label: 'Balcony Collections' },
  { id: 'pots-and-planters', label: 'Pots and Planters' },
  { id: 'plant-care', label: 'Plant Care & Gardening' },
];

export function ShopPage() {
  const { products, searchParams, navigate, wishlist } = useStore();

  const initialMain = (searchParams.get('category') as MainCategory | null) ?? 'all';
  const initialSub = (searchParams.get('sub') as SubCategory | null) ?? 'all';
  const initialLifestyle = (searchParams.get('lifestyle') as LifestyleSlug | null) ?? 'all';
  const initialSaved = searchParams.get('saved') === '1';

  const [mainCategory, setMainCategory] = useState<MainCategory | 'all'>(initialMain);
  const [subCategory, setSubCategory] = useState<SubCategory | 'all'>(initialSub);
  const [lifestyle, setLifestyle] = useState<LifestyleSlug | 'all'>(initialLifestyle);
  const [savedOnly, setSavedOnly] = useState<boolean>(initialSaved);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name-asc'>(
    'featured'
  );

  // Keep synced when URL query params change from nav dropdown or homepage links
  const urlKey = searchParams.toString();
  const [lastUrlKey, setLastUrlKey] = useState(urlKey);
  if (urlKey !== lastUrlKey) {
    setLastUrlKey(urlKey);
    setMainCategory((searchParams.get('category') as MainCategory | null) ?? 'all');
    setSubCategory((searchParams.get('sub') as SubCategory | null) ?? 'all');
    setLifestyle((searchParams.get('lifestyle') as LifestyleSlug | null) ?? 'all');
    setSavedOnly(searchParams.get('saved') === '1');
  }

  const availableSubcategories =
    mainCategory === 'all' ? [] : SUBCATEGORIES_BY_MAIN[mainCategory];

  const filteredProducts = useMemo(() => {
    const base = savedOnly
      ? products.filter((p) => wishlist.includes(p.id))
      : products;
    return filterAndSortProducts(base, {
      mainCategory,
      subCategory,
      lifestyle,
      query,
      sortBy,
    });
  }, [products, wishlist, savedOnly, mainCategory, subCategory, lifestyle, query, sortBy]);

  const clearAllFilters = () => {
    setMainCategory('all');
    setSubCategory('all');
    setLifestyle('all');
    setSavedOnly(false);
    setQuery('');
    setSortBy('featured');
    navigate('/shop');
  };

  const activeHeading = savedOnly
    ? 'Saved Wishlist'
    : lifestyle !== 'all'
      ? LIFESTYLE_COLLECTIONS.find((l) => l.slug === lifestyle)?.title ?? 'Shop Catalogue'
      : subCategory !== 'all'
        ? subCategory
        : mainCategory !== 'all'
          ? getMainCategoryLabel(mainCategory)
          : 'Botanical Catalogue';

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 pb-8">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
          IDEN Botanical Store
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal capitalize">
          {activeHeading}
        </h1>
        <p className="text-sm sm:text-base text-charcoal/70 mt-2 max-w-2xl">
          Browse acclimatised indoor and balcony plants, complete balcony collections, breathable
          pots and planters, and airy organic plant-care essentials.
        </p>
      </div>

      {/* Category Bar */}
      <div className="bg-soft-white rounded-2xl border border-charcoal/8 p-4 sm:p-5 mb-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Main categories">
            {MAIN_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={mainCategory === cat.id && !savedOnly}
                onClick={() => {
                  setSavedOnly(false);
                  setMainCategory(cat.id);
                  setSubCategory('all');
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mainCategory === cat.id && !savedOnly
                    ? 'bg-forest text-soft-white'
                    : 'bg-ivory text-charcoal/80 hover:bg-warm-beige/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-charcoal/50 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <label htmlFor="shop-search-input" className="sr-only">
                Search catalogue
              </label>
              <input
                id="shop-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search plants, pots, potting mix..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-ivory border border-charcoal/12 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:border-forest"
              />
            </div>

            <div className="inline-flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-charcoal/60" aria-hidden="true" />
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'name-asc')
                }
                className="px-3.5 py-2 rounded-full bg-ivory border border-charcoal/12 text-xs font-medium text-charcoal focus:outline-none focus:border-forest cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Subcategories Row */}
        {availableSubcategories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-charcoal/8">
            <span className="text-xs font-medium text-charcoal/55 mr-1">Refine:</span>
            <button
              type="button"
              onClick={() => setSubCategory('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                subCategory === 'all'
                  ? 'bg-terracotta text-soft-white'
                  : 'bg-ivory text-charcoal/75 hover:bg-warm-beige/50'
              }`}
            >
              All {getMainCategoryLabel(mainCategory as MainCategory)}
            </button>
            {availableSubcategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubCategory(sub)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  subCategory === sub
                    ? 'bg-terracotta text-soft-white'
                    : 'bg-ivory text-charcoal/75 hover:bg-warm-beige/50'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* Active Filter Summary */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-charcoal/65">
          <div className="flex flex-wrap items-center gap-2">
            <span className="tabular-nums font-medium text-charcoal">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
            </span>
            {lifestyle !== 'all' && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Lifestyle:{' '}
                  <strong className="font-semibold text-forest capitalize">
                    {lifestyle.replace(/-/g, ' ')}
                  </strong>
                </span>
              </>
            )}
            {savedOnly && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-terracotta">Showing Wishlist</span>
              </>
            )}
          </div>

          {(mainCategory !== 'all' ||
            subCategory !== 'all' ||
            lifestyle !== 'all' ||
            savedOnly ||
            query) && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta hover:text-forest transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="bg-soft-white rounded-3xl border border-charcoal/8 p-12 text-center">
          <h2 className="font-serif text-3xl font-semibold text-charcoal mb-2">
            No matching botanical items found
          </h2>
          <p className="text-sm text-charcoal/70 max-w-md mx-auto mb-6">
            Try clearing your active filters or search keyword to explore our full botanical
            catalogue.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="px-6 py-3 rounded-full bg-forest text-soft-white text-sm font-semibold hover:bg-forest/90 transition-colors cursor-pointer"
          >
            View All Collections
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
