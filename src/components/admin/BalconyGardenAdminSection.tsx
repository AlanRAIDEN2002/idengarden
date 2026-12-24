import { useEffect, useRef, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  Eye,
  ImagePlus,
  Leaf,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { BotanicalImage } from '../ui/BotanicalImage';
import { useStore } from '../../context/StoreContext';
import { IMAGES } from '../../data/catalog';
import type {
  AvailabilityStatus,
  BalconyGarden,
  BalconyGardenPlantAllocation,
  BalconyGardenStatus,
  BalconyIncludedItem,
  BalconyMaintenanceLevel,
  BalconyPackageOption,
} from '../../types/store';
import { getGardenPlantTotal, getPlantDisplayName } from '../../utils/balconyGardens';
import { formatINR, slugify } from '../../utils/catalog';
import { optimizeUploadedImage, replaceMainGalleryImage } from '../../utils/imageUpload';

const STUDIO_BALCONY_IMAGES = [
  { label: 'Minimalist Balcony Garden', value: IMAGES.balconyMinimalist },
  { label: 'Tropical Balcony Escape', value: IMAGES.balconyEscape },
  { label: 'Japanese Zen Balcony', value: IMAGES.balconyJapanese },
  { label: 'Flower Balcony Garden', value: IMAGES.balconyFlower },
  { label: 'Cactus & Succulent Balcony', value: IMAGES.balconySucculent },
  { label: 'Hanging & Railing Balcony', value: IMAGES.balconyHangingRailing },
  { label: 'Vertical & Tiered Balcony', value: IMAGES.balconyVerticalTiered },
  { label: 'Botanical Corner Living', value: IMAGES.heroLiving },
  { label: 'Indoor Foliage Edit', value: IMAGES.indoorPlants },
  { label: 'Handcrafted Pots & Planters', value: IMAGES.potsPlanters },
  { label: 'Plant Care & Growing Mix', value: IMAGES.plantCare },
];

const DEFAULT_PACKAGE_OPTIONS: BalconyPackageOption[] = [
  { id: 'pkg-standard', label: 'Standard Apartment Setup', priceDelta: 0 },
  { id: 'pkg-extended', label: 'Extended Balcony Layout (+3 Plants)', priceDelta: 4500 },
];

const DEFAULT_GROWING_MATERIALS: BalconyIncludedItem[] = [
  {
    name: 'IDEN Aerated Balcony Potting Mix',
    quantity: '25 kg',
    description: 'Cocopeat, red garden soil, compost, and perlite proportioned for urban humidity.',
  },
  {
    name: 'Expanded Clay Balls (LECA)',
    quantity: '3 kg',
    description: 'Bottom drainage layer protecting roots during heavy monsoon showers.',
  },
];

const DEFAULT_INSTALLATION: BalconyIncludedItem[] = [
  {
    name: 'Doorstep Delivery & Styling Setup',
    quantity: '1 team visit',
    description:
      'Protective floor placement, full repotting, pot positioning, and thorough balcony sweep.',
  },
  {
    name: 'Printed & WhatsApp Care Sheet',
    quantity: 'Included',
    description: 'Tailored watering notes and seasonal guidance for every plant in your balcony.',
  },
];

interface IncludedItemsEditorProps {
  title: string;
  items: BalconyIncludedItem[];
  onChange: (next: BalconyIncludedItem[]) => void;
  idPrefix: string;
}

function IncludedItemsEditor({ title, items, onChange, idPrefix }: IncludedItemsEditorProps) {
  const handleUpdate = (index: number, field: keyof BalconyIncludedItem, value: string) => {
    const copy = items.map((item, idx) => (idx === index ? { ...item, [field]: value } : item));
    onChange(copy);
  };

  const handleAdd = () => {
    onChange([...items, { name: '', quantity: '1 set', description: '' }]);
  };

  const handleRemove = (index: number) => {
    onChange(items.filter((_, idx) => idx !== index));
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold text-charcoal">{title}</p>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest hover:text-terracotta transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Add item</span>
        </button>
      </div>
      {items.length === 0 ? (
        <p className="text-xs text-charcoal/55 italic">No items listed yet.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item, idx) => (
            <div
              key={`${idPrefix}-${idx}`}
              className="p-3 rounded-xl bg-ivory/75 border border-charcoal/10 space-y-2"
            >
              <div className="grid grid-cols-12 gap-2">
                <input
                  type="text"
                  aria-label={`${title} item ${idx + 1} name`}
                  placeholder="Item name"
                  value={item.name}
                  onChange={(e) => handleUpdate(idx, 'name', e.target.value)}
                  className="col-span-7 px-2.5 py-1.5 rounded-lg bg-soft-white border border-charcoal/15 text-xs text-charcoal"
                />
                <input
                  type="text"
                  aria-label={`${title} item ${idx + 1} quantity`}
                  placeholder="Qty (e.g. 4 pots)"
                  value={item.quantity}
                  onChange={(e) => handleUpdate(idx, 'quantity', e.target.value)}
                  className="col-span-4 px-2.5 py-1.5 rounded-lg bg-soft-white border border-charcoal/15 text-xs text-charcoal"
                />
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  aria-label={`Remove ${item.name || 'item'}`}
                  className="col-span-1 flex items-center justify-center rounded-lg text-charcoal/60 hover:text-terracotta hover:bg-terracotta/10 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <input
                type="text"
                aria-label={`${title} item ${idx + 1} description`}
                placeholder="Short material or usage description"
                value={item.description}
                onChange={(e) => handleUpdate(idx, 'description', e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg bg-soft-white border border-charcoal/15 text-xs text-charcoal"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function BalconyGardenAdminSection() {
  const {
    balconyGardens,
    guides,
    saveBalconyGarden,
    deleteBalconyGarden,
    setBalconyGardenStatus,
    navigate,
  } = useStore();

  const formTopRef = useRef<HTMLFormElement | null>(null);
  const [statusFilter, setStatusFilter] = useState<'All' | BalconyGardenStatus>('All');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formError, setFormError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [isUploadingMain, setIsUploadingMain] = useState(false);
  const [isUploadingGallery, setIsUploadingGallery] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [lastSavedGarden, setLastSavedGarden] = useState<{
    name: string;
    slug: string;
    status: BalconyGardenStatus;
  } | null>(null);

  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!isDirty) return;
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [isDirty]);

  // Core metadata
  const [name, setName] = useState('');
  const [categoryLabel, setCategoryLabel] = useState('Curated Balcony Garden');
  const [shortDescription, setShortDescription] = useState('');
  const [startingPrice, setStartingPrice] = useState('16500');
  const [balconySize, setBalconySize] = useState('Small to Medium (30–60 sq ft)');
  const [sunlightRequirement, setSunlightRequirement] = useState(
    'Bright indirect light to gentle morning sun (2–4 hrs)'
  );
  const [maintenanceDifficulty, setMaintenanceDifficulty] =
    useState<BalconyMaintenanceLevel>('Easy');
  const [availability, setAvailability] = useState<AvailabilityStatus>('Made to Order');
  const [manualPlantCount, setManualPlantCount] = useState('');

  // Media
  const [mainImage, setMainImage] = useState<string>(IMAGES.balconyMinimalist);
  const [galleryImages, setGalleryImages] = useState<string[]>([
    IMAGES.balconyMinimalist,
    IMAGES.potsPlanters,
    IMAGES.plantCare,
  ]);
  const [galleryPresetToAdd, setGalleryPresetToAdd] = useState<string>(IMAGES.balconyEscape);

  // Plant Wiki allocations
  const [plantAllocations, setPlantAllocations] = useState<BalconyGardenPlantAllocation[]>(() =>
    guides.slice(0, 2).map((g) => ({ guideId: g.id, quantity: 2, placementNote: '' }))
  );
  const [selectedGuideId, setSelectedGuideId] = useState<string>(guides[0]?.id ?? '');
  const [selectedGuideQty, setSelectedGuideQty] = useState('2');
  const [selectedGuideNote, setSelectedGuideNote] = useState('');

  // Package options
  const [packageOptions, setPackageOptions] =
    useState<BalconyPackageOption[]>(DEFAULT_PACKAGE_OPTIONS);

  // About fields
  const [aboutAppearance, setAboutAppearance] = useState('');
  const [aboutInspiration, setAboutInspiration] = useState('');
  const [aboutArrangement, setAboutArrangement] = useState('');
  const [aboutSpecial, setAboutSpecial] = useState('');
  const [aboutHomes, setAboutHomes] = useState('');

  // Included subsections
  const [potsAndPlanters, setPotsAndPlanters] = useState<BalconyIncludedItem[]>([
    {
      name: 'Matte Stoneware Floor Planters',
      quantity: '4 planters',
      description: 'Frost-safe ceramic planters in warm ivory and sand tones with drainage saucers.',
    },
  ]);
  const [growingMaterials, setGrowingMaterials] = useState<BalconyIncludedItem[]>(
    DEFAULT_GROWING_MATERIALS
  );
  const [accessories, setAccessories] = useState<BalconyIncludedItem[]>([
    {
      name: 'Floor-Safe Drip Trays & Pebbles',
      quantity: '1 set',
      description: 'Keeps balcony tiles dry and adds a tidy botanical finish.',
    },
  ]);
  const [installationAndSetup, setInstallationAndSetup] =
    useState<BalconyIncludedItem[]>(DEFAULT_INSTALLATION);

  // Care instructions
  const [careWeeklyTime, setCareWeeklyTime] = useState('20–30 minutes per week');
  const [careSunlight, setCareSunlight] = useState('');
  const [careWatering, setCareWatering] = useState('');
  const [carePlantNotes, setCarePlantNotes] = useState('');
  const [careFertilizing, setCareFertilizing] = useState(
    'Feed with organic vermicompost or liquid seaweed once a month during active growth.'
  );
  const [carePruning, setCarePruning] = useState(
    'Trim yellowing foliage and spent tips every 2–3 weeks with clean secateurs.'
  );
  const [careCleaning, setCareCleaning] = useState(
    'Wipe broad leaves gently once a fortnight and clear drip trays after watering.'
  );

  // Space suitability
  const [suitSize, setSuitSize] = useState('');
  const [suitSunlight, setSuitSunlight] = useState('');
  const [suitCover, setSuitCover] = useState('Covered or semi-covered apartment balcony');
  const [suitSpace, setSuitSpace] = useState('Leaves clear walking and seating space along the centre');
  const [suitWater, setSuitWater] = useState('Standard watering can or balcony tap');
  const [suitInstall, setSuitInstall] = useState('2–3 hours doorstep setup; no structural drilling');

  // Related gardens
  const [relatedSlugs, setRelatedSlugs] = useState<string[]>([]);

  const allocatedPlantSum = plantAllocations.reduce(
    (sum, item) => sum + Math.max(0, item.quantity),
    0
  );

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setCategoryLabel('Curated Balcony Garden');
    setShortDescription('');
    setStartingPrice('16500');
    setBalconySize('Small to Medium (30–60 sq ft)');
    setSunlightRequirement('Bright indirect light to gentle morning sun (2–4 hrs)');
    setMaintenanceDifficulty('Easy');
    setAvailability('Made to Order');
    setManualPlantCount('');
    setMainImage(IMAGES.balconyMinimalist);
    setGalleryImages([IMAGES.balconyMinimalist, IMAGES.potsPlanters, IMAGES.plantCare]);
    setPlantAllocations(
      guides.slice(0, 2).map((g) => ({ guideId: g.id, quantity: 2, placementNote: '' }))
    );
    setPackageOptions(DEFAULT_PACKAGE_OPTIONS);
    setAboutAppearance('');
    setAboutInspiration('');
    setAboutArrangement('');
    setAboutSpecial('');
    setAboutHomes('');
    setPotsAndPlanters([
      {
        name: 'Matte Stoneware Floor Planters',
        quantity: '4 planters',
        description: 'Breathable stoneware planters with matching saucers for clean drainage.',
      },
    ]);
    setGrowingMaterials(DEFAULT_GROWING_MATERIALS);
    setAccessories([
      {
        name: 'Floor-Safe Drip Trays & Pebbles',
        quantity: '1 set',
        description: 'Keeps balcony tiles clean and adds a calm architectural finish.',
      },
    ]);
    setInstallationAndSetup(DEFAULT_INSTALLATION);
    setCareWeeklyTime('20–30 minutes per week');
    setCareSunlight('');
    setCareWatering('');
    setCarePlantNotes('');
    setCareFertilizing(
      'Feed with organic vermicompost or liquid seaweed once a month during active growth.'
    );
    setCarePruning('Trim yellowing leaves every 2–3 weeks to keep the composition crisp.');
    setCareCleaning('Wipe broad foliage with a damp cloth fortnightly and empty saucers.');
    setSuitSize('');
    setSuitSunlight('');
    setSuitCover('Covered or semi-covered apartment balcony');
    setSuitSpace('Leaves clear walking and seating space along the centre');
    setSuitWater('Standard watering can or balcony tap');
    setSuitInstall('2–3 hours doorstep setup; no structural drilling');
    setRelatedSlugs([]);
    setIsDirty(false);
    setFormError('');
  };

  const loadForEdit = (garden: BalconyGarden) => {
    if (
      isDirty &&
      editingId !== garden.id &&
      !window.confirm('Discard unsaved balcony garden edits and open another garden?')
    ) {
      return;
    }
    setEditingId(garden.id);
    setName(garden.name);
    setCategoryLabel(garden.categoryLabel);
    setShortDescription(garden.shortDescription);
    setStartingPrice(String(garden.startingPrice));
    setBalconySize(garden.balconySize);
    setSunlightRequirement(garden.sunlightRequirement);
    setMaintenanceDifficulty(garden.maintenanceDifficulty);
    setAvailability(garden.availability);
    setManualPlantCount(String(garden.plantCount));
    setMainImage(garden.mainImage);
    setGalleryImages(garden.galleryImages.length > 0 ? garden.galleryImages : [garden.mainImage]);
    setPlantAllocations(garden.plantAllocations);
    setPackageOptions(
      garden.packageOptions.length > 0 ? garden.packageOptions : DEFAULT_PACKAGE_OPTIONS
    );
    setAboutAppearance(garden.about.appearance);
    setAboutInspiration(garden.about.inspiration);
    setAboutArrangement(garden.about.arrangement);
    setAboutSpecial(garden.about.specialHighlight);
    setAboutHomes(garden.about.suitableHomes);
    setPotsAndPlanters(garden.potsAndPlanters);
    setGrowingMaterials(garden.growingMaterials);
    setAccessories(garden.accessories);
    setInstallationAndSetup(garden.installationAndSetup);
    setCareWeeklyTime(garden.careGuide.weeklyTime);
    setCareSunlight(garden.careGuide.sunlight);
    setCareWatering(garden.careGuide.watering);
    setCarePlantNotes(garden.careGuide.plantSpecificCareNotes.join('\n'));
    setCareFertilizing(garden.careGuide.fertilizing);
    setCarePruning(garden.careGuide.pruning);
    setCareCleaning(garden.careGuide.cleaning);
    setSuitSize(garden.suitability.recommendedSize);
    setSuitSunlight(garden.suitability.sunlightConditions);
    setSuitCover(garden.suitability.coverSuitability);
    setSuitSpace(garden.suitability.spaceRequirements);
    setSuitWater(garden.suitability.waterAccess);
    setSuitInstall(garden.suitability.installationRequirements);
    setRelatedSlugs(garden.relatedGardenSlugs);
    setIsDirty(false);
    setFormError('');
    setLastSavedGarden(null);
    setStatusMessage(`Editing “${garden.name}” — upload or edit fields below, then click Save & Publish.`);
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleMainPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingMain(true);
    setFormError('');
    try {
      const dataUrl = await optimizeUploadedImage(file);
      setMainImage((previousMain) => {
        setGalleryImages((prev) => replaceMainGalleryImage(prev, previousMain, dataUrl));
        return dataUrl;
      });
      setIsDirty(true);
      setStatusMessage(
        editingId
          ? 'New main garden photo ready. Click “Save & Publish” to update this garden.'
          : 'Main garden photo uploaded. Fill in the garden details and click “Publish Balcony Garden”.'
      );
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Could not process that image file. Please try another JPG or PNG.'
      );
    } finally {
      setIsUploadingMain(false);
      e.target.value = '';
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setIsUploadingGallery(true);
    setFormError('');
    try {
      const uploaded = await Promise.all(files.map((f) => optimizeUploadedImage(f)));
      setGalleryImages((prev) => {
        const next = [...prev];
        for (const src of uploaded) {
          if (!next.includes(src)) next.push(src);
        }
        return next;
      });
      setIsDirty(true);
      setStatusMessage(`Added ${uploaded.length} gallery photo(s). Click save to persist.`);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'One or more gallery photos could not be read.'
      );
    } finally {
      setIsUploadingGallery(false);
      e.target.value = '';
    }
  };

  const handleAddPlantFromWiki = () => {
    if (!selectedGuideId) return;
    const qty = Math.max(1, Number(selectedGuideQty) || 1);
    setPlantAllocations((prev) => {
      const idx = prev.findIndex((p) => p.guideId === selectedGuideId);
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx
            ? {
                ...item,
                quantity: item.quantity + qty,
                placementNote: selectedGuideNote.trim() || item.placementNote,
              }
            : item
        );
      }
      return [
        ...prev,
        {
          guideId: selectedGuideId,
          quantity: qty,
          placementNote: selectedGuideNote.trim() || undefined,
        },
      ];
    });
    setSelectedGuideQty('1');
    setSelectedGuideNote('');
  };

  const handleSaveWithStatus = async (targetStatus: BalconyGardenStatus, openPreviewAfter = false) => {
    if (isUploadingMain || isUploadingGallery || isSaving) {
      setFormError('Please wait a moment for the current photo upload or save to finish.');
      return;
    }

    const numericPrice = Number(startingPrice);
    if (!name.trim() || !shortDescription.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) {
      setFormError(
        editingId
          ? 'Please enter a garden name, short description, and valid starting price in INR.'
          : 'Please enter a Garden Name, Short Description, and price—or click the pencil (Edit) button on an existing garden in the list to update its photo.'
      );
      formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const existing = editingId ? balconyGardens.find((g) => g.id === editingId) : null;
    const baseSlug = slugify(name);
    const slugCollision = balconyGardens.some(
      (g) => g.slug === baseSlug && g.id !== existing?.id
    );
    const finalSlug = existing
      ? existing.slug
      : slugCollision
        ? `${baseSlug}-${Date.now().toString().slice(-3)}`
        : baseSlug;

    const cleanAllocations = plantAllocations.filter((a) => a.quantity > 0);
    const derivedPlantCount =
      cleanAllocations.reduce((sum, a) => sum + a.quantity, 0) ||
      Math.max(1, Number(manualPlantCount) || 6);

    const parsedNotes = carePlantNotes
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const cleanedPackages = packageOptions.filter((p) => p.label.trim().length > 0);
    const mainPhotoChanged = !existing || mainImage !== existing.mainImage;
    const normalizedGallery = [
      mainImage,
      ...galleryImages.filter((src) => src && src !== mainImage),
    ];

    const nextGarden: BalconyGarden = {
      id: existing ? existing.id : `bg-${Date.now()}`,
      slug: finalSlug,
      name: name.trim(),
      categoryLabel: categoryLabel.trim() || 'Curated Balcony Garden',
      shortDescription: shortDescription.trim(),
      startingPrice: Math.round(numericPrice),
      balconySize: balconySize.trim() || 'Small to Medium (30–60 sq ft)',
      plantCount: derivedPlantCount,
      sunlightRequirement: sunlightRequirement.trim() || 'Bright indirect light (2–4 hrs)',
      maintenanceDifficulty,
      availability,
      status: targetStatus,
      mainImage,
      mainImagePosition: mainPhotoChanged
        ? 'center center'
        : (existing?.mainImagePosition ?? 'center center'),
      mainImageClass: mainPhotoChanged ? undefined : existing?.mainImageClass,
      galleryImages: normalizedGallery,
      packageOptions:
        cleanedPackages.length > 0 ? cleanedPackages : DEFAULT_PACKAGE_OPTIONS,
      about: {
        appearance:
          aboutAppearance.trim() ||
          `${name.trim()} combines thoughtfully matched hardy foliage with handcrafted planters for an inviting daily retreat.`,
        inspiration:
          aboutInspiration.trim() ||
          'Inspired by warm natural materials, calm architectural proportions, and effortless apartment living.',
        arrangement:
          aboutArrangement.trim() ||
          'Layered heights frame the balcony perimeter while leaving a comfortable open walkway.',
        specialHighlight:
          aboutSpecial.trim() ||
          'Every species is selected for apartment balconies and paired with breathable planters and aerated soil.',
        suitableHomes:
          aboutHomes.trim() ||
          'Ideal for modern urban apartments, working professionals, and families seeking a curated green escape.',
      },
      plantAllocations: cleanAllocations,
      potsAndPlanters: potsAndPlanters.filter((i) => i.name.trim()),
      growingMaterials: growingMaterials.filter((i) => i.name.trim()),
      accessories: accessories.filter((i) => i.name.trim()),
      installationAndSetup: installationAndSetup.filter((i) => i.name.trim()),
      careGuide: {
        sunlight: careSunlight.trim() || sunlightRequirement.trim(),
        watering:
          careWatering.trim() ||
          'Water each planter based on top-soil moisture rather than a rigid calendar schedule. Different plant families in this layout have distinct moisture rhythms.',
        plantSpecificCareNotes:
          parsedNotes.length > 0
            ? parsedNotes
            : [
                'Check the top 2 inches of soil before watering and empty excess water from saucers.',
                'Reduce watering frequency during cool monsoon weeks.',
              ],
        fertilizing: careFertilizing.trim(),
        pruning: carePruning.trim(),
        cleaning: careCleaning.trim(),
        weeklyTime: careWeeklyTime.trim() || '20–30 minutes per week',
      },
      suitability: {
        recommendedSize: suitSize.trim() || balconySize.trim(),
        sunlightConditions: suitSunlight.trim() || sunlightRequirement.trim(),
        coverSuitability: suitCover.trim(),
        spaceRequirements: suitSpace.trim(),
        waterAccess: suitWater.trim(),
        installationRequirements: suitInstall.trim(),
      },
      relatedGardenSlugs: relatedSlugs.filter((s) => s !== finalSlug),
      createdAt: existing?.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setIsSaving(true);
    setFormError('');
    setStatusMessage('');
    const result = await saveBalconyGarden(nextGarden);
    setIsSaving(false);

    if (!result.ok) {
      setFormError(result.error ?? 'Could not save this balcony garden to the cloud database.');
      formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    setFormError('');
    setIsDirty(false);
    setLastSavedGarden({
      name: nextGarden.name,
      slug: nextGarden.slug,
      status: nextGarden.status,
    });
    setStatusMessage(
      targetStatus === 'Published'
        ? `Published “${nextGarden.name}” permanently to Balcony Gardens.`
        : `Saved “${nextGarden.name}” as ${targetStatus} in the database.`
    );

    if (openPreviewAfter) {
      navigate(`/balcony-gardens/${nextGarden.slug}?preview=1`);
      return;
    }

    resetForm();
  };

  const handleToggleGardenStatus = async (garden: BalconyGarden) => {
    const nextStatus = garden.status === 'Published' ? 'Archived' : 'Published';
    const res = await setBalconyGardenStatus(garden.id, nextStatus);
    if (!res.ok) {
      setFormError(res.error ?? 'Could not update balcony garden status.');
    }
  };

  const handleDeleteGarden = async (garden: BalconyGarden) => {
    if (!window.confirm(`Delete “${garden.name}” permanently from the database?`)) return;
    const res = await deleteBalconyGarden(garden.id);
    if (!res.ok) {
      setFormError(res.error ?? 'Could not delete balcony garden.');
    }
  };

  const filteredGardens =
    statusFilter === 'All'
      ? balconyGardens
      : balconyGardens.filter((g) => g.status === statusFilter);

  const currentEditingGarden = editingId
    ? balconyGardens.find((g) => g.id === editingId)
    : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* LEFT: Create / Edit Balcony Garden Form */}
      <form
        ref={formTopRef}
        onSubmit={(e) => {
          e.preventDefault();
          void handleSaveWithStatus('Published');
        }}
        onChange={() => setIsDirty(true)}
        className="lg:col-span-6 bg-soft-white rounded-3xl border border-charcoal/8 p-6 space-y-5 scroll-mt-24"
        noValidate
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              {editingId ? `Edit: ${name || 'Balcony Garden'}` : 'Add New Balcony Garden'}
            </h2>
            <p className="text-xs text-charcoal/60 mt-0.5">
              {editingId
                ? 'Update photos, plants, or pricing below, then click Save & Publish.'
                : 'Create a new balcony garden, or click Edit (pencil) on any garden on the right to update it.'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {currentEditingGarden && (
              <button
                type="button"
                onClick={() =>
                  navigate(`/balcony-gardens/${currentEditingGarden.slug}?preview=1`)
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-forest/25 text-xs font-semibold text-forest hover:bg-forest hover:text-soft-white transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Preview</span>
              </button>
            )}
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-terracotta hover:underline cursor-pointer"
              >
                Cancel edit
              </button>
            )}
          </div>
        </div>

        {formError && (
          <p
            role="alert"
            className="text-xs font-medium text-terracotta bg-terracotta/10 px-3.5 py-2.5 rounded-xl"
          >
            {formError}
          </p>
        )}

        {statusMessage && !formError && (
          <div className="text-xs font-medium text-forest bg-forest/8 px-3.5 py-2.5 rounded-xl flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{statusMessage}</span>
            </span>
            {lastSavedGarden && (
              <button
                type="button"
                onClick={() =>
                  navigate(
                    lastSavedGarden.status === 'Published'
                      ? `/balcony-gardens/${lastSavedGarden.slug}`
                      : `/balcony-gardens/${lastSavedGarden.slug}?preview=1`
                  )
                }
                className="text-xs font-semibold underline hover:text-terracotta cursor-pointer"
              >
                View Garden Page →
              </button>
            )}
          </div>
        )}

        {/* 1. Core Overview */}
        <div className="space-y-3.5">
          <div>
            <label htmlFor="bg-name" className="block text-xs font-semibold text-charcoal mb-1">
              Garden Name *
            </label>
            <input
              id="bg-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mediterranean Courtyard Balcony"
              className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
            />
          </div>

          <div>
            <label htmlFor="bg-short" className="block text-xs font-semibold text-charcoal mb-1">
              Short Description *
            </label>
            <textarea
              id="bg-short"
              rows={2}
              required
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="1–2 inviting lines shown on the Balcony Gardens card and hero."
              className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal focus:outline-none focus:border-forest"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="bg-price"
                className="block text-xs font-semibold text-charcoal mb-1"
              >
                Starting Price (INR ₹) *
              </label>
              <input
                id="bg-price"
                type="number"
                min={1}
                required
                value={startingPrice}
                onChange={(e) => setStartingPrice(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="bg-size" className="block text-xs font-semibold text-charcoal mb-1">
                Suitable Balcony Size *
              </label>
              <input
                id="bg-size"
                type="text"
                value={balconySize}
                onChange={(e) => setBalconySize(e.target.value)}
                placeholder="e.g. Medium (45–80 sq ft)"
                className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-sm text-charcoal"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="bg-difficulty"
                className="block text-xs font-semibold text-charcoal mb-1"
              >
                Maintenance
              </label>
              <select
                id="bg-difficulty"
                value={maintenanceDifficulty}
                onChange={(e) =>
                  setMaintenanceDifficulty(e.target.value as BalconyMaintenanceLevel)
                }
                className="w-full px-2.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs font-medium text-charcoal"
              >
                <option value="Easy">Easy</option>
                <option value="Moderate">Moderate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="bg-avail"
                className="block text-xs font-semibold text-charcoal mb-1"
              >
                Availability
              </label>
              <select
                id="bg-avail"
                value={availability}
                onChange={(e) => setAvailability(e.target.value as AvailabilityStatus)}
                className="w-full px-2.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs font-medium text-charcoal"
              >
                <option value="Made to Order">Made to Order</option>
                <option value="In Stock">In Stock</option>
                <option value="Limited Stock">Limited Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="bg-category-label"
                className="block text-xs font-semibold text-charcoal mb-1"
              >
                Collection Label
              </label>
              <input
                id="bg-category-label"
                type="text"
                value={categoryLabel}
                onChange={(e) => setCategoryLabel(e.target.value)}
                className="w-full px-2.5 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="bg-sunlight"
                className="block text-xs font-semibold text-charcoal mb-1"
              >
                Sunlight Requirement
              </label>
              <input
                id="bg-sunlight"
                type="text"
                value={sunlightRequirement}
                onChange={(e) => setSunlightRequirement(e.target.value)}
                placeholder="e.g. Morning sun or bright indirect light (2–4 hrs)"
                className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
              />
            </div>
            <div>
              <label
                htmlFor="bg-plant-count"
                className="block text-xs font-semibold text-charcoal mb-1"
              >
                Total Plants
              </label>
              <input
                id="bg-plant-count"
                type="number"
                min={1}
                value={allocatedPlantSum > 0 ? String(allocatedPlantSum) : manualPlantCount}
                onChange={(e) => setManualPlantCount(e.target.value)}
                disabled={allocatedPlantSum > 0}
                title={
                  allocatedPlantSum > 0
                    ? 'Automatically summed from selected Plant Wiki plants'
                    : 'Enter total plant count'
                }
                className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal tabular-nums disabled:opacity-70"
              />
            </div>
          </div>
        </div>

        {/* 2. Photos: Main + Gallery Upload */}
        <div className="pt-4 border-t border-charcoal/8 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              Garden Photography
            </p>
            {mainImage.startsWith('data:') && (
              <span className="text-[11px] font-semibold text-terracotta">
                Custom uploaded photo active
              </span>
            )}
          </div>

          {!editingId && (
            <p className="text-[11px] text-charcoal/65 bg-ivory/80 border border-charcoal/8 rounded-xl px-3 py-2">
              To change the photo of an existing garden (like Minimalist or Tropical Balcony),
              click its <strong>Edit (pencil)</strong> icon in the Balcony Gardens list on the right first.
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <div className="sm:col-span-4 aspect-[4/3] rounded-xl overflow-hidden bg-warm-beige/30 border border-charcoal/10">
              <BotanicalImage
                src={mainImage}
                alt="Main balcony preview"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:col-span-8 space-y-2">
              <label
                htmlFor="bg-main-preset"
                className="block text-xs font-semibold text-charcoal"
              >
                Main Garden Photo
              </label>
              <select
                id="bg-main-preset"
                value={
                  STUDIO_BALCONY_IMAGES.some((img) => img.value === mainImage) ? mainImage : ''
                }
                onChange={(e) => {
                  if (!e.target.value) return;
                  const chosen = e.target.value;
                  setMainImage((previousMain) => {
                    setGalleryImages((prev) =>
                      replaceMainGalleryImage(prev, previousMain, chosen)
                    );
                    return chosen;
                  });
                }}
                className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs font-medium text-charcoal"
              >
                <option value="">
                  {mainImage.startsWith('data:')
                    ? 'Custom uploaded photo (selected)'
                    : 'Choose studio balcony photo…'}
                </option>
                {STUDIO_BALCONY_IMAGES.map((img) => (
                  <option key={img.value} value={img.value}>
                    {img.label}
                  </option>
                ))}
              </select>
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-charcoal/15 bg-ivory hover:border-forest text-xs font-semibold text-charcoal cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                <span>{isUploadingMain ? 'Processing photo…' : 'Upload Main Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  disabled={isUploadingMain}
                  onChange={handleMainPhotoUpload}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-charcoal">
                Gallery Photos ({galleryImages.length})
              </span>
              <div className="flex items-center gap-2">
                <select
                  aria-label="Add studio photo to gallery"
                  value={galleryPresetToAdd}
                  onChange={(e) => setGalleryPresetToAdd(e.target.value)}
                  className="px-2.5 py-1.5 rounded-lg bg-ivory border border-charcoal/15 text-[11px] text-charcoal max-w-[155px]"
                >
                  {STUDIO_BALCONY_IMAGES.map((img) => (
                    <option key={img.value} value={img.value}>
                      {img.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    if (!galleryImages.includes(galleryPresetToAdd)) {
                      setGalleryImages((prev) => [...prev, galleryPresetToAdd]);
                    }
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-forest/10 text-forest text-[11px] font-semibold hover:bg-forest hover:text-soft-white transition-colors cursor-pointer"
                >
                  + Add
                </button>
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-charcoal/15 bg-ivory hover:border-forest text-[11px] font-semibold text-charcoal cursor-pointer">
                  <ImagePlus className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleGalleryUpload}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {galleryImages.map((src, idx) => (
                <div
                  key={`${src.slice(0, 48)}-${idx}`}
                  className="relative w-16 h-16 rounded-xl overflow-hidden border border-charcoal/15 bg-ivory"
                >
                  <BotanicalImage src={src} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                  {galleryImages.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryImages((prev) => prev.filter((_, i) => i !== idx))
                      }
                      aria-label={`Remove gallery image ${idx + 1}`}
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

        {/* 3. Select Plants from Existing Plant Wiki (Non-Duplicating) */}
        <div className="pt-4 border-t border-charcoal/8 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Plants from Plant Wiki ({allocatedPlantSum} total)</span>
            </p>
          </div>
          <p className="text-[11px] text-charcoal/60 leading-relaxed">
            Selected plants automatically reuse their name, botanical name, image, and Plant Wiki
            profile link—no duplicate plant entries created.
          </p>

          <div className="p-3 rounded-2xl bg-ivory/70 border border-charcoal/10 space-y-2">
            <div className="grid grid-cols-12 gap-2">
              <select
                id="bg-wiki-select"
                aria-label="Choose plant from Plant Wiki"
                value={selectedGuideId}
                onChange={(e) => setSelectedGuideId(e.target.value)}
                className="col-span-8 px-2.5 py-2 rounded-xl bg-soft-white border border-charcoal/15 text-xs font-medium text-charcoal"
              >
                {guides.map((guide) => (
                  <option key={guide.id} value={guide.id}>
                    {getPlantDisplayName(guide)} ({guide.botanicalName})
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                max={30}
                aria-label="Plant quantity"
                value={selectedGuideQty}
                onChange={(e) => setSelectedGuideQty(e.target.value)}
                className="col-span-2 px-2 py-2 rounded-xl bg-soft-white border border-charcoal/15 text-xs text-center text-charcoal tabular-nums"
              />
              <button
                type="button"
                onClick={handleAddPlantFromWiki}
                className="col-span-2 rounded-xl bg-forest text-soft-white text-xs font-semibold hover:bg-forest/90 transition-colors cursor-pointer"
              >
                Add
              </button>
            </div>
            <input
              type="text"
              placeholder="Optional placement note (e.g. Back corner privacy screen)"
              value={selectedGuideNote}
              onChange={(e) => setSelectedGuideNote(e.target.value)}
              className="w-full px-3 py-1.5 rounded-xl bg-soft-white border border-charcoal/15 text-xs text-charcoal"
            />
          </div>

          {plantAllocations.length > 0 && (
            <div className="space-y-2">
              {plantAllocations.map((alloc) => {
                const guide = guides.find((g) => g.id === alloc.guideId);
                if (!guide) return null;
                return (
                  <div
                    key={alloc.guideId}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-ivory/60 border border-charcoal/8"
                  >
                    <BotanicalImage
                      src={guide.image}
                      alt={getPlantDisplayName(guide)}
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-charcoal truncate">
                        {getPlantDisplayName(guide)}
                      </p>
                      <p className="text-[11px] italic text-charcoal/55 truncate">
                        {guide.botanicalName} · /plant-journal/{guide.slug}
                      </p>
                    </div>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      aria-label={`Quantity of ${getPlantDisplayName(guide)}`}
                      value={alloc.quantity}
                      onChange={(e) => {
                        const qty = Math.max(1, Number(e.target.value) || 1);
                        setPlantAllocations((prev) =>
                          prev.map((item) =>
                            item.guideId === alloc.guideId ? { ...item, quantity: qty } : item
                          )
                        );
                      }}
                      className="w-14 px-2 py-1 rounded-lg bg-soft-white border border-charcoal/15 text-xs text-center tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setPlantAllocations((prev) =>
                          prev.filter((item) => item.guideId !== alloc.guideId)
                        )
                      }
                      aria-label={`Remove ${getPlantDisplayName(guide)}`}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-charcoal/60 hover:text-terracotta hover:bg-terracotta/10 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 4. Collapsible Detailed Sections (About, Included Items, Care, Suitability, Packages, Related) */}
        <details className="pt-4 border-t border-charcoal/8 group">
          <summary className="text-xs font-semibold uppercase tracking-[0.12em] text-forest cursor-pointer select-none">
            About This Garden & Package Options
          </summary>
          <div className="mt-3 space-y-3">
            <textarea
              rows={2}
              placeholder="Appearance — how this garden looks and feels"
              value={aboutAppearance}
              onChange={(e) => setAboutAppearance(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
            />
            <textarea
              rows={2}
              placeholder="Design inspiration"
              value={aboutInspiration}
              onChange={(e) => setAboutInspiration(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
            />
            <textarea
              rows={2}
              placeholder="How plants and planters are arranged"
              value={aboutArrangement}
              onChange={(e) => setAboutArrangement(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
            />
            <textarea
              rows={2}
              placeholder="What makes this collection special"
              value={aboutSpecial}
              onChange={(e) => setAboutSpecial(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
            />
            <textarea
              rows={2}
              placeholder="What type of home or balcony it suits"
              value={aboutHomes}
              onChange={(e) => setAboutHomes(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
            />

            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-charcoal">Package Options</span>
                <button
                  type="button"
                  onClick={() =>
                    setPackageOptions((prev) => [
                      ...prev,
                      { id: `pkg-${Date.now()}`, label: 'Custom Package Tier', priceDelta: 3000 },
                    ])
                  }
                  className="text-[11px] font-semibold text-forest hover:text-terracotta cursor-pointer"
                >
                  + Add option
                </button>
              </div>
              {packageOptions.map((opt, idx) => (
                <div key={opt.id} className="grid grid-cols-12 gap-2">
                  <input
                    type="text"
                    value={opt.label}
                    onChange={(e) =>
                      setPackageOptions((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, label: e.target.value } : item
                        )
                      )
                    }
                    className="col-span-8 px-2.5 py-1.5 rounded-lg bg-ivory border border-charcoal/15 text-xs text-charcoal"
                  />
                  <input
                    type="number"
                    value={opt.priceDelta}
                    onChange={(e) =>
                      setPackageOptions((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, priceDelta: Number(e.target.value) || 0 } : item
                        )
                      )
                    }
                    className="col-span-3 px-2.5 py-1.5 rounded-lg bg-ivory border border-charcoal/15 text-xs text-charcoal tabular-nums"
                  />
                  <button
                    type="button"
                    disabled={packageOptions.length <= 1}
                    onClick={() =>
                      setPackageOptions((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="col-span-1 flex items-center justify-center text-charcoal/60 hover:text-terracotta disabled:opacity-30 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </details>

        <details className="pt-4 border-t border-charcoal/8">
          <summary className="text-xs font-semibold uppercase tracking-[0.12em] text-forest cursor-pointer select-none">
            Pots, Growing Materials, Accessories & Installation
          </summary>
          <div className="mt-3 space-y-4">
            <IncludedItemsEditor
              title="Pots and Planters"
              items={potsAndPlanters}
              onChange={setPotsAndPlanters}
              idPrefix="pots"
            />
            <IncludedItemsEditor
              title="Growing Materials"
              items={growingMaterials}
              onChange={setGrowingMaterials}
              idPrefix="growing"
            />
            <IncludedItemsEditor
              title="Accessories"
              items={accessories}
              onChange={setAccessories}
              idPrefix="accessories"
            />
            <IncludedItemsEditor
              title="Installation and Setup"
              items={installationAndSetup}
              onChange={setInstallationAndSetup}
              idPrefix="install"
            />
          </div>
        </details>

        <details className="pt-4 border-t border-charcoal/8">
          <summary className="text-xs font-semibold uppercase tracking-[0.12em] text-forest cursor-pointer select-none">
            Care Guide & Space Suitability
          </summary>
          <div className="mt-3 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-charcoal mb-1">
                  Weekly Maintenance Time
                </label>
                <input
                  type="text"
                  value={careWeeklyTime}
                  onChange={(e) => setCareWeeklyTime(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-charcoal mb-1">
                  Cover Suitability
                </label>
                <input
                  type="text"
                  value={suitCover}
                  onChange={(e) => setSuitCover(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
                />
              </div>
            </div>
            <textarea
              rows={2}
              placeholder="Watering guidance overview"
              value={careWatering}
              onChange={(e) => setCareWatering(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
            />
            <textarea
              rows={3}
              placeholder="Plant-specific watering & care notes (one note per line)"
              value={carePlantNotes}
              onChange={(e) => setCarePlantNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                placeholder="Sunlight guidance detail"
                value={careSunlight}
                onChange={(e) => setCareSunlight(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
              />
              <input
                type="text"
                placeholder="Fertilizing schedule"
                value={careFertilizing}
                onChange={(e) => setCareFertilizing(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
              />
              <input
                type="text"
                placeholder="Pruning guidance"
                value={carePruning}
                onChange={(e) => setCarePruning(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
              />
              <input
                type="text"
                placeholder="Cleaning guidance"
                value={careCleaning}
                onChange={(e) => setCareCleaning(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
              />
              <input
                type="text"
                placeholder="Recommended balcony size detail"
                value={suitSize}
                onChange={(e) => setSuitSize(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
              />
              <input
                type="text"
                placeholder="Sunlight conditions detail"
                value={suitSunlight}
                onChange={(e) => setSuitSunlight(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
              />
              <input
                type="text"
                placeholder="Space requirements"
                value={suitSpace}
                onChange={(e) => setSuitSpace(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
              />
              <input
                type="text"
                placeholder="Water access & installation notes"
                value={suitInstall}
                onChange={(e) => setSuitInstall(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-ivory border border-charcoal/15 text-xs text-charcoal"
              />
            </div>
          </div>
        </details>

        <details className="pt-4 border-t border-charcoal/8">
          <summary className="text-xs font-semibold uppercase tracking-[0.12em] text-forest cursor-pointer select-none">
            Related Balcony Gardens ({relatedSlugs.length} selected)
          </summary>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {balconyGardens
              .filter((g) => g.id !== editingId)
              .map((g) => {
                const checked = relatedSlugs.includes(g.slug);
                return (
                  <label
                    key={g.id}
                    className="flex items-center gap-2 text-xs text-charcoal/80 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setRelatedSlugs((prev) =>
                          checked ? prev.filter((s) => s !== g.slug) : [...prev, g.slug]
                        )
                      }
                      className="rounded border-charcoal/30 accent-forest"
                    />
                    <span className="truncate">{g.name}</span>
                  </label>
                );
              })}
          </div>
        </details>

        {formError && (
          <p
            role="alert"
            className="text-xs font-medium text-terracotta bg-terracotta/10 px-3.5 py-2.5 rounded-xl"
          >
            {formError}
          </p>
        )}

        {/* Action Buttons */}
        <div className="pt-3 flex flex-col sm:flex-row gap-2.5">
          <button
            type="submit"
            disabled={isUploadingMain || isUploadingGallery || isSaving}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-forest text-soft-white text-sm font-semibold hover:bg-forest/90 transition-colors cursor-pointer disabled:opacity-60"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>
              {isUploadingMain || isUploadingGallery
                ? 'Processing photo…'
                : isSaving
                  ? 'Saving to Database…'
                  : editingId
                    ? 'Save & Publish'
                    : 'Publish Balcony Garden'}
            </span>
          </button>
          <button
            type="button"
            disabled={isUploadingMain || isUploadingGallery || isSaving}
            onClick={() => void handleSaveWithStatus('Draft')}
            className="px-5 py-3 rounded-full border border-charcoal/20 text-xs font-semibold text-charcoal hover:border-forest hover:text-forest transition-colors cursor-pointer disabled:opacity-60"
          >
            Save as Draft
          </button>
          <button
            type="button"
            disabled={isUploadingMain || isUploadingGallery || isSaving}
            onClick={() => void handleSaveWithStatus('Draft', true)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full border border-forest/25 bg-forest/5 text-xs font-semibold text-forest hover:bg-forest hover:text-soft-white transition-colors cursor-pointer disabled:opacity-60"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Save & Preview</span>
          </button>
        </div>
      </form>

      {/* RIGHT: Managed Balcony Gardens List */}
      <div className="lg:col-span-6 lg:sticky lg:top-24 bg-soft-white rounded-3xl border border-charcoal/8 overflow-hidden">
        <div className="px-6 py-4 border-b border-charcoal/8 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl font-semibold text-charcoal">
            Balcony Gardens ({filteredGardens.length})
          </h2>
          <div className="flex items-center gap-1.5">
            {(['All', 'Published', 'Draft', 'Archived'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                  statusFilter === status
                    ? 'bg-forest text-soft-white'
                    : 'bg-ivory text-charcoal/70 hover:text-charcoal'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-charcoal/8 max-h-[820px] overflow-y-auto">
          {filteredGardens.length === 0 ? (
            <p className="p-8 text-sm text-charcoal/60 text-center">
              No balcony gardens match the “{statusFilter}” filter.
            </p>
          ) : (
            filteredGardens.map((garden) => {
              const totalPlants = getGardenPlantTotal(garden);
              const isBeingEdited = editingId === garden.id;
              return (
                <div
                  key={garden.id}
                  className={`px-5 py-4 flex items-center gap-3.5 transition-colors ${
                    isBeingEdited ? 'bg-forest/8' : 'hover:bg-ivory/50'
                  }`}
                >
                  <div className="w-16 h-14 rounded-xl overflow-hidden bg-warm-beige/30 shrink-0">
                    <BotanicalImage
                      src={garden.mainImage}
                      alt={garden.name}
                      objectPosition={garden.mainImagePosition ?? 'center center'}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-charcoal truncate">{garden.name}</p>
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wider shrink-0 ${
                          garden.status === 'Published'
                            ? 'text-forest'
                            : garden.status === 'Draft'
                              ? 'text-terracotta'
                              : 'text-charcoal/45'
                        }`}
                      >
                        · {garden.status}
                      </span>
                    </div>
                    <p className="text-xs text-charcoal/60 mt-0.5 truncate">
                      {totalPlants} plants · {garden.maintenanceDifficulty} ·{' '}
                      <span className="font-semibold text-charcoal tabular-nums">
                        {formatINR(garden.startingPrice)}
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => navigate(`/balcony-gardens/${garden.slug}?preview=1`)}
                      aria-label={`Preview ${garden.name}`}
                      title="Preview garden page"
                      className="w-8 h-8 rounded-full bg-ivory hover:bg-forest/10 hover:text-forest flex items-center justify-center text-charcoal/75 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => loadForEdit(garden)}
                      aria-label={`Edit ${garden.name}`}
                      title="Edit garden"
                      className="w-8 h-8 rounded-full bg-ivory hover:bg-warm-beige/60 flex items-center justify-center text-charcoal cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleToggleGardenStatus(garden)}
                      aria-label={
                        garden.status === 'Published'
                          ? `Archive ${garden.name}`
                          : `Publish ${garden.name}`
                      }
                      title={
                        garden.status === 'Published' ? 'Archive garden' : 'Publish garden'
                      }
                      className="w-8 h-8 rounded-full bg-ivory hover:bg-warm-beige/60 flex items-center justify-center text-charcoal/70 cursor-pointer"
                    >
                      {garden.status === 'Published' ? (
                        <Archive className="w-3.5 h-3.5" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5 text-forest" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteGarden(garden)}
                      aria-label={`Delete ${garden.name}`}
                      title="Delete garden"
                      className="w-8 h-8 rounded-full bg-ivory hover:bg-terracotta/15 hover:text-terracotta flex items-center justify-center text-charcoal/70 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
