import type {
  CustomerGardenStory,
  FeaturedBalconySlide,
  HeroFeaturedSlide,
  LifestyleCollectionMeta,
  PlantGuide,
  Product,
} from '../types/store';

export const IMAGES = {
  heroLiving: '/src/assets/images/hero_botanical_living_1797274550651.jpg',
  indoorPlants: '/src/assets/images/cat_indoor_plants_1797274550120.jpg',
  balconyEscape: '/src/assets/images/banner_balcony_escape_1797274550989.jpg',
  potsPlanters: '/src/assets/images/cat_pots_planters_1797274551564.jpg',
  plantCare: '/src/assets/images/cat_plant_care_1797274552122.jpg',
  balconyBefore: '/src/assets/images/balcony_before_empty_1797274552361.jpg',
  balconyMinimalist: '/src/assets/images/balcony_minimalist_1797345897418.jpg',
  balconyJapanese: '/src/assets/images/balcony_japanese_1797345897555.jpg',
  balconyFlower: '/src/assets/images/balcony_flower_1797345898375.jpg',
  balconySucculent: '/src/assets/images/balcony_succulent_1797345899373.jpg',
  balconyHangingRailing: '/src/assets/images/balcony_hanging_railing_1797345900090.jpg',
  balconyVerticalTiered: '/src/assets/images/balcony_vertical_tiered_1797345900174.jpg',
} as const;

export const WHATSAPP_NUMBER = '917592903260';

export const HERO_COLLECTION_SLIDES: HeroFeaturedSlide[] = [
  {
    id: 'slide-balcony',
    eyebrow: 'Featured Setup',
    title: 'Signature Balcony',
    subtitle: 'Designed for urban Bengaluru homes',
    image: IMAGES.balconyEscape,
    targetPath: '/balcony-gardens',
  },
  {
    id: 'slide-indoor',
    eyebrow: 'Indoor Edit',
    title: 'Sculptural Foliage',
    subtitle: 'Paired with matte ceramic planters',
    image: IMAGES.indoorPlants,
    targetPath: '/shop/plants',
  },
  {
    id: 'slide-planters',
    eyebrow: 'Handcrafted',
    title: 'Stoneware & Clay',
    subtitle: 'Breathable pots for lasting roots',
    image: IMAGES.potsPlanters,
    targetPath: '/shop/pots-and-planters',
  },
];

export const FEATURED_BALCONY_SLIDES: FeaturedBalconySlide[] = [
  {
    id: 'balcony-escape',
    eyebrow: 'Featured Balcony Collection',
    heading: 'Your Own Little Green Escape.',
    description:
      'Transform your everyday balcony into a relaxing green space with thoughtfully selected plants and beautifully coordinated planters.',
    ctaLabel: 'Explore Balcony Gardens',
    targetPath: '/balcony-gardens',
    image: IMAGES.balconyEscape,
    imagePosition: 'center center',
  },
  {
    id: 'balcony-morning',
    eyebrow: 'Ready-Made Apartment Setup',
    heading: 'Morning Coffee Under Filtered Leaves.',
    description:
      'Layered Areca palms, fragrant trailing jasmine, and warm terracotta planters arranged to suit east-facing Bengaluru apartments.',
    ctaLabel: 'Explore Signature Balcony',
    targetPath: '/products/signature-balcony-collection',
    image: IMAGES.heroLiving,
    imagePosition: 'center center',
  },
  {
    id: 'balcony-easy',
    eyebrow: 'Minimal-Maintenance Living',
    heading: 'Calm Greenery Without Daily Upkeep.',
    description:
      'Resilient foliage, self-draining breathable pots, and airy potting mixes selected for busy working weeks and weekend travel.',
    ctaLabel: 'View Easy Green Balcony',
    targetPath: '/products/easy-green-balcony-set',
    image: IMAGES.balconyEscape,
    imagePosition: 'right center',
  },
];

