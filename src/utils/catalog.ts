import type { LifestyleSlug, MainCategory, PlantGuide, Product, SubCategory } from '../types/store';

export interface CatalogFilterOptions {
  mainCategory?: MainCategory | 'all';
  subCategory?: SubCategory | 'all';
  lifestyle?: LifestyleSlug | 'all';
  query?: string;
  sortBy?: 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
  onlyInStock?: boolean;
  includeHidden?: boolean;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Returns whether a product's price should be displayed publicly.
 * Defaults to true for existing records where showPrice is omitted.
 */
export function shouldShowProductPrice(product: Pick<Product, 'showPrice'>): boolean {
  return product.showPrice !== false;
}

/**
 * Returns whether a product should be visible on the public website.
 * Defaults to true for existing records where hidden is omitted.
 */
export function isProductVisible(product: Pick<Product, 'hidden'>): boolean {
  return product.hidden !== true;
}

export function getProductGalleryImages(
  product: Pick<Product, 'image' | 'images'>
): string[] {
  const list = (product.images ?? []).filter((src) => typeof src === 'string' && src.trim().length > 0);
  if (list.length > 0) {
    return list;
  }
  return product.image ? [product.image] : [];
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getMainCategoryLabel(category: MainCategory): string {
  switch (category) {
    case 'plants':
      return 'Plants';
    case 'balcony-collections':
      return 'Balcony Gardens';
    case 'pots-and-planters':
      return 'Pots & Planters';
    case 'plant-care':
      return 'Plant Care';
  }
}

export const SUBCATEGORIES_BY_MAIN: Record<MainCategory, SubCategory[]> = {
  plants: [
    'Indoor Plants',
    'Balcony Plants',
    'Flowering Plants',
    'Low-maintenance Plants',
    'Statement Plants',
  ],
  'balcony-collections': [
    'Green Corner',
    'Easy Green Balcony',
    'Signature Balcony',
    'Complete Balcony Transformation',
  ],
  'pots-and-planters': [
    'Ceramic Pots',
    'Terracotta Pots',
    'Decorative Planters',
    'Self-watering Pots',
  ],
  'plant-care': ['Potting Mix', 'Cocopeat', 'Clay Balls', 'Accessories'],
};

export function filterAndSortProducts(
  products: Product[],
  options: CatalogFilterOptions
): Product[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (!options.includeHidden && !isProductVisible(product)) {
      return false;
    }

    if (options.mainCategory && options.mainCategory !== 'all') {
      if (product.mainCategory !== options.mainCategory) return false;
    }

    if (options.subCategory && options.subCategory !== 'all') {
      if (product.subCategory !== options.subCategory) return false;
    }

    if (options.lifestyle && options.lifestyle !== 'all') {
      if (!product.lifestyleTags.includes(options.lifestyle)) return false;
    }

    if (options.onlyInStock && product.availability === 'Out of Stock') {
      return false;
    }

    if (normalizedQuery) {
      const haystack = [
        product.name,
        product.botanicalName ?? '',
        product.subCategory,
        product.shortDescription,
        product.description,
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(normalizedQuery)) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (options.sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => {
        const aVis = shouldShowProductPrice(a);
        const bVis = shouldShowProductPrice(b);
        if (aVis !== bVis) return aVis ? -1 : 1;
        return a.price - b.price;
      });
      break;
    case 'price-desc':
      sorted.sort((a, b) => {
        const aVis = shouldShowProductPrice(a);
        const bVis = shouldShowProductPrice(b);
        if (aVis !== bVis) return aVis ? -1 : 1;
        return b.price - a.price;
      });
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => {
        if (a.bestseller !== b.bestseller) return a.bestseller ? -1 : 1;
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
      break;
  }

  return sorted;
}

export function filterPlantGuides(
  guides: PlantGuide[],
  query: string,
  difficulty: string
): PlantGuide[] {
  const q = query.trim().toLowerCase();
  return guides.filter((guide) => {
    if (difficulty && difficulty !== 'all' && guide.difficulty !== difficulty) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      guide.title,
      guide.botanicalName,
      guide.summary,
      guide.sunlight,
      guide.watering,
      guide.soil,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
