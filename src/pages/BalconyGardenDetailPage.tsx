import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Droplets,
  Leaf,
  Maximize2,
  MessageCircle,
  Minus,
  Plus,
  Scissors,
  Sparkles,
  Sprout,
  Sun,
  Wrench,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { IMAGES, WHATSAPP_NUMBER } from '../data/catalog';
import {
  buildBalconyEnquiryMessage,
  getGardenGalleryImages,
  getGardenPlantTotal,
  getGardenUnitPrice,
  getMaintenanceIndicator,
  getRelatedBalconyGardens,
  resolveGardenPlants,
} from '../utils/balconyGardens';
import { buildWhatsAppUrl } from '../utils/cart';
import { formatINR } from '../utils/catalog';
import { BotanicalImage } from '../components/ui/BotanicalImage';

interface BalconyGardenDetailPageProps {
  slug: string;
}

export function BalconyGardenDetailPage({ slug }: BalconyGardenDetailPageProps) {
  const { balconyGardens, guides, searchParams, navigate, addBalconyGardenToCart } = useStore();
  const isPreview = searchParams.get('preview') === '1';

  const garden = balconyGardens.find(
    (g) => g.slug === slug && (isPreview || g.status === 'Published')
  );

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    garden?.packageOptions[0]?.id ?? 'pkg-standard'
  );
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (!garden) {
    return (
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-20 text-center">
        <h1 className="font-serif text-4xl font-semibold text-charcoal mb-3">
          Balcony garden not found
        </h1>
        <p className="text-sm text-charcoal/70 mb-6">
          This balcony garden setup may be a draft or has been archived from our active collection.
        </p>
        <button
          type="button"
          onClick={() => navigate('/balcony-gardens')}
          className="px-6 py-3 rounded-full bg-forest text-soft-white text-sm font-semibold cursor-pointer"
        >
          Explore Balcony Gardens
        </button>
      </div>
    );
  }

  const galleryImages = getGardenGalleryImages(garden);
  const activeImageIdx = selectedImageIndex < galleryImages.length ? selectedImageIndex : 0;
  const activeImageSrc = galleryImages[activeImageIdx] ?? garden.mainImage;

  const activePackage =
    garden.packageOptions.find((opt) => opt.id === selectedPackageId) ?? garden.packageOptions[0];
  const unitPrice = getGardenUnitPrice(garden, activePackage?.id);
  const totalPlants = getGardenPlantTotal(garden);
  const isOutOfStock = garden.availability === 'Out of Stock';

  const resolvedPlants = resolveGardenPlants(garden, guides);
  const maintenanceMeta = getMaintenanceIndicator(garden.maintenanceDifficulty);
  const relatedGardens = getRelatedBalconyGardens(garden, balconyGardens, 3);

  const enquiryUrl = buildWhatsAppUrl(
    WHATSAPP_NUMBER,
    buildBalconyEnquiryMessage(garden, 'enquiry', activePackage?.label)
  );
  const suitabilityWhatsAppUrl = buildWhatsAppUrl(
    WHATSAPP_NUMBER,
    buildBalconyEnquiryMessage(garden, 'suitability')
  );

  const howItWorksSteps = [
    {
      number: '01 – Plan',
      title: 'Understand Your Space & Light',
      description:
        'We review your balcony dimensions, sunlight hours, wind exposure, and how you want to spend time outdoors.',
      image: IMAGES.balconyBefore,
      imagePosition: 'center center',
    },
    {
      number: '02 – Prepare',
      title: 'Curate Plants, Planters & Soil',
      description:
        'We acclimatise each plant, match breathable stoneware or terracotta pots, and pot everything cleanly in lightweight balcony mix.',
      image: IMAGES.plantCare,
      imagePosition: 'center center',
    },
    {
      number: '03 – Install',
      title: 'Deliver & Style Your Retreat',
      description:
        'Our Bengaluru studio team delivers, mounts or arranges every piece neatly, and walks you through your tailored care guide.',
      image: garden.mainImage,
      imagePosition: garden.mainImagePosition ?? 'center center',
      imageClass: garden.mainImageClass ?? '',
    },
  ];

  const includedOtherGroups = [
    { number: '02', title: 'Pots and Planters', items: garden.potsAndPlanters },
    { number: '03', title: 'Growing Materials', items: garden.growingMaterials },
    { number: '04', title: 'Accessories', items: garden.accessories },
    { number: '05', title: 'Installation and Setup', items: garden.installationAndSetup },
  ];

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-8 pb-16 space-y-20">
      {/* Preview Mode Banner (only shown when previewing from Admin CMS) */}
      {isPreview && (
        <div className="rounded-2xl bg-forest text-soft-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium">
            Previewing <strong>{garden.name}</strong> · Current status: {garden.status}
          </p>
          <button
            type="button"
            onClick={() => navigate('/admin')}
            className="px-4 py-1.5 rounded-full bg-soft-white text-forest text-xs font-semibold hover:bg-ivory transition-colors cursor-pointer"
          >
            Return to Admin Panel
          </button>
        </div>
      )}

      {/* SECTION A: MAIN GARDEN PRESENTATION */}
      <section aria-label="Garden overview">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Main Photo + Gallery Thumbnails */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="aspect-[4/3] rounded-[28px] overflow-hidden bg-warm-beige/30 border border-charcoal/8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeImageIdx}-${activeImageSrc}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="w-full h-full"
                >
                  <BotanicalImage
                    src={activeImageSrc}
                    alt={
                      activeImageIdx === 0
                        ? garden.name
                        : `${garden.name} — view ${activeImageIdx + 1}`
                    }
                    objectPosition={
                      activeImageIdx === 0
                        ? (garden.mainImagePosition ?? 'center center')
                        : 'center center'
                    }
                    loading="eager"
                    className={`w-full h-full object-cover ${
                      activeImageIdx === 0 ? (garden.mainImageClass ?? '') : ''
                    }`}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {galleryImages.length > 1 && (
              <div
                role="group"
                aria-label={`${garden.name} gallery thumbnails`}
                className="mt-3 flex flex-nowrap items-center gap-[12px] overflow-x-auto pb-1"
              >
                {galleryImages.slice(0, 6).map((imgSrc, idx) => {
                  const isSelected = idx === activeImageIdx;
                  return (
                    <button
                      key={`${idx}-${imgSrc}`}
                      type="button"
                      onClick={() => setSelectedImageIndex(idx)}
                      aria-label={`View gallery photo ${idx + 1} of ${garden.name}`}
                      aria-pressed={isSelected}
                      className={`relative w-[84px] h-[84px] sm:w-[96px] sm:h-[96px] md:w-[104px] md:h-[104px] aspect-square shrink-0 rounded-[14px] overflow-hidden bg-warm-beige/30 transition-opacity duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                        isSelected
                          ? 'border-2 border-forest opacity-100'
                          : 'border-2 border-transparent opacity-70 hover:opacity-90'
                      }`}
                    >
                      <BotanicalImage
                        src={imgSrc}
                        alt={`${garden.name} view ${idx + 1}`}
                        objectPosition={
                          idx === 0
                            ? (garden.mainImagePosition ?? 'center center')
                            : 'center center'
                        }
                        className={`w-full h-full object-cover ${
                          idx === 0 ? (garden.mainImageClass ?? '') : ''
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT: Breadcrumb, Summary, Specs & Purchase Module */}
          <div className="lg:col-span-5 bg-soft-white rounded-[28px] border border-charcoal/8 p-6 sm:p-8 space-y-6">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-charcoal/60"
            >
              <button
                type="button"
                onClick={() => navigate('/balcony-gardens')}
                className="inline-flex items-center gap-1.5 hover:text-forest transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Balcony Gardens</span>
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-charcoal font-medium">{garden.name}</span>
            </nav>

            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-charcoal/60 mb-2">
                <span>{garden.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className={isOutOfStock ? 'text-charcoal/45' : 'text-forest font-semibold'}>
                  {garden.availability}
                </span>
              </div>

              <h1
                className="font-serif text-4xl sm:text-[42px] leading-[1.08] font-semibold text-charcoal"
                style={{ textWrap: 'balance' }}
              >
                {garden.name}
              </h1>

              <p className="text-sm sm:text-[15px] text-charcoal/75 leading-relaxed mt-3">
                {garden.shortDescription}
              </p>
            </div>

            {/* Key Specifications Grid */}
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3.5 pt-4 border-t border-charcoal/8 text-xs">
              <div>
                <dt className="text-charcoal/55 mb-0.5">Sunlight Requirement</dt>
                <dd className="font-semibold text-charcoal">{garden.sunlightRequirement}</dd>
              </div>
              <div>
                <dt className="text-charcoal/55 mb-0.5">Maintenance Difficulty</dt>
                <dd className="font-semibold text-forest">{garden.maintenanceDifficulty}</dd>
              </div>
            </dl>

            {/* Package Setup Options */}
            {garden.packageOptions.length > 0 && (
              <div className="space-y-2.5 pt-2 border-t border-charcoal/8">
                <p className="text-xs font-semibold text-charcoal/70 uppercase tracking-wider">
                  Setup Package Option
                </p>
                <div className="flex flex-col gap-2">
                  {garden.packageOptions.map((option) => {
                    const selected = option.id === activePackage?.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSelectedPackageId(option.id)}
                        aria-pressed={selected}
                        className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                          selected
                            ? 'border-forest bg-forest text-soft-white'
                            : 'border-charcoal/15 bg-ivory text-charcoal hover:border-forest/50'
                        }`}
                      >
                        <span>{option.label}</span>
                        {option.priceDelta !== 0 && (
                          <span className="tabular-nums opacity-85 whitespace-nowrap">
                            {option.priceDelta > 0 ? '+' : ''}
                            {formatINR(option.priceDelta)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity + Add to Bag + WhatsApp Enquiry */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-charcoal/15 bg-ivory">
                  <button
                    type="button"
                    aria-label="Decrease garden quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-11 flex items-center justify-center text-charcoal hover:text-forest cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase garden quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-11 flex items-center justify-center text-charcoal hover:text-forest cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={() =>
                    addBalconyGardenToCart(garden, activePackage?.id, quantity, true)
                  }
                  className={`flex-1 py-3.5 px-6 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isOutOfStock
                      ? 'bg-warm-beige/60 text-charcoal/45 cursor-not-allowed'
                      : 'bg-terracotta text-soft-white hover:bg-terracotta/90'
                  }`}
                >
                  {isOutOfStock
                    ? 'Currently Unavailable'
                    : `Add to Bag — ${formatINR(unitPrice * quantity)}`}
                </button>
              </div>

              <a
                href={enquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full border border-forest/25 text-forest text-sm font-semibold hover:bg-forest/5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: ABOUT THIS GARDEN */}
      <section
        aria-labelledby="about-garden-heading"
        className="bg-soft-white rounded-[28px] border border-charcoal/8 p-7 sm:p-12"
      >
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
            About This Garden
          </p>
          <h2
            id="about-garden-heading"
            className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal"
          >
            Your Own Little Green Escape
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          <div>
            <h3 className="text-xs font-semibold tracking-wider uppercase text-forest mb-2">
              Overall Appearance
            </h3>
            <p className="text-sm text-charcoal/80 leading-relaxed">{garden.about.appearance}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-wider uppercase text-forest mb-2">
              Design Inspiration
            </h3>
            <p className="text-sm text-charcoal/80 leading-relaxed">{garden.about.inspiration}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-wider uppercase text-forest mb-2">
              How Plants Are Arranged
            </h3>
            <p className="text-sm text-charcoal/80 leading-relaxed">{garden.about.arrangement}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-wider uppercase text-forest mb-2">
              What Makes It Special
            </h3>
            <p className="text-sm text-charcoal/80 leading-relaxed">
              {garden.about.specialHighlight}
            </p>
          </div>
          <div className="md:col-span-2 lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-forest mb-2">
              Homes This Garden Suits
            </h3>
            <p className="text-sm text-charcoal/80 leading-relaxed">
              {garden.about.suitableHomes}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION C: WHAT'S INCLUDED */}
      <section aria-labelledby="whats-included-heading" className="space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
            Complete Package Breakdown
          </p>
          <h2
            id="whats-included-heading"
            className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal"
          >
            Everything Your Garden Needs
          </h2>
          <p className="text-sm sm:text-base text-charcoal/70 mt-2">
            Transparent itemised components delivered, potted, and arranged by our Bengaluru studio
            team.
          </p>
        </div>

        {/* 1. Plants Included */}
        <div className="bg-soft-white rounded-[28px] border border-charcoal/8 p-6 sm:p-9 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-charcoal/8">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
              01. Plants ({totalPlants} total)
            </h3>
            <span className="text-xs text-charcoal/60">
              Linked directly to our Plant Wiki profiles
            </span>
          </div>

          <div className="divide-y divide-charcoal/8">
            {resolvedPlants.map((plant) => (
              <div
                key={plant.guideId}
                className="py-5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
              >
                <a
                  href={plant.profileUrl}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(plant.profileUrl);
                  }}
                  className="w-20 h-20 rounded-2xl overflow-hidden bg-warm-beige/30 shrink-0 block"
                >
                  <BotanicalImage
                    src={plant.image}
                    alt={plant.commonName}
                    objectPosition={plant.imagePosition ?? 'center center'}
                    className="w-full h-full object-cover"
                  />
                </a>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h4 className="font-serif text-2xl font-semibold text-charcoal">
                      {plant.commonName}
                    </h4>
                    <span className="text-xs italic text-charcoal/60">{plant.botanicalName}</span>
                    <span aria-hidden="true" className="text-charcoal/35">
                      ·
                    </span>
                    <span className="text-xs font-semibold text-forest tabular-nums">
                      Qty: {plant.quantity}
                    </span>
                  </div>
                  <p className="text-sm text-charcoal/75 mt-1 leading-relaxed">
                    {plant.placementNote || plant.summary}
                  </p>
                </div>
                <a
                  href={plant.profileUrl}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(plant.profileUrl);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:text-forest transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Plant Wiki Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* 2–5. Pots, Growing Materials, Accessories, Installation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {includedOtherGroups.map((group) => (
            <div
              key={group.title}
              className="bg-soft-white rounded-[24px] border border-charcoal/8 p-6 sm:p-8 flex flex-col"
            >
              <h3 className="font-serif text-2xl font-semibold text-charcoal pb-4 border-b border-charcoal/8">
                {group.number}. {group.title}
              </h3>
              <ul className="divide-y divide-charcoal/8 mt-2">
                {group.items.map((item, idx) => (
                  <li key={`${group.number}-${idx}`} className="py-4 first:pt-3 last:pb-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-semibold text-charcoal">{item.name}</p>
                      <span className="text-xs font-medium text-forest whitespace-nowrap shrink-0">
                        {item.quantity}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-charcoal/70 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION D: GARDEN CARE AND MAINTENANCE */}
      <section
        aria-labelledby="care-guide-heading"
        className="bg-soft-white rounded-[28px] border border-charcoal/8 p-7 sm:p-12 space-y-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-charcoal/8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
              Honest Ongoing Care
            </p>
            <h2
              id="care-guide-heading"
              className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal"
            >
              Your Garden Care Guide
            </h2>
            <p className="text-sm text-charcoal/75 mt-2 leading-relaxed">
              Every living garden needs regular attention. Here is the realistic weekly rhythm for
              keeping this balcony healthy across Bengaluru’s seasons.
            </p>
          </div>

          {/* Visual Maintenance Indicator */}
          <div className="bg-ivory rounded-2xl border border-charcoal/10 p-5 min-w-[260px] sm:min-w-[300px]">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs font-semibold text-charcoal/65">
                Maintenance Difficulty
              </span>
              <span className="text-xs font-semibold text-forest">{maintenanceMeta.level}</span>
            </div>
            <div
              className="grid grid-cols-3 gap-1.5 mb-2.5"
              role="img"
              aria-label={`Maintenance level: ${maintenanceMeta.level} (${maintenanceMeta.activeSteps} of 3)`}
            >
              {[1, 2, 3].map((step) => (
                <span
                  key={step}
                  className={`h-2 rounded-full ${
                    step <= maintenanceMeta.activeSteps
                      ? step === 3
                        ? 'bg-terracotta'
                        : 'bg-forest'
                      : 'bg-charcoal/12'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-charcoal/70 leading-snug">{maintenanceMeta.descriptor}</p>
            <div className="flex items-center gap-2 text-xs font-semibold text-charcoal mt-3 pt-3 border-t border-charcoal/8">
              <Clock className="w-3.5 h-3.5 text-terracotta shrink-0" aria-hidden="true" />
              <span>Approx. {garden.careGuide.weeklyTime}</span>
            </div>
          </div>
        </div>

        {/* Care Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-forest">
              <Sun className="w-4 h-4 text-terracotta" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-charcoal">Sunlight</h3>
            </div>
            <p className="text-sm text-charcoal/75 leading-relaxed">{garden.careGuide.sunlight}</p>
          </div>

          <div className="space-y-2 md:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 text-forest">
              <Droplets className="w-4 h-4 text-forest" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-charcoal">
                Watering & Plant-Specific Needs
              </h3>
            </div>
            <p className="text-sm text-charcoal/75 leading-relaxed">{garden.careGuide.watering}</p>
            {garden.careGuide.plantSpecificCareNotes.length > 0 && (
              <ul className="mt-3 space-y-2 pt-3 border-t border-charcoal/8">
                {garden.careGuide.plantSpecificCareNotes.map((note, idx) => (
                  <li key={idx} className="text-xs sm:text-sm text-charcoal/80 leading-relaxed flex gap-2">
                    <span className="text-forest font-semibold" aria-hidden="true">
                      ·
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-2 pt-4 border-t border-charcoal/8">
            <div className="flex items-center gap-2">
              <Sprout className="w-4 h-4 text-forest" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-charcoal">Fertilizing</h3>
            </div>
            <p className="text-sm text-charcoal/75 leading-relaxed">
              {garden.careGuide.fertilizing}
            </p>
          </div>

          <div className="space-y-2 pt-4 border-t border-charcoal/8">
            <div className="flex items-center gap-2">
              <Scissors className="w-4 h-4 text-terracotta" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-charcoal">Pruning</h3>
            </div>
            <p className="text-sm text-charcoal/75 leading-relaxed">{garden.careGuide.pruning}</p>
          </div>

          <div className="space-y-2 pt-4 border-t border-charcoal/8">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-forest" aria-hidden="true" />
              <h3 className="font-serif text-2xl font-semibold text-charcoal">Cleaning</h3>
            </div>
            <p className="text-sm text-charcoal/75 leading-relaxed">{garden.careGuide.cleaning}</p>
          </div>
        </div>
      </section>

      {/* SECTION E: IS THIS GARDEN RIGHT FOR YOUR BALCONY? */}
      <section
        aria-labelledby="suitability-heading"
        className="bg-warm-beige/45 rounded-[28px] p-7 sm:p-12 space-y-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-forest uppercase mb-2">
              Is This Garden Right for Your Balcony?
            </p>
            <h2
              id="suitability-heading"
              className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal"
            >
              Made for Your Space
            </h2>
          </div>

          <a
            href={suitabilityWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-forest text-soft-white text-sm font-semibold hover:bg-forest/90 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Not Sure? Ask Our Team on WhatsApp</span>
          </a>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Maximize2,
              label: 'Recommended Balcony Size',
              value: garden.suitability.recommendedSize,
            },
            {
              icon: Sun,
              label: 'Suitable Sunlight Conditions',
              value: garden.suitability.sunlightConditions,
            },
            {
              icon: Leaf,
              label: 'Open or Covered Suitability',
              value: garden.suitability.coverSuitability,
            },
            {
              icon: Maximize2,
              label: 'Space Requirements',
              value: garden.suitability.spaceRequirements,
            },
            {
              icon: Droplets,
              label: 'Water Access Considerations',
              value: garden.suitability.waterAccess,
            },
            {
              icon: Wrench,
              label: 'Installation Requirements',
              value: garden.suitability.installationRequirements,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-soft-white rounded-2xl border border-charcoal/8 p-5 space-y-1.5"
            >
              <dt className="flex items-center gap-2 text-xs font-semibold text-forest">
                <item.icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </dt>
              <dd className="text-sm text-charcoal/80 leading-relaxed">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* SECTION F: HOW IT WORKS */}
      <section aria-labelledby="how-it-works-heading" className="space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
            How It Works
          </p>
          <h2
            id="how-it-works-heading"
            className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal"
          >
            From Empty Balcony to Green Retreat
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {howItWorksSteps.map((step) => (
            <article
              key={step.number}
              className="bg-soft-white rounded-[24px] border border-charcoal/8 overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-warm-beige/30">
                <BotanicalImage
                  src={step.image}
                  alt={step.title}
                  objectPosition={step.imagePosition}
                  className={`w-full h-full object-cover ${step.imageClass ?? ''}`}
                />
              </div>
              <div className="p-6 space-y-2 flex-1">
                <p className="text-xs font-semibold tracking-[0.12em] text-terracotta uppercase">
                  {step.number}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-charcoal">{step.title}</h3>
                <p className="text-sm text-charcoal/75 leading-relaxed">{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION G: PLANTS IN THIS GARDEN */}
      <section aria-labelledby="meet-plants-heading" className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
              Plants in This Garden
            </p>
            <h2
              id="meet-plants-heading"
              className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal"
            >
              Meet Your Plants
            </h2>
            <p className="text-sm text-charcoal/70 mt-2">
              Explore care profiles from our Plant Wiki for every species selected in this garden.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/plant-journal')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-terracotta transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Browse Full Plant Wiki</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {resolvedPlants.map((plant) => (
            <article
              key={plant.guideId}
              className="group bg-soft-white rounded-2xl border border-charcoal/8 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(37,35,31,0.06)]"
            >
              <a
                href={plant.profileUrl}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(plant.profileUrl);
                }}
                className="aspect-[4/3] overflow-hidden bg-warm-beige/30 block"
              >
                <BotanicalImage
                  src={plant.image}
                  alt={plant.commonName}
                  objectPosition={plant.imagePosition ?? 'center center'}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </a>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-charcoal/60 mb-1.5">
                  <span className="font-medium text-forest tabular-nums">
                    {plant.quantity} in garden
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{plant.difficulty}</span>
                </div>
                <h3 className="font-serif text-[22px] leading-snug font-semibold text-charcoal">
                  <a
                    href={plant.profileUrl}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(plant.profileUrl);
                    }}
                    className="hover:text-forest transition-colors"
                  >
                    {plant.commonName}
                  </a>
                </h3>
                <p className="text-xs italic text-charcoal/55 mb-2">{plant.botanicalName}</p>
                <p className="text-sm text-charcoal/75 leading-relaxed line-clamp-3 flex-1 mb-4">
                  {plant.summary}
                </p>
                <a
                  href={plant.profileUrl}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(plant.profileUrl);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:text-forest transition-colors pt-3 border-t border-charcoal/8"
                >
                  <span>Read Plant Wiki Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION H: SIMILAR GARDEN COLLECTIONS */}
      {relatedGardens.length > 0 && (
        <section aria-labelledby="similar-gardens-heading" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
                Similar Garden Collections
              </p>
              <h2
                id="similar-gardens-heading"
                className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal"
              >
                Explore More Green Spaces
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/balcony-gardens')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-terracotta transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>View All 10 Balcony Gardens</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {relatedGardens.map((item) => (
              <article
                key={item.id}
                className="group bg-soft-white rounded-[24px] border border-charcoal/8 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(37,35,31,0.06)]"
              >
                <a
                  href={`/balcony-gardens/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/balcony-gardens/${item.slug}`);
                  }}
                  className="aspect-[4/3] overflow-hidden bg-warm-beige/30 block"
                >
                  <BotanicalImage
                    src={item.mainImage}
                    alt={item.name}
                    objectPosition={item.mainImagePosition ?? 'center center'}
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${item.mainImageClass ?? ''}`}
                  />
                </a>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-charcoal/60 mb-1.5">
                    <span>{item.balconySize}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-forest font-medium">
                      {item.maintenanceDifficulty} care
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                    <a
                      href={`/balcony-gardens/${item.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/balcony-gardens/${item.slug}`);
                      }}
                      className="hover:text-forest transition-colors"
                    >
                      {item.name}
                    </a>
                  </h3>
                  <p className="text-sm text-charcoal/75 leading-relaxed line-clamp-2 flex-1 mb-5">
                    {item.shortDescription}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-charcoal/8">
                    <span className="text-base font-semibold text-charcoal tabular-nums">
                      {formatINR(item.startingPrice)}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate(`/balcony-gardens/${item.slug}`)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest text-soft-white text-xs font-semibold hover:bg-forest/90 transition-colors cursor-pointer"
                    >
                      <span>View Garden</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