export const LIFESTYLE_COLLECTIONS: LifestyleCollectionMeta[] = [
  {
    slug: 'easy-care-greenery',
    title: 'Easy-care greenery',
    subtitle: 'Forgiving plants suited to busy weekday schedules.',
    image: IMAGES.indoorPlants,
    imagePosition: 'right center',
  },
  {
    slug: 'low-light-plants',
    title: 'Low-light plants',
    subtitle: 'Thriving foliage for north-facing rooms and shaded corners.',
    image: IMAGES.heroLiving,
    imagePosition: 'center top',
  },
  {
    slug: 'sunny-balcony-plants',
    title: 'Sunny balcony plants',
    subtitle: 'Sun-loving palms and blossoms built for open Bengaluru terraces.',
    image: IMAGES.balconyEscape,
    imagePosition: 'left center',
  },
  {
    slug: 'small-space-greenery',
    title: 'Small-space greenery',
    subtitle: 'Compact planters and vertical styling for cosy balconies.',
    image: IMAGES.potsPlanters,
    imagePosition: 'center center',
  },
  {
    slug: 'relaxing-family-balconies',
    title: 'Relaxing family balconies',
    subtitle: 'Soft textures and calming setups for evening conversations.',
    image: IMAGES.balconyEscape,
    imagePosition: 'right center',
  },
  {
    slug: 'premium-statement-plants',
    title: 'Premium statement plants',
    subtitle: 'Architectural silhouettes that anchor living rooms effortlessly.',
    image: IMAGES.heroLiving,
    imagePosition: 'left center',
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-fiddle-leaf-fig',
    slug: 'fiddle-leaf-fig-ivory-planter',
    name: 'Fiddle Leaf Fig in Ivory Stoneware',
    botanicalName: 'Ficus lyrata',
    mainCategory: 'plants',
    subCategory: 'Statement Plants',
    shortDescription: 'Architectural violin-shaped foliage potted in handcrafted speckled stoneware.',
    description:
      'Grown and acclimatised for indoor Bengaluru light, this sculptural Fiddle Leaf Fig anchors bright living rooms with calm vertical presence. Arrives potted in our breathable matte ivory ceramic planter with an airy coco-perlite blend.',
    price: 2850,
    availability: 'In Stock',
    image: IMAGES.heroLiving,
    images: [
      IMAGES.heroLiving,
      IMAGES.indoorPlants,
      IMAGES.potsPlanters,
      IMAGES.plantCare,
      IMAGES.balconyEscape,
    ],
    imagePosition: 'left center',
    featured: true,
    bestseller: true,
    lifestyleTags: ['premium-statement-plants'],
    dimensions: 'Height 95–110 cm · 10-inch planter',
    variants: [
      { id: 'v-ivory-10', label: 'Ivory Stoneware (10")', priceDelta: 0 },
      { id: 'v-terracotta-10', label: 'Raw Terracotta (10")', priceDelta: -250 },
      { id: 'v-teak-stand', label: 'With Teak Stand', priceDelta: 950 },
    ],
    care: {
      sunlight: 'Bright, filtered indirect light near an east or south window.',
      watering: 'Every 7–9 days once the top 2 inches of soil feel dry.',
      soil: 'Well-draining indoor potting mix with cocopeat and perlite.',
      difficulty: 'Moderate',
      petFriendly: false,
    },
    createdAt: '2026-10-12T09:00:00.000Z',
  },
  {
    id: 'prod-monstera-deliciosa',
    slug: 'monstera-deliciosa-ceramic',
    name: 'Monstera Deliciosa',
    botanicalName: 'Monstera deliciosa',
    mainCategory: 'plants',
    subCategory: 'Indoor Plants',
    shortDescription: 'Lush split tropical leaves that bring relaxed warmth to apartment corners.',
    description:
      'A quintessential indoor companion for Bengaluru homes. Our mature Monstera specimens feature natural leaf fenestrations and settle comfortably into bright-to-medium rooms with minimal fuss.',
    price: 1650,
    availability: 'In Stock',
    image: IMAGES.indoorPlants,
    images: [
      IMAGES.indoorPlants,
      IMAGES.heroLiving,
      IMAGES.potsPlanters,
      IMAGES.plantCare,
      IMAGES.balconyEscape,
    ],
    imagePosition: 'left center',
    imageClass: 'scale-[1.42] origin-left',
    featured: true,
    bestseller: true,
    lifestyleTags: ['easy-care-greenery', 'premium-statement-plants', 'low-light-plants'],
    dimensions: 'Height 55–65 cm · 8-inch planter',
    variants: [
      { id: 'v-matte-ivory', label: 'Matte Ivory Ceramic (8")', priceDelta: 0 },
      { id: 'v-sage-ceramic', label: 'Sage Glazed Ceramic (8")', priceDelta: 150 },
    ],
    care: {
      sunlight: 'Bright to medium indirect daylight; avoid harsh midday sun.',
      watering: 'Once a week; allow topsoil to dry partially between waterings.',
      soil: 'Chunky, aerated aroid mix with bark, cocopeat, and vermicompost.',
      difficulty: 'Easy',
      petFriendly: false,
    },
    createdAt: '2026-10-14T09:00:00.000Z',
  },
  {
    id: 'prod-zz-plant-sage',
    slug: 'zz-plant-sage-ceramic',
    name: 'Zanzibar Gem (ZZ Plant)',
    botanicalName: 'Zamioculcas zamiifolia',
    mainCategory: 'plants',
    subCategory: 'Low-maintenance Plants',
    shortDescription: 'Glossy architectural fronds that thrive in low light and infrequent watering.',
    description:
      'Ideal for working professionals and shaded apartment hallways. The ZZ plant stores water in its underground rhizomes, staying vibrant and structured even through two-week work trips.',
    price: 1290,
    availability: 'In Stock',
    image: IMAGES.indoorPlants,
    images: [
      IMAGES.indoorPlants,
      IMAGES.potsPlanters,
      IMAGES.heroLiving,
      IMAGES.plantCare,
    ],
    imagePosition: 'right center',
    imageClass: 'scale-[1.42] origin-right',
    featured: true,
    bestseller: true,
    lifestyleTags: ['easy-care-greenery', 'low-light-plants', 'small-space-greenery'],
    dimensions: 'Height 45–55 cm · 7-inch planter',
    variants: [
      { id: 'v-sage-7', label: 'Sage Ceramic (7")', priceDelta: 0 },
      { id: 'v-ivory-7', label: 'Ivory Ceramic (7")', priceDelta: 0 },
    ],
    care: {
      sunlight: 'Low to bright indirect indoor light.',
      watering: 'Every 14–18 days; err on the drier side.',
      soil: 'Fast-draining potting mix with LECA drainage base.',
      difficulty: 'Beginner Friendly',
      petFriendly: false,
    },
    createdAt: '2026-10-15T09:00:00.000Z',
  },
  {
    id: 'prod-areca-balcony-palm',
    slug: 'areca-palm-terracotta-balcony',
    name: 'Bengaluru Areca Palm',
    botanicalName: 'Dypsis lutescens',
    mainCategory: 'plants',
    subCategory: 'Balcony Plants',
    shortDescription: 'Graceful feathery fronds that soften balcony railings and filter harsh light.',
    description:
      'Our nursery-acclimatised Areca Palm creates instant privacy and gentle tropical movement on apartment balconies. Potted in a hand-finished breathable terracotta planter.',
    price: 2150,
    availability: 'In Stock',
    image: IMAGES.balconyEscape,
    images: [
      IMAGES.balconyEscape,
      IMAGES.potsPlanters,
      IMAGES.heroLiving,
      IMAGES.plantCare,
      IMAGES.indoorPlants,
    ],
    imagePosition: 'center center',
    featured: true,
    bestseller: true,
    lifestyleTags: ['sunny-balcony-plants', 'relaxing-family-balconies', 'premium-statement-plants'],
    dimensions: 'Height 120–140 cm · 12-inch terracotta pot',
    variants: [
      { id: 'v-terra-12', label: 'Raw Terracotta (12")', priceDelta: 0 },
      { id: 'v-self-water-12', label: 'Matte Sand Self-Watering (12")', priceDelta: 450 },
    ],
    care: {
      sunlight: 'Filtered morning sun or bright semi-shaded balcony.',
      watering: '2–3 times a week in summer; twice weekly in monsoon/winter.',
      soil: 'Moisture-retentive yet well-aerated organic potting mix.',
      difficulty: 'Easy',
      petFriendly: true,
    },
    createdAt: '2026-10-18T09:00:00.000Z',
  },
  {
    id: 'prod-star-jasmine-balcony',
    slug: 'fragrant-star-jasmine-planter',
    name: 'Fragrant Star Jasmine',
    botanicalName: 'Trachelospermum jasminoides',
    mainCategory: 'plants',
    subCategory: 'Flowering Plants',
    shortDescription: 'Delicate ivory evening blooms with a soft natural fragrance for sunny ledges.',
    description:
      'Loved across Bengaluru balconies for its generous white blossoms and gentle twilight scent. Supplied trained on a neat natural stake in a sturdy handcrafted terracotta pot.',
    price: 1180,
    availability: 'In Stock',
    image: IMAGES.balconyEscape,
    images: [
      IMAGES.balconyEscape,
      IMAGES.potsPlanters,
      IMAGES.plantCare,
      IMAGES.heroLiving,
    ],
    imagePosition: 'left bottom',
    featured: false,
    bestseller: true,
    lifestyleTags: ['sunny-balcony-plants', 'relaxing-family-balconies'],
    dimensions: 'Height 55–65 cm · 8-inch terracotta pot',
    variants: [
      { id: 'v-terra-8', label: 'Terracotta Planter (8")', priceDelta: 0 },
      { id: 'v-ceramic-8', label: 'Fluted Ivory Ceramic (8")', priceDelta: 320 },
    ],
    care: {
      sunlight: '3–5 hours of direct morning or gentle afternoon sunlight.',
      watering: 'Every 2–3 days keeping soil lightly moist during flowering.',
      soil: 'Nutrient-rich potting mix supplemented with vermicompost.',
      difficulty: 'Easy',
      petFriendly: true,
    },
    createdAt: '2026-10-20T09:00:00.000Z',
  },
  {
    id: 'prod-trailing-golden-pothos',
    slug: 'trailing-pothos-terracotta',
    name: 'Trailing Golden Pothos',
    botanicalName: 'Epipremnum aureum',
    mainCategory: 'plants',
    subCategory: 'Low-maintenance Plants',
    shortDescription: 'Cascading heart-shaped vines suited for shelves, consoles, and balcony walls.',
    description:
      'Effortless indoor greenery that adapts gracefully to almost any Bengaluru apartment corner. Lush trailing stems arrive pre-potted in a smooth terracotta bowl.',
    price: 890,
    availability: 'In Stock',
    image: IMAGES.heroLiving,
    images: [
      IMAGES.heroLiving,
      IMAGES.potsPlanters,
      IMAGES.indoorPlants,
      IMAGES.plantCare,
    ],
    imagePosition: '60% 72%',
    imageClass: 'scale-[1.5] origin-[62%_75%]',
    featured: false,
    bestseller: true,
    lifestyleTags: ['easy-care-greenery', 'low-light-plants', 'small-space-greenery'],
    dimensions: 'Trail length 45–60 cm · 6-inch pot',
    variants: [
      { id: 'v-terra-6', label: 'Smooth Terracotta (6")', priceDelta: 0 },
      { id: 'v-forest-6', label: 'Forest Glazed Ceramic (6")', priceDelta: 180 },
    ],
    care: {
      sunlight: 'Low to bright indirect light.',
      watering: 'Every 6–8 days when topsoil feels dry.',
      soil: 'Light cocopeat-rich indoor potting blend.',
      difficulty: 'Beginner Friendly',
      petFriendly: false,
    },
    createdAt: '2026-10-21T09:00:00.000Z',
  },
  {
    id: 'prod-green-corner-kit',
    slug: 'green-corner-balcony-kit',
    name: 'Green Corner',
    mainCategory: 'balcony-collections',
    subCategory: 'Green Corner',
    shortDescription: 'A curated 4-plant botanical corner for compact 25–40 sq. ft. apartment balconies.',
    description:
      'Designed for narrow urban balconies and studio apartments. Includes one mid-height palm or statement foliage plant, three coordinated companion plants in matte ceramic and terracotta planters, protective drainage saucers, and custom sunlight placement.',
    price: 7400,
    availability: 'Made to Order',
    image: IMAGES.heroLiving,
    images: [
      IMAGES.heroLiving,
      IMAGES.balconyEscape,
      IMAGES.potsPlanters,
      IMAGES.plantCare,
      IMAGES.balconyBefore,
    ],
    imagePosition: 'center center',
    featured: true,
    bestseller: false,
    lifestyleTags: ['small-space-greenery', 'easy-care-greenery'],
    dimensions: 'Fits balconies 25–40 sq. ft. · 4 potted plants + stand',
    variants: [
      { id: 'v-shaded', label: 'For Shaded / Indirect Light', priceDelta: 0 },
      { id: 'v-sunny', label: 'For Sunny / Direct Light', priceDelta: 0 },
    ],
    care: {
      sunlight: 'Tailored to your apartment balcony orientation during consultation.',
      watering: 'Simple twice-weekly routine with printed IDEN care guide.',
      soil: 'Custom lightweight balcony soil mix with LECA drainage.',
      difficulty: 'Beginner Friendly',
      petFriendly: true,
    },
    createdAt: '2026-10-22T09:00:00.000Z',
  },
  {
    id: 'prod-easy-green-balcony',
    slug: 'easy-green-balcony-set',
    name: 'Easy Green Balcony',
    mainCategory: 'balcony-collections',
    subCategory: 'Easy Green Balcony',
    shortDescription: '7 low-maintenance plants and coordinated planters tailored for busy professionals.',
    description:
      'Built for effortless calm across medium-sized Bengaluru balconies (40–70 sq. ft.). Combines drought-tolerant sculptural foliage, breathable terracotta and self-watering planters, a wooden tiered plant bench, and full doorstep setup.',
    price: 14800,
    availability: 'Made to Order',
    image: IMAGES.balconyEscape,
    images: [
      IMAGES.balconyEscape,
      IMAGES.heroLiving,
      IMAGES.potsPlanters,
      IMAGES.plantCare,
      IMAGES.balconyBefore,
    ],
    imagePosition: 'left center',
    featured: true,
    bestseller: false,
    lifestyleTags: ['easy-care-greenery', 'relaxing-family-balconies', 'sunny-balcony-plants'],
    dimensions: 'Fits balconies 40–70 sq. ft. · 7 potted plants + teak bench',
    variants: [
      { id: 'v-standard', label: 'Standard Setup (7 Plants)', priceDelta: 0 },
      { id: 'v-with-deck', label: 'With Natural Wooden Deck Tiles', priceDelta: 6500 },
    ],
    createdAt: '2026-10-23T09:00:00.000Z',
  },
  {
    id: 'prod-signature-balcony',
    slug: 'signature-balcony-collection',
    name: 'Signature Balcony',
    mainCategory: 'balcony-collections',
    subCategory: 'Signature Balcony',
    shortDescription: 'Our flagship layered green retreat with 12 curated plants, wall ledges, and warm lighting.',
    description:
      'Turns an everyday 60–110 sq. ft. balcony into your favourite room in the apartment. Includes 12 sunlight-matched plants across tall palms, fragrant bloomers, and cascading wall foliage, handcrafted ceramic and terracotta pots, floating wooden shelves, and complete installation by our Bengaluru team.',
    price: 26500,
    availability: 'Made to Order',
    image: IMAGES.balconyEscape,
    images: [
      IMAGES.balconyEscape,
      IMAGES.heroLiving,
      IMAGES.potsPlanters,
      IMAGES.plantCare,
      IMAGES.balconyBefore,
    ],
    imagePosition: 'center center',
    featured: true,
    bestseller: true,
    lifestyleTags: ['relaxing-family-balconies', 'sunny-balcony-plants', 'premium-statement-plants'],
    dimensions: 'Fits balconies 60–110 sq. ft. · 12 plants + wall styling',
    variants: [
      { id: 'v-signature-base', label: 'Complete Botanical Styling', priceDelta: 0 },
      { id: 'v-signature-lounge', label: 'With Teak Lounge Chair & Decking', priceDelta: 14500 },
    ],
    createdAt: '2026-10-24T09:00:00.000Z',
  },
  {
    id: 'prod-complete-transformation',
    slug: 'complete-balcony-transformation',
    name: 'Complete Balcony Transformation',
    mainCategory: 'balcony-collections',
    subCategory: 'Complete Balcony Transformation',
    shortDescription: 'Bespoke end-to-end balcony design, decking, seating, planters, and botanical installation.',
    description:
      'For new homeowners and large family terraces (100+ sq. ft.) seeking a fully realised outdoor living room. Includes on-site sunlight assessment in Bengaluru, custom layout proposal, interlocking wood decking, bespoke planter palette, 16–22 mature plants, ambient lanterns, and seasonal care handover.',
    price: 48000,
    availability: 'Made to Order',
    image: IMAGES.balconyEscape,
    images: [
      IMAGES.balconyEscape,
      IMAGES.balconyBefore,
      IMAGES.heroLiving,
      IMAGES.potsPlanters,
      IMAGES.plantCare,
    ],
    imagePosition: 'right center',
    featured: true,
    bestseller: false,
    lifestyleTags: ['relaxing-family-balconies', 'premium-statement-plants'],
    dimensions: 'Custom fit 100+ sq. ft. · On-site consultation included',
    variants: [
      { id: 'v-balcony-100', label: 'Large Balcony (100–160 sq. ft.)', priceDelta: 0 },
      { id: 'v-terrace-200', label: 'Open Terrace (160–250 sq. ft.)', priceDelta: 18000 },
    ],
    createdAt: '2026-10-25T09:00:00.000Z',
  },
  {
    id: 'prod-fluted-ceramic-planter',
    slug: 'fluted-ivory-ceramic-planter',
    name: 'Fluted Ivory Ceramic Planter',
    mainCategory: 'pots-and-planters',
    subCategory: 'Ceramic Pots',
    shortDescription: 'Kiln-fired matte cream ceramic pot with delicate architectural fluting and drainage hole.',
    description:
      'Crafted in warm stoneware clay with a tactile satin glaze that pairs naturally with both lush indoor foliage and warm wood interiors. Includes a fitted drip saucer.',
    price: 1150,
    availability: 'In Stock',
    image: IMAGES.potsPlanters,
    images: [
      IMAGES.potsPlanters,
      IMAGES.heroLiving,
      IMAGES.indoorPlants,
      IMAGES.plantCare,
    ],
    imagePosition: 'left center',
    imageClass: 'scale-[1.55] origin-[18%_62%]',
    featured: true,
    bestseller: true,
    lifestyleTags: ['small-space-greenery', 'premium-statement-plants'],
    dimensions: 'Diameter 18 cm × Height 17 cm',
    variants: [
      { id: 'v-6in', label: '6-inch Tabletop', priceDelta: 0 },
      { id: 'v-8in', label: '8-inch Medium', priceDelta: 420 },
      { id: 'v-10in', label: '10-inch Floor', priceDelta: 980 },
    ],
    createdAt: '2026-10-26T09:00:00.000Z',
  },
  {
    id: 'prod-raw-terracotta-planter',
    slug: 'handcrafted-raw-terracotta-pot',
    name: 'Handcrafted Raw Terracotta Pot',
    mainCategory: 'pots-and-planters',
    subCategory: 'Terracotta Pots',
    shortDescription: 'Porous unglazed clay pot that breathes naturally to keep roots healthy in humid weather.',
    description:
      'Wheel-thrown by local artisans in unglazed natural clay. Its gentle porosity prevents overwatering during Bengaluru monsoons and develops a soft organic patina over time.',
    price: 680,
    availability: 'In Stock',
    image: IMAGES.potsPlanters,
    images: [
      IMAGES.potsPlanters,
      IMAGES.balconyEscape,
      IMAGES.heroLiving,
      IMAGES.plantCare,
    ],
    imagePosition: 'center center',
    imageClass: 'scale-[1.5] origin-[48%_60%]',
    featured: false,
    bestseller: false,
    lifestyleTags: ['sunny-balcony-plants', 'easy-care-greenery'],
    dimensions: 'Diameter 20 cm × Height 19 cm',
    variants: [
      { id: 'v-terra-s', label: '7-inch Classic', priceDelta: 0 },
      { id: 'v-terra-m', label: '10-inch Balcony', priceDelta: 340 },
    ],
    createdAt: '2026-10-27T09:00:00.000Z',
  },
  {
    id: 'prod-forest-glazed-planter',
    slug: 'forest-glazed-decorative-planter',
    name: 'Forest Glazed Decorative Planter',
    mainCategory: 'pots-and-planters',
    subCategory: 'Decorative Planters',
    shortDescription: 'Deep botanical green kiln-glazed stoneware vessel with softly rounded silhouette.',
    description:
      'An understated statement planter finished in rich Forest Green reactive glaze. Designed for indoor consoles, dining sideboards, and sheltered balcony ledges.',
    price: 1380,
    availability: 'Limited Stock',
    image: IMAGES.potsPlanters,
    images: [
      IMAGES.potsPlanters,
      IMAGES.indoorPlants,
      IMAGES.heroLiving,
      IMAGES.plantCare,
    ],
    imagePosition: 'right center',
    imageClass: 'scale-[1.45] origin-[82%_55%]',
    featured: false,
    bestseller: false,
    lifestyleTags: ['premium-statement-plants', 'small-space-greenery'],
    dimensions: 'Diameter 21 cm × Height 20 cm',
    variants: [
      { id: 'v-forest-8', label: '8-inch Standard', priceDelta: 0 },
      { id: 'v-forest-self', label: 'Self-Watering Insert Included', priceDelta: 290 },
    ],
    createdAt: '2026-10-28T09:00:00.000Z',
  },
  {
    id: 'prod-self-watering-planter',
    slug: 'self-watering-stoneware-planter',
    name: 'Self-Watering Matte Planter',
    mainCategory: 'pots-and-planters',
    subCategory: 'Self-watering Pots',
    shortDescription: 'Clean minimalist planter with hidden cotton-wick reservoir for up to 12 days of moisture.',
    description:
      'Engineered for frequent travellers and busy weekdays. The concealed sub-irrigation chamber lets roots draw steady moisture upward without soggy topsoil.',
    price: 1490,
    availability: 'In Stock',
    image: IMAGES.indoorPlants,
    images: [
      IMAGES.indoorPlants,
      IMAGES.potsPlanters,
      IMAGES.heroLiving,
      IMAGES.plantCare,
    ],
    imagePosition: 'center bottom',
    featured: false,
    bestseller: false,
    lifestyleTags: ['easy-care-greenery', 'small-space-greenery'],
    dimensions: 'Diameter 20 cm × Height 21 cm',
    variants: [
      { id: 'v-sw-ivory', label: 'Warm Ivory (8")', priceDelta: 0 },
      { id: 'v-sw-sage', label: 'Sage Green (8")', priceDelta: 0 },
    ],
    createdAt: '2026-10-29T09:00:00.000Z',
  },
  {
    id: 'prod-organic-potting-mix',
    slug: 'iden-aerated-potting-mix',
    name: 'IDEN Aerated Potting Mix',
    mainCategory: 'plant-care',
    subCategory: 'Potting Mix',
    shortDescription: 'Balanced indoor & balcony blend of aged cocopeat, vermicompost, perlite, and neem cake.',
    description:
      'Formulated specifically for potted urban plants in Bengaluru. Lightweight enough for high-rise balconies while keeping roots aerated, nourished, and protected from fungal compaction.',
    price: 490,
    availability: 'In Stock',
    image: IMAGES.plantCare,
    images: [
      IMAGES.plantCare,
      IMAGES.indoorPlants,
      IMAGES.potsPlanters,
      IMAGES.balconyEscape,
    ],
    imagePosition: 'left center',
    imageClass: 'scale-[1.45] origin-[20%_62%]',
    featured: true,
    bestseller: true,
    lifestyleTags: ['easy-care-greenery'],
    dimensions: '5 kg resealable kraft pouch',
    variants: [
      { id: 'v-mix-5kg', label: '5 kg Pouch', priceDelta: 0 },
      { id: 'v-mix-10kg', label: '10 kg Balcony Pack', priceDelta: 390 },
    ],
    createdAt: '2026-10-30T09:00:00.000Z',
  },
  {
    id: 'prod-washed-cocopeat-blocks',
    slug: 'washed-organic-cocopeat-blocks',
    name: 'Low-EC Washed Cocopeat Blocks',
    mainCategory: 'plant-care',
    subCategory: 'Cocopeat',
    shortDescription: 'Triple-washed compressed coconut coir bricks for airy moisture retention.',
    description:
      'Sustainably sourced and buffered to remove excess salts. Simply hydrate each 1 kg brick with warm water to yield up to 14 litres of fluffy, root-friendly growing medium.',
    price: 360,
    availability: 'In Stock',
    image: IMAGES.plantCare,
    images: [
      IMAGES.plantCare,
      IMAGES.potsPlanters,
      IMAGES.indoorPlants,
      IMAGES.heroLiving,
    ],
    imagePosition: 'center center',
    imageClass: 'scale-[1.48] origin-[48%_52%]',
    featured: false,
    bestseller: false,
    lifestyleTags: ['easy-care-greenery', 'small-space-greenery'],
    dimensions: 'Pack of 3 bricks (3 kg total)',
    variants: [
      { id: 'v-coco-3', label: 'Pack of 3 Bricks', priceDelta: 0 },
      { id: 'v-coco-6', label: 'Pack of 6 Bricks', priceDelta: 290 },
    ],
    createdAt: '2026-11-01T09:00:00.000Z',
  },
  {
    id: 'prod-expanded-clay-balls',
    slug: 'expanded-clay-balls-leca',
    name: 'Expanded Clay Balls (LECA)',
    mainCategory: 'plant-care',
    subCategory: 'Clay Balls',
    shortDescription: 'Kiln-baked porous terracotta pebbles for clean pot drainage and soil aeration.',
    description:
      'Line the base of ceramic planters to prevent waterlogged roots or mix directly into heavy potting soils for superior oxygen flow. Reusable, pH-neutral, and odour-free.',
    price: 420,
    availability: 'In Stock',
    image: IMAGES.plantCare,
    images: [
      IMAGES.plantCare,
      IMAGES.potsPlanters,
      IMAGES.indoorPlants,
      IMAGES.balconyEscape,
    ],
    imagePosition: 'center bottom',
    imageClass: 'scale-[1.6] origin-[58%_78%]',
    featured: false,
    bestseller: false,
    lifestyleTags: ['easy-care-greenery'],
    dimensions: '2 kg natural kraft bag',
    variants: [
      { id: 'v-leca-2kg', label: '2 kg Bag', priceDelta: 0 },
      { id: 'v-leca-5kg', label: '5 kg Studio Bag', priceDelta: 480 },
    ],
    createdAt: '2026-11-02T09:00:00.000Z',
  },
  {
    id: 'prod-brass-mister-pruner-set',
    slug: 'brass-mister-and-pruning-set',
    name: 'Brushed Brass Mister & Pruning Shears',
    mainCategory: 'plant-care',
    subCategory: 'Accessories',
    shortDescription: 'Fine-mist solid brass sprayer paired with walnut-handle precision leaf shears.',
    description:
      'Thoughtful everyday plant-care tools built to be left out on a shelf rather than hidden in a cupboard. Ideal for gentle humidity misting on ferns and crisp foliage trimming.',
    price: 1850,
    availability: 'In Stock',
    image: IMAGES.plantCare,
    images: [
      IMAGES.plantCare,
      IMAGES.heroLiving,
      IMAGES.indoorPlants,
      IMAGES.potsPlanters,
    ],
    imagePosition: 'right center',
    imageClass: 'scale-[1.48] origin-[82%_62%]',
    featured: false,
    bestseller: false,
    lifestyleTags: ['premium-statement-plants', 'small-space-greenery'],
    dimensions: '300 ml mister · 18 cm steel shears',
    variants: [
      { id: 'v-set', label: 'Complete Duo Set', priceDelta: 0 },
      { id: 'v-mister-only', label: 'Brass Mister Only', priceDelta: -750 },
    ],
    createdAt: '2026-11-03T09:00:00.000Z',
  },
];

