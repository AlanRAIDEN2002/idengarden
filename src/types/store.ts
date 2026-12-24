export type MainCategory =
  | 'plants'
  | 'balcony-collections'
  | 'pots-and-planters'
  | 'plant-care';

export type SubCategory =
  | 'Indoor Plants'
  | 'Balcony Plants'
  | 'Flowering Plants'
  | 'Low-maintenance Plants'
  | 'Statement Plants'
  | 'Green Corner'
  | 'Easy Green Balcony'
  | 'Signature Balcony'
  | 'Complete Balcony Transformation'
  | 'Ceramic Pots'
  | 'Terracotta Pots'
  | 'Decorative Planters'
  | 'Self-watering Pots'
  | 'Potting Mix'
  | 'Cocopeat'
  | 'Clay Balls'
  | 'Accessories';

export type LifestyleSlug =
  | 'easy-care-greenery'
  | 'low-light-plants'
  | 'sunny-balcony-plants'
  | 'small-space-greenery'
  | 'relaxing-family-balconies'
  | 'premium-statement-plants';

export type AvailabilityStatus = 'In Stock' | 'Made to Order' | 'Limited Stock' | 'Out of Stock';

export interface ProductVariant {
  id: string;
  label: string;
  priceDelta: number;
}

export interface ProductCareInfo {
  sunlight: string;
  watering: string;
  soil: string;
  difficulty: 'Beginner Friendly' | 'Easy' | 'Moderate';
  petFriendly?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  botanicalName?: string;
  mainCategory: MainCategory;
  subCategory: SubCategory;
  shortDescription: string;
  description: string;
  price: number;
  showPrice?: boolean;
  hidden?: boolean;
  availability: AvailabilityStatus;
  image: string;
  images?: string[];
  imagePosition?: string;
  imageClass?: string;
  featured: boolean;
  bestseller: boolean;
  lifestyleTags: LifestyleSlug[];
  dimensions?: string;
  variants: ProductVariant[];
  care?: ProductCareInfo;
  createdAt: string;
}

export interface PlantGuide {
  id: string;
  slug: string;
  title: string;
  commonName?: string;
  botanicalName: string;
  summary: string;
  sunlight: string;
  watering: string;
  soil: string;
  humidityAndClimate: string;
  bengaluruTip: string;
  difficulty: 'Beginner Friendly' | 'Easy' | 'Moderate';
  readTime: string;
  image: string;
  imagePosition?: string;
  relatedProductSlugs: string[];
  updatedAt: string;
}

export type BalconyMaintenanceLevel = 'Easy' | 'Moderate' | 'Advanced';
export type BalconyGardenStatus = 'Published' | 'Draft' | 'Archived';

export interface BalconyGardenPlantAllocation {
  guideId: string;
  quantity: number;
  placementNote?: string;
}

export interface BalconyIncludedItem {
  name: string;
  quantity: string;
  description: string;
}

export interface BalconyPackageOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface BalconyGardenAbout {
  appearance: string;
  inspiration: string;
  arrangement: string;
  specialHighlight: string;
  suitableHomes: string;
}

export interface BalconyGardenCareGuide {
  sunlight: string;
  watering: string;
  plantSpecificCareNotes: string[];
  fertilizing: string;
  pruning: string;
  cleaning: string;
  weeklyTime: string;
}

export interface BalconyGardenSuitability {
  recommendedSize: string;
  sunlightConditions: string;
  coverSuitability: string;
  spaceRequirements: string;
  waterAccess: string;
  installationRequirements: string;
}

export interface BalconyGarden {
  id: string;
  slug: string;
  name: string;
  categoryLabel: string;
  shortDescription: string;
  startingPrice: number;
  balconySize: string;
  plantCount: number;
  sunlightRequirement: string;
  maintenanceDifficulty: BalconyMaintenanceLevel;
  availability: AvailabilityStatus;
  status: BalconyGardenStatus;
  mainImage: string;
  mainImagePosition?: string;
  mainImageClass?: string;
  galleryImages: string[];
  packageOptions: BalconyPackageOption[];
  about: BalconyGardenAbout;
  plantAllocations: BalconyGardenPlantAllocation[];
  potsAndPlanters: BalconyIncludedItem[];
  growingMaterials: BalconyIncludedItem[];
  accessories: BalconyIncludedItem[];
  installationAndSetup: BalconyIncludedItem[];
  careGuide: BalconyGardenCareGuide;
  suitability: BalconyGardenSuitability;
  relatedGardenSlugs: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  variantLabel: string;
  quantity: number;
}

export interface WhatsAppOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  locality: string;
  address: string;
  notes: string;
  items: Array<{
    productId: string;
    name: string;
    variantLabel: string;
    unitPrice: number;
    quantity: number;
  }>;
  subtotal: number;
  status: 'New' | 'Confirmed' | 'Scheduled' | 'Completed';
  createdAt: string;
}

export interface BalconyInquiry {
  id: string;
  customerName: string;
  phone: string;
  locality: string;
  balconySize: string;
  sunlightExposure: 'Morning Sun (East)' | 'Afternoon Sun (West)' | 'Bright Indirect (North/Shaded)' | 'Full Sun (South/Open)';
  preferredCollection: string;
  notes: string;
  status: 'New' | 'Contacted' | 'Site Visit Scheduled' | 'Completed';
  createdAt: string;
}

export interface CustomerGardenStory {
  id: string;
  title: string;
  locality: string;
  balconySpec: string;
  residentName: string;
  residentRole: string;
  quote: string;
  outcome: string;
  image: string;
  imagePosition?: string;
}

export interface LifestyleCollectionMeta {
  slug: LifestyleSlug;
  title: string;
  subtitle: string;
  image: string;
  imagePosition?: string;
}

export interface HeroFeaturedSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  targetPath: string;
}

export interface FeaturedBalconySlide {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  targetPath: string;
  image: string;
  imagePosition?: string;
}
