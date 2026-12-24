import type {
  BalconyGarden,
  BalconyMaintenanceLevel,
  PlantGuide,
} from '../types/store';

export interface ResolvedGardenPlant {
  guideId: string;
  slug: string;
  profileUrl: string;
  commonName: string;
  botanicalName: string;
  summary: string;
  image: string;
  imagePosition?: string;
  quantity: number;
  placementNote?: string;
  difficulty: PlantGuide['difficulty'];
  watering: string;
  sunlight: string;
}

export function getPlantDisplayName(guide: Pick<PlantGuide, 'title' | 'commonName'>): string {
  return guide.commonName?.trim() || guide.title;
}

export function resolveGardenPlants(
  garden: Pick<BalconyGarden, 'plantAllocations'>,
  guides: PlantGuide[]
): ResolvedGardenPlant[] {
  const resolved: ResolvedGardenPlant[] = [];
  for (const allocation of garden.plantAllocations) {
    const guide = guides.find((g) => g.id === allocation.guideId);
    if (!guide || allocation.quantity <= 0) continue;
    resolved.push({
      guideId: guide.id,
      slug: guide.slug,
      profileUrl: `/plant-journal/${guide.slug}`,
      commonName: getPlantDisplayName(guide),
      botanicalName: guide.botanicalName,
      summary: guide.summary,
      image: guide.image,
      imagePosition: guide.imagePosition,
      quantity: allocation.quantity,
      placementNote: allocation.placementNote,
      difficulty: guide.difficulty,
      watering: guide.watering,
      sunlight: guide.sunlight,
    });
  }
  return resolved;
}

export function getGardenGalleryImages(
  garden: Pick<BalconyGarden, 'mainImage' | 'galleryImages'>
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  const candidates = [garden.mainImage, ...(garden.galleryImages ?? [])];
  for (const src of candidates) {
    if (typeof src !== 'string') continue;
    const trimmed = src.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    result.push(trimmed);
  }
  return result;
}

export function getGardenPlantTotal(
  garden: Pick<BalconyGarden, 'plantCount' | 'plantAllocations'>
): number {
  const allocated = (garden.plantAllocations ?? []).reduce(
    (sum, item) => sum + Math.max(0, item.quantity),
    0
  );
  if (allocated > 0) return allocated;
  return Math.max(0, garden.plantCount);
}

export function getGardenUnitPrice(
  garden: Pick<BalconyGarden, 'startingPrice' | 'packageOptions'>,
  packageOptionId?: string
): number {
  const option = garden.packageOptions.find((opt) => opt.id === packageOptionId);
  return Math.max(0, garden.startingPrice + (option ? option.priceDelta : 0));
}

export function getPublishedBalconyGardens(gardens: BalconyGarden[]): BalconyGarden[] {
  return gardens.filter((g) => g.status === 'Published');
}

export function getRelatedBalconyGardens(
  garden: BalconyGarden,
  allGardens: BalconyGarden[],
  limit = 3
): BalconyGarden[] {
  const publishedOthers = allGardens.filter(
    (g) => g.status === 'Published' && g.id !== garden.id
  );
  const picked: BalconyGarden[] = [];
  const pickedIds = new Set<string>();

  for (const slug of garden.relatedGardenSlugs ?? []) {
    const match = publishedOthers.find((g) => g.slug === slug);
    if (match && !pickedIds.has(match.id)) {
      picked.push(match);
      pickedIds.add(match.id);
    }
    if (picked.length >= limit) return picked;
  }

  for (const candidate of publishedOthers) {
    if (!pickedIds.has(candidate.id)) {
      picked.push(candidate);
      pickedIds.add(candidate.id);
    }
    if (picked.length >= limit) break;
  }

  return picked;
}

export function getMaintenanceIndicator(level: BalconyMaintenanceLevel): {
  level: BalconyMaintenanceLevel;
  activeSteps: 1 | 2 | 3;
  descriptor: string;
} {
  switch (level) {
    case 'Easy':
      return {
        level: 'Easy',
        activeSteps: 1,
        descriptor: 'Steady light weekly check-ins with forgiving watering intervals',
      };
    case 'Moderate':
      return {
        level: 'Moderate',
        activeSteps: 2,
        descriptor: 'Regular watering rhythms, occasional pruning, and seasonal feeding',
      };
    case 'Advanced':
      return {
        level: 'Advanced',
        activeSteps: 3,
        descriptor: 'Attentive species-specific care, shaping, and close moisture checks',
      };
  }
}

export function buildBalconyEnquiryMessage(
  garden: Pick<BalconyGarden, 'name' | 'balconySize' | 'startingPrice'>,
  intent: 'enquiry' | 'suitability',
  selectedPackageLabel?: string
): string {
  if (intent === 'suitability') {
    return `Hello IDEN Bengaluru, I am looking at the ${garden.name} (recommended for ${garden.balconySize}) and would like help checking if it suits my apartment balcony's sunlight and layout.`;
  }
  const pkgPart = selectedPackageLabel ? ` — ${selectedPackageLabel}` : '';
  return `Hello IDEN Bengaluru, I would like to enquire about the ${garden.name}${pkgPart} (starting from ₹${garden.startingPrice.toLocaleString('en-IN')}).`;
}