export const INITIAL_PLANT_GUIDES: PlantGuide[] = [
  {
    id: 'guide-monstera',
    slug: 'monstera-deliciosa-care-guide',
    title: 'Caring for Monstera Deliciosa Indoors',
    commonName: 'Monstera Deliciosa',
    botanicalName: 'Monstera deliciosa',
    summary:
      'How to encourage healthy leaf splits, prevent yellowing, and position Monstera in Bengaluru apartments.',
    sunlight:
      'Bright, indirect daylight works best—place 4 to 6 feet from an east- or west-facing window. Direct harsh midday sun can scorch leaves, while very dim corners slow fenestration.',
    watering:
      'Water thoroughly every 7 to 10 days when the top 2 inches of soil feel dry to the touch. Always empty excess water from the saucer after 10 minutes.',
    soil:
      'Use an airy, chunky potting blend combining cocopeat, perlite, aged bark, and vermicompost so roots breathe freely.',
    humidityAndClimate:
      'Thrives naturally in Bengaluru’s 55–70% humidity. Wipe dust off large leaves monthly with a damp cotton cloth so foliage photosynthesises cleanly.',
    bengaluruTip:
      'During the cooler December–January mornings and monsoon weeks, stretch watering intervals by 3–4 days to keep roots crisp and rot-free.',
    difficulty: 'Easy',
    readTime: '4 min read',
    image: IMAGES.indoorPlants,
    imagePosition: 'left center',
    relatedProductSlugs: ['monstera-deliciosa-ceramic', 'iden-aerated-potting-mix'],
    updatedAt: '2026-11-01T10:00:00.000Z',
  },
  {
    id: 'guide-fiddle-leaf',
    slug: 'fiddle-leaf-fig-apartment-guide',
    title: 'Helping a Fiddle Leaf Fig Settle at Home',
    commonName: 'Fiddle Leaf Fig',
    botanicalName: 'Ficus lyrata',
    summary:
      'Simple sunlight positioning, steady watering cues, and leaf-care routines that keep Fiddle Leaf Figs thriving.',
    sunlight:
      'Consistency matters most. Give it bright, steady indirect light near a large window or sliding balcony door, and rotate the pot a quarter-turn every fortnight for balanced upright growth.',
    watering:
      'Check moisture two inches deep before watering. Water deeply until a light trickle reaches the saucer, typically once every 7–9 days.',
    soil:
      'A breathable indoor blend layered over a 1-inch bed of expanded clay balls (LECA) prevents moisture pooling around delicate feeder roots.',
    humidityAndClimate:
      'Keep away from direct AC vents. Gentle ambient airflow from an open balcony door strengthens the trunk naturally.',
    bengaluruTip:
      'Avoid moving your Fiddle Leaf Fig frequently after delivery—give it 2–3 calm weeks in one bright spot to acclimatise.',
    difficulty: 'Moderate',
    readTime: '5 min read',
    image: IMAGES.heroLiving,
    imagePosition: 'left center',
    relatedProductSlugs: ['fiddle-leaf-fig-ivory-planter', 'expanded-clay-balls-leca'],
    updatedAt: '2026-11-04T10:00:00.000Z',
  },
  {
    id: 'guide-balcony-sunlight',
    slug: 'choosing-plants-for-bengaluru-balconies',
    title: 'Choosing Plants by Balcony Sunlight Direction',
    botanicalName: 'Bengaluru Balcony Guide',
    summary:
      'A practical map to matching East, West, North, and South apartment balconies with resilient greenery.',
    sunlight:
      'East-facing balconies enjoy gentle morning sun ideal for palms, jasmine, and herbs. West-facing spaces face warm afternoon glare and suit hardy bougainvillea, snake plants, and terracotta pots.',
    watering:
      'Sunny west/south balconies dry faster (every 2–3 days in March–May), whereas sheltered north balconies often need watering only twice a week.',
    soil:
      'High-rise balconies benefit from lightweight cocopeat-enriched potting mixes that hold steady moisture without adding heavy weight to planters.',
    humidityAndClimate:
      'Group taller palms at the windward corner to shelter delicate ferns and flowering planters behind a natural micro-climate.',
    bengaluruTip:
      'Porous raw terracotta pots naturally cool roots during Bengaluru’s warm March–April afternoons while draining swiftly during heavy October showers.',
    difficulty: 'Beginner Friendly',
    readTime: '5 min read',
    image: IMAGES.balconyEscape,
    imagePosition: 'center center',
    relatedProductSlugs: ['signature-balcony-collection', 'areca-palm-terracotta-balcony'],
    updatedAt: '2026-11-08T10:00:00.000Z',
  },
  {
    id: 'guide-soil-drainage',
    slug: 'potting-mix-cocopeat-leca-basics',
    title: 'Understanding Potting Mix, Cocopeat & Clay Balls',
    botanicalName: 'Soil & Root Health',
    summary:
      'Why dense garden red soil fails indoors—and how an airy three-part blend makes plant care effortless.',
    sunlight:
      'Lighter, fast-draining soil matters even more in shaded rooms where water evaporates slowly.',
    watering:
      'Properly aerated potting mix absorbs water evenly instead of channelling down the sides of the pot, making weekly watering predictable.',
    soil:
      'Start with a 1-inch layer of expanded clay balls (LECA), fill with balanced cocopeat + vermicompost + perlite potting mix, and top-dress lightly every 4 months.',
    humidityAndClimate:
      'Washed low-EC cocopeat keeps roots gently hydrated during dry winter breezes while preventing compact crusting.',
    bengaluruTip:
      'Skip heavy local red mud for apartment pots—it turns brick-hard in dry weather and waterlogs roots during Bengaluru rains.',
    difficulty: 'Beginner Friendly',
    readTime: '3 min read',
    image: IMAGES.plantCare,
    imagePosition: 'center center',
    relatedProductSlugs: ['iden-aerated-potting-mix', 'washed-organic-cocopeat-blocks', 'expanded-clay-balls-leca'],
    updatedAt: '2026-11-10T10:00:00.000Z',
  },
  {
    id: 'guide-areca-palm',
    slug: 'areca-palm-balcony-care-guide',
    title: 'Growing Lush Areca Palms on Apartment Balconies',
    commonName: 'Areca Palm',
    botanicalName: 'Dypsis lutescens',
    summary:
      'Soft feathery privacy palms that filter bright sunlight and cool warm balcony walls effortlessly.',
    sunlight:
      'Bright filtered daylight or gentle morning sun. Harsh unshaded afternoon west sun can bleach fronds pale yellow.',
    watering:
      'Water 2–3 times weekly in warm Bengaluru summers when the top inch dries; cut back to twice weekly in monsoon and winter.',
    soil:
      'Aerated organic potting mix with cocopeat, vermicompost, and a bottom layer of expanded clay balls for brisk drainage.',
    humidityAndClimate:
      'Thrives in breezy semi-covered balconies. Rinse dust off fronds monthly with a soft spray to keep foliage vibrant.',
    bengaluruTip:
      'Trim only completely dried brown tips with clean shears—never pull green stalks by hand.',
    difficulty: 'Easy',
    readTime: '4 min read',
    image: IMAGES.balconyEscape,
    imagePosition: 'center center',
    relatedProductSlugs: ['areca-palm-terracotta-balcony'],
    updatedAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'guide-snake-plant',
    slug: 'snake-plant-sansevieria-care-guide',
    title: 'Snake Plant Care for Minimalist Homes & Balconies',
    commonName: 'Snake Plant',
    botanicalName: 'Dracaena trifasciata',
    summary:
      'Upright architectural blades prized for clean silhouettes, wind tolerance, and forgiving watering rhythms.',
    sunlight:
      'Adapts smoothly from shaded north balconies to bright morning sun; grows strongest with 2–3 hours of filtered light.',
    watering:
      'Water sparingly every 12–16 days only after soil dries completely through. Overwatering is its only real vulnerability.',
    soil:
      'Fast-draining gritty blend with coarse perlite, river sand, and porous terracotta drainage.',
    humidityAndClimate:
      'Handles high-rise breezes and warm dry afternoons without drooping or browning at the margins.',
    bengaluruTip:
      'Keep sheltered from driving monsoon rain if potted outdoors so standing water never collects in the leaf rosette.',
    difficulty: 'Beginner Friendly',
    readTime: '3 min read',
    image: IMAGES.balconyMinimalist,
    imagePosition: 'left center',
    relatedProductSlugs: ['zz-plant-sage-ceramic'],
    updatedAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'guide-zz-plant',
    slug: 'zz-plant-zamioculcas-care-guide',
    title: 'Zanzibar Gem (ZZ Plant) Low-Light Care Guide',
    commonName: 'Zanzibar Gem (ZZ Plant)',
    botanicalName: 'Zamioculcas zamiifolia',
    summary:
      'Glossy dark-green fronds with water-storing rhizomes tailored for shaded balconies and busy schedules.',
    sunlight:
      'Thrives in low to medium indirect light; keep out of direct midday sun to preserve deep emerald foliage.',
    watering:
      'Water once every 14–18 days after the potting mix has dried thoroughly.',
    soil:
      'Chunky, fast-draining potting mix over LECA clay balls to protect fleshy underground rhizomes.',
    humidityAndClimate:
      'Comfortable in normal apartment air and shaded verandas with minimal leaf drop.',
    bengaluruTip:
      'During rainy October and November weeks, wait an extra week between waterings.',
    difficulty: 'Beginner Friendly',
    readTime: '3 min read',
    image: IMAGES.indoorPlants,
    imagePosition: 'right center',
    relatedProductSlugs: ['zz-plant-sage-ceramic'],
    updatedAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'guide-golden-pothos',
    slug: 'golden-pothos-trailing-care-guide',
    title: 'Golden Pothos Trailing & Railing Care Guide',
    commonName: 'Golden Pothos',
    botanicalName: 'Epipremnum aureum',
    summary:
      'Lush heart-shaped cascading vines that soften balcony railings, hanging baskets, and vertical planters.',
    sunlight:
      'Bright indirect daylight or dappled morning sun keeps variegation bright without scorching leaves.',
    watering:
      'Water every 4–6 days on breezy balconies when the top inch feels dry; slightly less often in shaded spots.',
    soil:
      'Lightweight cocopeat-enriched organic mix that retains even moisture without weighing down hanging or railing pots.',
    humidityAndClimate:
      'Loves gentle airflow and occasional light misting during dry March–April afternoons.',
    bengaluruTip:
      'Pinch trailing tips just below a leaf node every few months to encourage fuller cascading curtains.',
    difficulty: 'Beginner Friendly',
    readTime: '3 min read',
    image: IMAGES.heroLiving,
    imagePosition: '60% 72%',
    relatedProductSlugs: ['trailing-pothos-terracotta'],
    updatedAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'guide-star-jasmine',
    slug: 'star-jasmine-flowering-care-guide',
    title: 'Star Jasmine Flowering & Trellis Care Guide',
    commonName: 'Fragrant Star Jasmine',
    botanicalName: 'Trachelospermum jasminoides',
    summary:
      'Evergreen climbing vines producing fragrant ivory pinwheel blossoms across sunny Bengaluru balconies.',
    sunlight:
      'Requires 3–5 hours of direct morning or gentle afternoon sunlight for generous flowering flushes.',
    watering:
      'Water every 2–3 days during warm blooming months so soil stays lightly moist but never soggy.',
    soil:
      'Nutrient-rich aerated potting blend amended with vermicompost and neem cake.',
    humidityAndClimate:
      'Enjoys open airflow along railings and trellises; fragrant blooms open strongest at dusk.',
    bengaluruTip:
      'Feed monthly with organic vermicompost or bloom tea from February through September for continuous buds.',
    difficulty: 'Easy',
    readTime: '4 min read',
    image: IMAGES.balconyFlower,
    imagePosition: 'center center',
    relatedProductSlugs: ['fragrant-star-jasmine-planter'],
    updatedAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'guide-philodendron',
    slug: 'heartleaf-philodendron-care-guide',
    title: 'Heartleaf Philodendron Care for Shaded & Layered Spaces',
    commonName: 'Heartleaf Philodendron',
    botanicalName: 'Philodendron hederaceum',
    summary:
      'Velvety deep-green cascading foliage ideal for tropical clusters, vertical wall pockets, and hanging pots.',
    sunlight:
      'Medium to bright indirect light under covered balconies; avoid harsh direct afternoon glare.',
    watering:
      'Water every 5–7 days once the top inch dries; leaves droop gently as a clear cue when thirsty.',
    soil:
      'Chunky aroid mix with cocopeat, perlite, and fine pine bark.',
    humidityAndClimate:
      'Pairs naturally alongside palms and ferns in layered micro-climates.',
    bengaluruTip:
      'Wipe foliage gently after dusty winds to keep its satiny leaf sheen crisp.',
    difficulty: 'Easy',
    readTime: '3 min read',
    image: IMAGES.balconyVerticalTiered,
    imagePosition: 'left top',
    relatedProductSlugs: ['monstera-deliciosa-ceramic'],
    updatedAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'guide-boston-fern',
    slug: 'boston-fern-hanging-balcony-guide',
    title: 'Boston Fern Humidity & Hanging Basket Guide',
    commonName: 'Boston Fern',
    botanicalName: 'Nephrolepis exaltata',
    summary:
      'Arching feathery green fronds that add soft movement to shaded hanging planters and vertical panels.',
    sunlight:
      'Dappled morning light or bright indirect shade—harsh sun dries fronds quickly.',
    watering:
      'Keep potting mix consistently lightly damp (typically every 2–3 days in warm weather) with clean drainage below.',
    soil:
      'Moisture-retentive cocopeat and vermicompost blend with fine perlite so roots never suffocate.',
    humidityAndClimate:
      'Appreciates light misting in dry months and sheltered positioning away from hot dry gusts.',
    bengaluruTip:
      'Snip away older tan fronds right at the base every fortnight so fresh bright green arches take centre stage.',
    difficulty: 'Moderate',
    readTime: '4 min read',
    image: IMAGES.balconyHangingRailing,
    imagePosition: 'center top',
    relatedProductSlugs: ['brass-mister-and-pruning-set'],
    updatedAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'guide-ficus-bonsai',
    slug: 'ficus-microcarpa-bonsai-care-guide',
    title: 'Ficus Microcarpa Bonsai Care for Balcony Sanctuaries',
    commonName: 'Ficus Microcarpa Bonsai',
    botanicalName: 'Ficus microcarpa',
    summary:
      'Sculpted woody trunk and dense miniature canopy crafted for serene Japanese-inspired balcony retreats.',
    sunlight:
      'Bright filtered light with 2–3 hours of gentle morning sun keeps internodes compact and foliage dense.',
    watering:
      'Check shallow bonsai soil daily—water thoroughly whenever the surface feels slightly dry (often every 2 days in summer).',
    soil:
      'Structured fast-draining bonsai substrate with pumice, fine lava grit, and organic compost.',
    humidityAndClimate:
      'Enjoys steady airflow and a pebble humidity tray below the ceramic basin during dry heat.',
    bengaluruTip:
      'Pinch back vigorous new shoots to 2–3 leaves every 4–6 weeks during active growth to maintain its balanced silhouette.',
    difficulty: 'Moderate',
    readTime: '5 min read',
    image: IMAGES.balconyJapanese,
    imagePosition: 'left center',
    relatedProductSlugs: ['brass-mister-and-pruning-set'],
    updatedAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'guide-clumping-bamboo',
    slug: 'golden-clumping-bamboo-balcony-guide',
    title: 'Non-Invasive Clumping Bamboo for Balcony Screening',
    commonName: 'Clumping Balcony Bamboo',
    botanicalName: 'Bambusa multiplex',
    summary:
      'Slender architectural canes and whispering leaves that bring calm privacy to Japanese and modern balconies.',
    sunlight:
      'Bright indirect light to 4 hours of gentle sun; thrives on east, north-east, and lightly shaded south balconies.',
    watering:
      'Water deeply 3 times a week in warm weather so trough soil remains lightly moist without waterlogging.',
    soil:
      'Rich aerated loam-free balcony mix with vermicompost, cocopeat, and coarse drainage base.',
    humidityAndClimate:
      'Naturally resilient to breeze; sweep fallen dry leaves weekly for a neat minimalist look.',
    bengaluruTip:
      'Feed with balanced organic compost every 6–8 weeks during spring and monsoon to keep culms lush green.',
    difficulty: 'Easy',
    readTime: '4 min read',
    image: IMAGES.balconyJapanese,
    imagePosition: 'right center',
    relatedProductSlugs: ['iden-aerated-potting-mix'],
    updatedAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'guide-bougainvillea',
    slug: 'dwarf-bougainvillea-balcony-guide',
    title: 'Dwarf Bougainvillea Sun & Blooming Guide',
    commonName: 'Dwarf Bougainvillea',
    botanicalName: 'Bougainvillea spectabilis',
    summary:
      'Sun-drenched papery magenta and blush bracts that turn open apartment balconies into lively floral retreats.',
    sunlight:
      'Needs 5+ hours of direct unobstructed sun daily for heavy flowering—ideal for open south and west balconies.',
    watering:
      'Water deeply every 3–4 days, letting the top 2 inches dry completely between waterings to stimulate flower cycles.',
    soil:
      'Well-draining gritty potting blend in breathable terracotta pots.',
    humidityAndClimate:
      'Loves Bengaluru heat and breezes; blooms strongest from November through May.',
    bengaluruTip:
      'Light tip pruning after each bloom flush keeps growth compact and triggers fresh colour bursts.',
    difficulty: 'Easy',
    readTime: '4 min read',
    image: IMAGES.balconyFlower,
    imagePosition: 'left top',
    relatedProductSlugs: ['fragrant-star-jasmine-planter'],
    updatedAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'guide-ixora',
    slug: 'ixora-coccinea-balcony-flower-guide',
    title: 'Dwarf Ixora Year-Round Balcony Bloom Guide',
    commonName: 'Dwarf Ixora',
    botanicalName: 'Ixora coccinea',
    summary:
      'Compact glossy evergreen shrub crowned with warm coral and tangerine flower clusters across sunny months.',
    sunlight:
      '4–6 hours of bright direct morning or filtered afternoon sun.',
    watering:
      'Water every 2–3 days in summer; maintain even light moisture without soggy saucers.',
    soil:
      'Slightly acidic organic potting mix enriched with cocopeat and aged leaf mould.',
    humidityAndClimate:
      'Flourishes in Bengaluru’s warm days and mild nights.',
    bengaluruTip:
      'Deadhead spent clusters cleanly above the nearest leaf pair to encourage continuous re-blooming.',
    difficulty: 'Easy',
    readTime: '3 min read',
    image: IMAGES.balconyFlower,
    imagePosition: 'left bottom',
    relatedProductSlugs: ['fragrant-star-jasmine-planter'],
    updatedAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'guide-succulents-cacti',
    slug: 'jade-echeveria-cacti-balcony-guide',
    title: 'Jade, Echeveria & Columnar Cacti Sunny Balcony Guide',
    commonName: 'Jade & Sculptural Succulents',
    botanicalName: 'Crassula ovata · Echeveria · Cereus',
    summary:
      'Architectural desert silhouettes paired with porous clay bowls and mineral river pebbles for sunny ledges.',
    sunlight:
      '4–6 hours of bright direct sun (morning or crisp filtered afternoon light); protect rosettes from driving monsoon downpours.',
    watering:
      'Deep soak only every 10–14 days once soil is bone dry all the way down—less frequently during monsoon humidity.',
    soil:
      'High-grit cactus & succulent substrate (coarse perlite, pumice, river sand, minimal organic matter) topped with pebbles.',
    humidityAndClimate:
      'Needs brisk air circulation and unglazed breathable terracotta or drainage-holed stoneware.',
    bengaluruTip:
      'Move shallow Echeveria bowls slightly inward under the balcony overhang during heavy October monsoon spells.',
    difficulty: 'Easy',
    readTime: '4 min read',
    image: IMAGES.balconySucculent,
    imagePosition: 'center center',
    relatedProductSlugs: ['expanded-clay-balls-leca'],
    updatedAt: '2026-11-12T10:00:00.000Z',
  },
];

export const CUSTOMER_GARDENS: CustomerGardenStory[] = [
  {
    id: 'story-indiranagar',
    title: 'East-Facing Morning Sanctuary',
    locality: 'Indiranagar, Bengaluru',
    balconySpec: '65 sq. ft. · Signature Balcony Setup',
    residentName: 'Meera & Karthik Nair',
    residentRole: 'Product Designer & Architect',
    quote:
      'Our balcony sat empty for a year after moving in because we didn’t know which plants would survive our schedules. IDEN measured the light, brought every planter pre-potted, and left us with a calm routine that takes ten minutes a week.',
    outcome: 'Bare tiled ledge transformed into a 12-plant coffee corner in one afternoon.',
    image: IMAGES.balconyEscape,
    imagePosition: 'center center',
  },
  {
    id: 'story-whitefield',
    title: 'Warm Minimalist Living Room',
    locality: 'Whitefield, Bengaluru',
    balconySpec: 'Bright Corner · Indoor Statement Edit',
    residentName: 'Ananya Deshmukh',
    residentRole: 'Engineering Lead',
    quote:
      'What stood out was how cohesive the stoneware planters and teak stand felt with our home. Nothing looked cluttered or overly nursery-like—and the care guide made it genuinely simple to keep every leaf healthy.',
    outcome: 'Coordinated indoor greenery paired with breathable ceramic planters and care notes.',
    image: IMAGES.heroLiving,
    imagePosition: 'center center',
  },
  {
    id: 'story-koramangala',
    title: 'Low-Maintenance Family Nook',
    locality: 'Koramangala, Bengaluru',
    balconySpec: '48 sq. ft. · Easy Green Balcony',
    residentName: 'Rohan & Priya Menon',
    residentRole: 'New Homeowners',
    quote:
      'We wanted a soft green space where our parents and daughter could spend evenings without anyone worrying about complicated gardening. Everything arrived healthy, neatly arranged, and effortless to maintain.',
    outcome: 'Shaded family balcony styled with resilient foliage and self-draining terracotta.',
    image: IMAGES.indoorPlants,
    imagePosition: 'center center',
  },
];

export const INSTAGRAM_GALLERY = [
  {
    id: 'ig-1',
    image: IMAGES.heroLiving,
    imagePosition: 'left center',
    caption: 'Morning light across a Fiddle Leaf Fig and trailing pothos on natural teak.',
    tag: 'Indoor Styling · Indiranagar',
    linkedPath: '/products/fiddle-leaf-fig-ivory-planter',
  },
  {
    id: 'ig-2',
    image: IMAGES.balconyEscape,
    imagePosition: 'center center',
    caption: 'Golden hour on an east-facing Bengaluru balcony with Areca palms and jasmine.',
    tag: 'Signature Balcony',
    linkedPath: '/balcony-gardens',
  },
  {
    id: 'ig-3',
    image: IMAGES.potsPlanters,
    imagePosition: 'center center',
    caption: 'Fluted matte cream stoneware, raw terracotta, and forest glaze—fired for breathable roots.',
    tag: 'Pots & Planters',
    linkedPath: '/shop/pots-and-planters',
  },
  {
    id: 'ig-4',
    image: IMAGES.plantCare,
    imagePosition: 'center center',
    caption: 'Sunday repotting ritual: aerated potting mix, washed cocopeat, and LECA clay balls.',
    tag: 'Plant Care Essentials',
    linkedPath: '/shop/plant-care',
  },
  {
    id: 'ig-5',
    image: IMAGES.indoorPlants,
    imagePosition: 'center center',
    caption: 'Two calm apartment favourites—Monstera Deliciosa paired beside a resilient ZZ Plant.',
    tag: 'Green Favourites',
    linkedPath: '/shop/plants',
  },
  {
    id: 'ig-6',
    image: IMAGES.balconyEscape,
    imagePosition: 'right center',
    caption: 'Layered wall foliage and natural deck tiles turning unused concrete into an evening retreat.',
    tag: 'Balcony Transformation',
    linkedPath: '/balcony-gardens',
  },
];
