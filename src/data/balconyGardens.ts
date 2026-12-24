import type { BalconyGarden } from '../types/store';
import { IMAGES } from './catalog';

export const INITIAL_BALCONY_GARDENS: BalconyGarden[] = [
  {
    id: 'bg-minimalist',
    slug: 'minimalist-balcony-garden',
    name: 'Minimalist Balcony Garden',
    categoryLabel: 'Architectural Greenery',
    shortDescription:
      'A clean and elegant garden with carefully selected greenery, neutral planters, and uncluttered breathing room.',
    startingPrice: 12900,
    balconySize: '35–65 sq. ft.',
    plantCount: 5,
    sunlightRequirement: 'Bright Indirect to Morning Sun (2–4 hrs)',
    maintenanceDifficulty: 'Easy',
    availability: 'Made to Order',
    status: 'Published',
    mainImage: IMAGES.balconyMinimalist,
    mainImagePosition: 'center center',
    galleryImages: [
      IMAGES.balconyMinimalist,
      IMAGES.potsPlanters,
      IMAGES.indoorPlants,
      IMAGES.plantCare,
      IMAGES.heroLiving,
    ],
    packageOptions: [
      { id: 'pkg-min-standard', label: 'Complete Minimalist Setup (5 Plants)', priceDelta: 0 },
      { id: 'pkg-min-teak-stool', label: 'With Teak Coffee Stool & Drip Trays', priceDelta: 3400 },
    ],
    about: {
      appearance:
        'Crisp architectural foliage set against warm travertine, matte ivory stoneware, and raw terracotta cylinders. Every pot is spaced intentionally so the balcony floor remains open, sunlit, and calm.',
      inspiration:
        'Inspired by modern Indian minimalism and Scandinavian courtyard restraint—letting two or three sculptural leaf silhouettes speak louder than crowded plant rows.',
      arrangement:
        'A tall upright Snake Plant anchors the windward wall, paired beside a mid-height Ficus in speckled ivory ceramic, with a soft trailing Pothos softening the lower corner edge.',
      specialHighlight:
        'Coordinated matte glazes and porous terracotta saucers create a gallery-like finish with zero visual clutter or mismatched plastic nursery pots.',
      suitableHomes:
        'Ideal for contemporary apartments, design-forward working professionals, and homeowners who want greenery that extends their living room aesthetic outdoors.',
    },
    plantAllocations: [
      {
        guideId: 'guide-snake-plant',
        quantity: 2,
        placementNote: 'Upright architectural anchors along the sheltered side wall',
      },
      {
        guideId: 'guide-fiddle-leaf',
        quantity: 1,
        placementNote: 'Central sculptural focal plant in matte ivory stoneware',
      },
      {
        guideId: 'guide-golden-pothos',
        quantity: 1,
        placementNote: 'Low textured terracotta bowl for soft cascading movement',
      },
      {
        guideId: 'guide-zz-plant',
        quantity: 1,
        placementNote: 'Shaded inner-door corner companion',
      },
    ],
    potsAndPlanters: [
      {
        name: 'Handcrafted Raw Terracotta Cylinders (10" & 8")',
        quantity: '3 planters',
        description: 'Breathable unglazed clay pots with matching kiln-fired drip saucers.',
      },
      {
        name: 'Speckled Matte Ivory Stoneware Pot (10")',
        quantity: '1 planter',
        description: 'Architectural stoneware centerpiece with clean drainage hole and cork pad.',
      },
      {
        name: 'Textured Sand Ceramic Bowl (8")',
        quantity: '1 planter',
        description: 'Low rounded vessel crafted for trailing foliage along the balcony edge.',
      },
    ],
    growingMaterials: [
      {
        name: 'IDEN Aerated Indoor-Balcony Potting Mix',
        quantity: '25 kg',
        description: 'Lightweight blend of washed cocopeat, perlite, aged bark, and vermicompost.',
      },
      {
        name: 'Expanded Clay Balls (LECA)',
        quantity: '4 kg',
        description: 'Drainage base layer inside every planter to prevent root waterlogging.',
      },
    ],
    accessories: [
      {
        name: 'Protective Terracotta & Felt Floor Pads',
        quantity: '5 sets',
        description: 'Prevents water rings and scratches on marble, tile, or travertine floors.',
      },
      {
        name: 'Printed Minimalist Care Card',
        quantity: '1 guide',
        description: 'Species-by-species watering and light placement map for your balcony.',
      },
    ],
    installationAndSetup: [
      {
        name: 'Pre-Potting & Nursery Acclimatisation',
        quantity: 'Included',
        description: 'All plants arrive cleanly potted in Bengaluru with zero soil mess at home.',
      },
      {
        name: 'Doorstep Delivery & Spatial Placement',
        quantity: '2–3 hrs on-site',
        description: 'Our studio team positions each planter to suit your light angles and cleans up completely.',
      },
    ],
    careGuide: {
      sunlight:
        'Performs best with 2–4 hours of gentle morning sun or bright filtered daylight. Avoid unshaded harsh west afternoon glare on the Ficus and Pothos.',
      watering:
        'Because this garden mixes drought-tolerant rhizome plants with tropical foliage, avoid watering every pot on the exact same day.',
      plantSpecificCareNotes: [
        'Snake Plants & ZZ Plant: Water only once every 12–16 days after soil dries completely.',
        'Fiddle Leaf Fig: Water deeply every 7–9 days once the top 2 inches feel dry.',
        'Golden Pothos: Water every 5–6 days in warm weather when the top inch feels dry.',
      ],
      fertilizing:
        'Top-dress with a handful of organic vermicompost once every 8 weeks from February to October.',
      pruning:
        'Trim trailing Pothos tips every 2–3 months to keep lines crisp; remove any dry lower leaves cleanly.',
      cleaning:
        'Wipe broad Ficus and Snake Plant blades with a damp cotton cloth every 2–3 weeks and sweep fallen leaves.',
      weeklyTime: '15–20 minutes per week',
    },
    suitability: {
      recommendedSize: '35–65 sq. ft. (compact to medium rectangular balconies)',
      sunlightConditions: 'East-facing morning sun or bright north/south indirect daylight',
      coverSuitability: 'Best on covered or semi-covered balconies that shield foliage from heavy rainstorms',
      spaceRequirements: 'Clear floor strip of at least 1.5 ft along one side wall with open seating room opposite',
      waterAccess: 'A standard 1.5–2 L watering can is sufficient; no dedicated balcony tap required',
      installationRequirements: 'No wall drilling required; elevator or stairwell access for ceramic planters',
    },
    relatedGardenSlugs: ['corner-garden', 'japanese-balcony-garden', 'tiered-garden'],
    createdAt: '2026-11-15T09:00:00.000Z',
    updatedAt: '2026-11-15T09:00:00.000Z',
  },
  {
    id: 'bg-tropical',
    slug: 'tropical-balcony-garden',
    name: 'Tropical Balcony Garden',
    categoryLabel: 'Layered Foliage Retreat',
    shortDescription:
      'A lush green escape inspired by tropical landscapes, with bold foliage, feathery palms, and layered depth.',
    startingPrice: 24500,
    balconySize: '50–95 sq. ft.',
    plantCount: 10,
    sunlightRequirement: 'Filtered Morning Sun to Bright Shade',
    maintenanceDifficulty: 'Moderate',
    availability: 'Made to Order',
    status: 'Published',
    mainImage: IMAGES.balconyEscape,
    mainImagePosition: 'center center',
    galleryImages: [
      IMAGES.balconyEscape,
      IMAGES.indoorPlants,
      IMAGES.potsPlanters,
      IMAGES.plantCare,
      IMAGES.heroLiving,
    ],
    packageOptions: [
      { id: 'pkg-trop-standard', label: 'Complete Tropical Retreat (10 Plants)', priceDelta: 0 },
      { id: 'pkg-trop-deck', label: 'With Interlocking Teak Deck Tiles', priceDelta: 7800 },
    ],
    about: {
      appearance:
        'A rich, enveloping canopy of feathery Areca palms, fenestrated Monstera leaves, velvety Philodendrons, and cascading Pothos arranged in overlapping heights to soften concrete walls and railings.',
      inspiration:
        'Drawn from Bengaluru’s heritage garden bungalows and tropical resort courtyards—creating a cooler, shaded micro-climate right outside your living room.',
      arrangement:
        'Tall Areca Palms form a breezy privacy backdrop along the outer edge, mid-tier Monstera and Philodendron fill the middle plane, and trailing Pothos and ferns cascade along side ledges.',
      specialHighlight:
        'Grouping tropical species together naturally raises local ambient humidity around the leaves, helping palms and aroids look fresher through dry months.',
      suitableHomes:
        'Perfect for families, coffee-lovers, and apartment residents seeking privacy from neighbouring towers and a calming resort atmosphere.',
    },
    plantAllocations: [
      {
        guideId: 'guide-areca-palm',
        quantity: 3,
        placementNote: 'Tall privacy canopy along balcony corners and outer railing',
      },
      {
        guideId: 'guide-monstera',
        quantity: 2,
        placementNote: 'Bold split-leaf mid-tier anchors in shaded bright spots',
      },
      {
        guideId: 'guide-philodendron',
        quantity: 2,
        placementNote: 'Lush mid-to-low velvety clusters softening planter bases',
      },
      {
        guideId: 'guide-golden-pothos',
        quantity: 2,
        placementNote: 'Trailing edge vines adding layered vertical flow',
      },
      {
        guideId: 'guide-boston-fern',
        quantity: 1,
        placementNote: 'Sheltered shaded accent adding fine feathery contrast',
      },
    ],
    potsAndPlanters: [
      {
        name: 'Hand-Finished Raw Terracotta Planters (12" & 10")',
        quantity: '6 planters',
        description: 'Porous clay pots that keep palm and aroid roots cool in warm afternoon air.',
      },
      {
        name: 'Matte Sand & Forest Glazed Ceramic Pots (8")',
        quantity: '4 planters',
        description: 'Coordinated stoneware planters for Monstera, Philodendron, and trailing accents.',
      },
    ],
    growingMaterials: [
      {
        name: 'Chunky Tropical Aroid & Palm Potting Mix',
        quantity: '50 kg',
        description: 'Cocopeat, aged bark chips, vermicompost, perlite, and neem cake.',
      },
      {
        name: 'Expanded Clay Balls (LECA) Drainage Base',
        quantity: '8 kg',
        description: 'Ensures rapid drainage during Bengaluru monsoon showers.',
      },
    ],
    accessories: [
      {
        name: 'Teak Plant Risers & Heavy-Duty Drip Saucers',
        quantity: '2 risers + 10 saucers',
        description: 'Elevates select planters for layered depth and clean balcony drainage.',
      },
      {
        name: 'Brushed Brass Foliage Mister',
        quantity: '1 mister',
        description: 'For gentle humidity misting on ferns and Monstera during dry weeks.',
      },
    ],
    installationAndSetup: [
      {
        name: 'Light & Wind Mapping Prior to Delivery',
        quantity: 'Included',
        description: 'We verify your balcony’s sun exposure so palms shelter delicate fronds from gusts.',
      },
      {
        name: 'Full Potted Delivery, Staging & Cleanup',
        quantity: '3–4 hrs on-site',
        description: 'Complete arrangement of all 10 potted plants, risers, and care orientation.',
      },
    ],
    careGuide: {
      sunlight:
        'Thrives in filtered morning sun or bright semi-shade. Avoid exposing Monstera and ferns to harsh direct afternoon western sun.',
      watering:
        'Different layers dry at different speeds—palms and ferns drink more often than deep-potted aroids.',
      plantSpecificCareNotes: [
        'Areca Palms & Boston Fern: Water every 2–3 days in summer so soil stays lightly moist without standing saucer water.',
        'Monstera & Philodendron: Water every 6–8 days once the top 2 inches feel dry.',
        'Golden Pothos: Water every 4–6 days depending on balcony breeze.',
      ],
      fertilizing:
        'Feed with diluted organic seaweed or vermicompost tea once a month during active spring and monsoon growth.',
      pruning:
        'Snip older yellowing fronds or brown palm tips every 2–3 weeks with clean pruning shears.',
      cleaning:
        'Wipe broad Monstera leaves monthly and rinse saucer trays occasionally so drainage stays clear.',
      weeklyTime: '30–40 minutes per week',
    },
    suitability: {
      recommendedSize: '50–95 sq. ft. (medium to spacious apartment balconies)',
      sunlightConditions: 'East-facing, north-east, or bright filtered south balconies',
      coverSuitability: 'Covered or semi-covered balconies preferred to protect broad leaves from hail or harsh glare',
      spaceRequirements: 'Allows perimeter layering while leaving room for 1–2 lounge chairs',
      waterAccess: 'Nearby balcony tap or 5 L watering can recommended for efficient watering',
      installationRequirements: 'Floor-standing arrangement; optional wall hooks only if adding hanging upgrades',
    },
    relatedGardenSlugs: ['tiered-garden', 'vertical-balcony-garden', 'flower-balcony-garden'],
    createdAt: '2026-11-15T09:05:00.000Z',
    updatedAt: '2026-11-15T09:05:00.000Z',
  },
  {
    id: 'bg-japanese',
    slug: 'japanese-balcony-garden',
    name: 'Japanese Balcony Garden',
    categoryLabel: 'Zen Sanctuary',
    shortDescription:
      'A peaceful and balanced green space inspired by Japanese aesthetics with bonsai, bamboo, and natural stone.',
    startingPrice: 28900,
    balconySize: '45–80 sq. ft.',
    plantCount: 6,
    sunlightRequirement: 'Filtered Morning Sun & Gentle Shade',
    maintenanceDifficulty: 'Advanced',
    availability: 'Made to Order',
    status: 'Published',
    mainImage: IMAGES.balconyJapanese,
    mainImagePosition: 'center center',
    galleryImages: [
      IMAGES.balconyJapanese,
      IMAGES.potsPlanters,
      IMAGES.plantCare,
      IMAGES.balconyMinimalist,
      IMAGES.balconyBefore,
    ],
    packageOptions: [
      { id: 'pkg-jp-standard', label: 'Complete Zen Sanctuary (6 Plants + Pebble Bed)', priceDelta: 0 },
      { id: 'pkg-jp-slats', label: 'With Cedar Privacy Slats & Low Deck', priceDelta: 9500 },
    ],
    about: {
      appearance:
        'A serene composition of sculpted woody bonsai, slender whispering bamboo in matte charcoal stoneware, delicate fern accents, and smooth grey river pebbles bordered by warm cedar wood.',
      inspiration:
        'Rooted in wabi-sabi and Japanese tsubo-niwa courtyard design—prioritising asymmetry, negative space, and quiet textures over dense abundance.',
      arrangement:
        'A mature Ficus Microcarpa bonsai rests on a low handcrafted cedar plinth as the contemplative focal point, framed by tall clumping bamboo on one side and a pebble ground plane below.',
      specialHighlight:
        'Combines living sculpture with tactile natural elements—stone, cedar timber, and unglazed stoneware—creating an intentional tea or meditation corner.',
      suitableHomes:
        'Suited to calm, reflective homes, study-adjacent balconies, and plant enthusiasts who enjoy mindful hands-on care.',
    },
    plantAllocations: [
      {
        guideId: 'guide-ficus-bonsai',
        quantity: 1,
        placementNote: 'Hero sculptural centerpiece elevated on low cedar wood plinth',
      },
      {
        guideId: 'guide-clumping-bamboo',
        quantity: 2,
        placementNote: 'Slender privacy screen planted in matte charcoal rectangular trough',
      },
      {
        guideId: 'guide-boston-fern',
        quantity: 1,
        placementNote: 'Soft woodland ground-level accent beside the bamboo trough',
      },
      {
        guideId: 'guide-snake-plant',
        quantity: 1,
        placementNote: 'Clean architectural companion in dark stoneware',
      },
      {
        guideId: 'guide-zz-plant',
        quantity: 1,
        placementNote: 'Quiet shaded entry accent balancing the composition',
      },
    ],
    potsAndPlanters: [
      {
        name: 'Shallow Ceramic Bonsai Basin (12")',
        quantity: '1 basin',
        description: 'Wide low-profile stoneware tray with mesh drainage ports for healthy bonsai roots.',
      },
      {
        name: 'Matte Charcoal Fibre-Stone Trough (32")',
        quantity: '1 trough',
        description: 'Minimalist architectural trough engineered for clumping balcony bamboo.',
      },
      {
        name: 'Hand-Thrown Neutral Stoneware Accent Pots',
        quantity: '3 planters',
        description: 'Earth-toned ceramic vessels harmonising with timber and stone.',
      },
    ],
    growingMaterials: [
      {
        name: 'Structured Bonsai Gritty Substrate',
        quantity: '6 kg',
        description: 'Pumice, lava grit, and compost blend for fine bonsai feeder roots.',
      },
      {
        name: 'Aerated Organic Balcony Mix & LECA Base',
        quantity: '30 kg',
        description: 'Balanced lightweight soil for bamboo trough and companion plants.',
      },
    ],
    accessories: [
      {
        name: 'Low Handcrafted Cedar Bonsai Plinth',
        quantity: '1 plinth',
        description: 'Weather-sealed timber display bench elevating the bonsai above the stone bed.',
      },
      {
        name: 'Washed Natural River Pebbles & Geotextile Mat',
        quantity: '40 kg + liner',
        description: 'Creates the dry-stream stone border while protecting apartment floor waterproofing.',
      },
      {
        name: 'Precision Bonsai Shears & Ceramic Watering Can',
        quantity: '1 set',
        description: 'Long-spout can for gentle root watering without disturbing moss or pebbles.',
      },
    ],
    installationAndSetup: [
      {
        name: 'Geotextile Floor Protection & Stone Laying',
        quantity: 'Included',
        description: 'Breathable under-mat keeps pebbles clean and allows effortless floor drainage.',
      },
      {
        name: 'Artisanal Placement & Bonsai Care Walkthrough',
        quantity: '4 hrs on-site',
        description: 'Includes hands-on orientation covering bonsai watering cues and pinch-pruning.',
      },
    ],
    careGuide: {
      sunlight:
        'Needs bright filtered light with 2–3 hours of soft morning sun. Shield the bonsai and fern from scorching afternoon west heat.',
      watering:
        'Shallow bonsai trays dry much faster than deep bamboo troughs or rhizome plants—check each group separately.',
      plantSpecificCareNotes: [
        'Ficus Bonsai: Check daily; water gently every 1–2 days in warm weather whenever surface soil feels dry.',
        'Clumping Bamboo & Fern: Water 3 times weekly to keep trough soil lightly moist.',
        'Snake Plant & ZZ Plant: Water sparingly every 12–16 days.',
      ],
      fertilizing:
        'Apply gentle liquid bonsai feed every 3–4 weeks from March to October; compost bamboo every 6–8 weeks.',
      pruning:
        'Pinch new bonsai shoots back to 2–3 leaves every 4–6 weeks; trim dry bamboo canes cleanly at the base.',
      cleaning:
        'Sweep stray bamboo leaves off the river pebbles weekly and mist bonsai moss gently in dry afternoons.',
      weeklyTime: '45–60 minutes per week',
    },
    suitability: {
      recommendedSize: '45–80 sq. ft. (rectangular or square sheltered balconies)',
      sunlightConditions: 'East or north-east facing balconies with gentle morning light',
      coverSuitability: 'Covered or semi-covered balcony strongly recommended for bonsai protection',
      spaceRequirements: 'Flat tiled floor with unobstructed drainage outlet beneath the pebble border',
      waterAccess: 'Nearby tap or dedicated watering can; daily quick check for bonsai during March–May',
      installationRequirements: 'Non-destructive floor installation; optional privacy slat screen uses clamp brackets',
    },
    relatedGardenSlugs: ['minimalist-balcony-garden', 'corner-garden', 'tropical-balcony-garden'],
    createdAt: '2026-11-15T09:10:00.000Z',
    updatedAt: '2026-11-15T09:10:00.000Z',
  },
  {
    id: 'bg-flower',
    slug: 'flower-balcony-garden',
    name: 'Flower Balcony Garden',
    categoryLabel: 'Blooming Sanctuary',
    shortDescription:
      'A vibrant sunlit balcony filled with fragrant star jasmine, bougainvillea, ixora, and cheerful seasonal colour.',
    startingPrice: 18500,
    balconySize: '45–85 sq. ft.',
    plantCount: 9,
    sunlightRequirement: 'Direct Sunlight (4–6+ hrs daily)',
    maintenanceDifficulty: 'Moderate',
    availability: 'Made to Order',
    status: 'Published',
    mainImage: IMAGES.balconyFlower,
    mainImagePosition: 'center center',
    galleryImages: [
      IMAGES.balconyFlower,
      IMAGES.potsPlanters,
      IMAGES.balconyEscape,
      IMAGES.plantCare,
      IMAGES.balconyBefore,
    ],
    packageOptions: [
      { id: 'pkg-flw-standard', label: 'Complete Flowering Balcony (9 Plants)', priceDelta: 0 },
      { id: 'pkg-flw-bench', label: 'With Low Wooden Display Bench', priceDelta: 4200 },
    ],
    about: {
      appearance:
        'A joyful, sun-drenched tapestry of magenta bougainvillea, fragrant ivory star jasmine, coral ixora clusters, and lush green foliage anchors housed in hand-fired terracotta and cream ceramic planters.',
      inspiration:
        'Inspired by classic Bengaluru garden verandas where twilight jasmine fragrance and year-round bougainvillea blooms greet every morning coffee.',
      arrangement:
        'Sun-hungry bougainvillea and star jasmine stand closest to the outer railing where rays are strongest, stepped down into compact ixora blooms and backed by heat-tolerant palms for softness.',
      specialHighlight:
        'Carefully staggered flowering cycles ensure colour across Bengaluru’s sunny winter, warm spring, and post-monsoon seasons—not just a one-week nursery display.',
      suitableHomes:
        'Best for sunny south- or west-facing apartments, families who love natural fragrance, and homeowners drawn to warm expressive colour.',
    },
    plantAllocations: [
      {
        guideId: 'guide-bougainvillea',
        quantity: 2,
        placementNote: 'Sunniest outer railing positions for prolific colourful bracts',
      },
      {
        guideId: 'guide-star-jasmine',
        quantity: 2,
        placementNote: 'Trained upright near seating for fragrant evening blossoms',
      },
      {
        guideId: 'guide-ixora',
        quantity: 3,
        placementNote: 'Mid-and-front warm coral clusters in stoneware and terracotta',
      },
      {
        guideId: 'guide-areca-palm',
        quantity: 1,
        placementNote: 'Soft green backdrop framing the floral palette',
      },
      {
        guideId: 'guide-golden-pothos',
        quantity: 1,
        placementNote: 'Shaded lower nook beneath taller planters',
      },
    ],
    potsAndPlanters: [
      {
        name: 'Handcrafted Wide-Belly Terracotta Urns (12" & 10")',
        quantity: '5 planters',
        description: 'Breathable clay planters ideal for sun-loving flowering root systems.',
      },
      {
        name: 'Fluted Cream & Sand Ceramic Planters (8")',
        quantity: '4 planters',
        description: 'Warm neutral vessels that let bright flower hues shine naturally.',
      },
    ],
    growingMaterials: [
      {
        name: 'Nutrient-Rich Flowering Balcony Mix',
        quantity: '45 kg',
        description: 'Aerated blend enriched with aged vermicompost, bone-free organic bloom meal, and perlite.',
      },
      {
        name: 'LECA Drainage Layer',
        quantity: '7 kg',
        description: 'Keeps heavy bloomers freely draining during monsoon weeks.',
      },
    ],
    accessories: [
      {
        name: 'Natural Bamboo Climbing Stakes & Jute Ties',
        quantity: '4 stakes',
        description: 'Supports Star Jasmine and Bougainvillea branches cleanly without tangling.',
      },
      {
        name: 'Wrought-Iron Planter Stand & Terracotta Saucers',
        quantity: '1 stand + 9 saucers',
        description: 'Elevates the hero Bougainvillea urn to catch full morning sunlight.',
      },
    ],
    installationAndSetup: [
      {
        name: 'Sun-Angle Positioning & Trellis Training',
        quantity: 'Included',
        description: 'Each flowering pot is aligned to maximize direct sun hours for consistent buds.',
      },
      {
        name: 'Doorstep Delivery, Arrangement & Seasonal Calendar',
        quantity: '3 hrs on-site',
        description: 'Includes a Bengaluru seasonal feeding & deadheading calendar.',
      },
    ],
    careGuide: {
      sunlight:
        'Requires at least 4–6 hours of direct sunlight daily. Flowering tapers noticeably in deep shade.',
      watering:
        'Flowering plants on sunny balconies have contrasting moisture needs—do not drench Bougainvillea as often as Jasmine.',
      plantSpecificCareNotes: [
        'Star Jasmine & Dwarf Ixora: Water every 2–3 days in warm weather to keep buds plump.',
        'Dwarf Bougainvillea: Allow top 2 inches to dry thoroughly between waterings (every 3–4 days) to trigger heavier blooms.',
        'Areca Palm & Pothos: Water 2–3 times weekly in shaded inner corners.',
      ],
      fertilizing:
        'Feed monthly with organic vermicompost and potassium-rich bloom feed from October through May.',
      pruning:
        'Deadhead faded Ixora clusters weekly and lightly trim Bougainvillea tips after each major bloom cycle.',
      cleaning:
        'Sweep fallen petals twice a week to keep balcony tiles tidy and clear of drain clogs.',
      weeklyTime: '35–45 minutes per week',
    },
    suitability: {
      recommendedSize: '45–85 sq. ft. with unobstructed sunlight along the railing',
      sunlightConditions: 'South-, west-, or bright east-facing balconies with 4–6+ hours direct sun',
      coverSuitability: 'Excels on open or half-covered sunny balconies with good airflow',
      spaceRequirements: 'Clear railing edge for sun-loving pots plus optional compact chair corner',
      waterAccess: 'Balcony tap or 5 L watering can recommended for warm summer afternoons',
      installationRequirements: 'Floor-standing planters and stakes; no wall drilling needed',
    },
    relatedGardenSlugs: ['tropical-balcony-garden', 'cactus-and-succulent-garden', 'railing-garden'],
    createdAt: '2026-11-15T09:15:00.000Z',
    updatedAt: '2026-11-15T09:15:00.000Z',
  },
  {
    id: 'bg-cactus-succulent',
    slug: 'cactus-and-succulent-garden',
    name: 'Cactus & Succulent Garden',
    categoryLabel: 'Sun-Sculpted Desert Edit',
    shortDescription:
      'A distinctive sunny balcony garden featuring architectural cacti, jade, aloe, and rosette succulents in clay bowls.',
    startingPrice: 13800,
    balconySize: '25–55 sq. ft.',
    plantCount: 7,
    sunlightRequirement: 'Bright Direct Sun (4–6 hrs daily)',
    maintenanceDifficulty: 'Easy',
    availability: 'Made to Order',
    status: 'Published',
    mainImage: IMAGES.balconySucculent,
    mainImagePosition: 'center center',
    galleryImages: [
      IMAGES.balconySucculent,
      IMAGES.potsPlanters,
      IMAGES.plantCare,
      IMAGES.balconyMinimalist,
    ],
    packageOptions: [
      { id: 'pkg-suc-standard', label: 'Complete Succulent & Cacti Setup (7 Planters)', priceDelta: 0 },
      { id: 'pkg-suc-bench', label: 'With Slatted Teak Display Bench', priceDelta: 4800 },
    ],
    about: {
      appearance:
        'Sculptural columnar cacti, glossy jade foliage, silvery-blue Echeveria rosettes, and upright aloe arranged in low raw terracotta and speckled sand stoneware bowls topped with smooth beige pebbles.',
      inspiration:
        'Inspired by arid Mediterranean terraces and modern desert courtyards—where form, clay texture, and warm sunlight create effortless drama.',
      arrangement:
        'Varied heights are clustered cleanly along a sunlit bench or ledge: tall architectural cacti anchor the rear corner while low rosette bowls sit forward for close appreciation.',
      specialHighlight:
        'Engineered with ultra-gritty mineral soil and porous terracotta bowls specifically calibrated to survive Bengaluru’s humid monsoon without root rot.',
      suitableHomes:
        'Ideal for bright sunny balconies, busy travellers who want forgiving watering intervals, and lovers of sculptural architectural forms.',
    },
    plantAllocations: [
      {
        guideId: 'guide-succulents-cacti',
        quantity: 5,
        placementNote: 'Curated mix of columnar cactus, barrel cactus, Jade plant, Aloe, and Echeveria bowl',
      },
      {
        guideId: 'guide-snake-plant',
        quantity: 2,
        placementNote: 'Tall sculptural flanking accents suited to bright dry air',
      },
    ],
    potsAndPlanters: [
      {
        name: 'Low Terracotta Succulent Bowls (6"–9")',
        quantity: '4 bowls',
        description: 'Wide shallow unglazed clay vessels allowing moisture to evaporate swiftly.',
      },
      {
        name: 'Speckled Matte Sand Ceramic Planters (7"–10")',
        quantity: '3 planters',
        description: 'Warm neutral ceramic pots with oversized drainage apertures.',
      },
    ],
    growingMaterials: [
      {
        name: 'High-Grit Mineral Cactus & Succulent Mix',
        quantity: '18 kg',
        description: '60% pumice, coarse perlite, and river grit blended with lightweight compost.',
      },
      {
        name: 'Decorative Smooth Beige River Pebbles (Top-Dressing)',
        quantity: '6 kg',
        description: 'Keeps lower succulent rosettes dry and frames each plant cleanly.',
      },
    ],
    accessories: [
      {
        name: 'Precision Squeeze-Bottle Watering Applicator',
        quantity: '1 bottle',
        description: 'Targets soil around stems cleanly without wetting delicate Echeveria rosettes.',
      },
      {
        name: 'Breathable Terracotta Drainage Saucers',
        quantity: '7 saucers',
        description: 'Catches excess runoff so tiles remain spotless.',
      },
    ],
    installationAndSetup: [
      {
        name: 'Monsoon-Safe Sun Placement Planning',
        quantity: 'Included',
        description: 'We position delicate rosettes where they catch bright sun yet stay sheltered from driving rain.',
      },
      {
        name: 'Pre-Potted Delivery, Pebble Dressing & Setup',
        quantity: '2 hrs on-site',
        description: 'Delivered ready-styled with zero messy soil handling.',
      },
    ],
    careGuide: {
      sunlight:
        'Needs 4–6 hours of bright sun daily. Protect rosette succulents from heavy overhead rainstorms.',
      watering:
        'Requires infrequent deep soaking rather than frequent light sprinkles—water only when soil is completely dry.',
      plantSpecificCareNotes: [
        'Columnar & Barrel Cacti: Water once every 14–18 days in summer; once every 3 weeks in monsoon/winter.',
        'Jade, Aloe & Echeveria Rosettes: Water every 10–12 days around the base without pooling water on leaves.',
        'Snake Plants: Water once every 14 days after soil dries completely.',
      ],
      fertilizing:
        'Apply a half-strength organic cactus/mineral feed once in March and once in September.',
      pruning:
        'Pinch leggy Jade tips once a year for compact branching and remove dried lower rosette leaves with tweezers.',
      cleaning:
        'Blow or brush dust gently off spines and smooth leaves monthly using a soft dry brush.',
      weeklyTime: '10–15 minutes per week',
    },
    suitability: {
      recommendedSize: '25–55 sq. ft. (compact sunny ledges or medium balconies)',
      sunlightConditions: 'Bright south-, west-, or open east-facing balconies with 4+ hours sun',
      coverSuitability: 'Semi-covered overhang recommended so cacti stay dry during heavy monsoon downpours',
      spaceRequirements: 'Can be staged compactly on a single 4 ft wooden bench or tiered ledge',
      waterAccess: 'Minimal water needed; a 1 L squeeze bottle covers the entire garden easily',
      installationRequirements: 'Note: Spined cacti are positioned out of reach if young children or curious pets use the balcony',
    },
    relatedGardenSlugs: ['minimalist-balcony-garden', 'tiered-garden', 'flower-balcony-garden'],
    createdAt: '2026-11-15T09:20:00.000Z',
    updatedAt: '2026-11-15T09:20:00.000Z',
  },
  {
    id: 'bg-railing',
    slug: 'railing-garden',
    name: 'Railing Garden',
    categoryLabel: 'Zero-Floor-Space Greenery',
    shortDescription:
      'Transform unused balcony railing space into a lush, securely mounted cascading green border.',
    startingPrice: 9800,
    balconySize: '20–50 sq. ft. (6–10 ft railing)',
    plantCount: 6,
    sunlightRequirement: 'Bright Indirect to Morning Sun (2–5 hrs)',
    maintenanceDifficulty: 'Easy',
    availability: 'In Stock',
    status: 'Published',
    mainImage: IMAGES.balconyHangingRailing,
    mainImagePosition: 'left bottom',
    mainImageClass: 'scale-[1.45] origin-bottom-left',
    galleryImages: [
      IMAGES.balconyHangingRailing,
      IMAGES.potsPlanters,
      IMAGES.plantCare,
      IMAGES.balconyEscape,
    ],
    packageOptions: [
      { id: 'pkg-rail-4', label: '6-Foot Railing Edit (4 Planters · 6 Plants)', priceDelta: 0 },
      { id: 'pkg-rail-6', label: '10-Foot Extended Railing (6 Planters · 9 Plants)', priceDelta: 3800 },
    ],
    about: {
      appearance:
        'A continuous elevated ribbon of trailing Golden Pothos, velvety Philodendron, and flowering Star Jasmine tucked neatly along the apartment balustrade in warm terracotta and matte ivory railing troughs.',
      inspiration:
        'Inspired by European apartment window boxes re-engineered for Indian high-rise steel and glass railings—bringing greenery right to eye level without claiming a single square foot of floor.',
      arrangement:
        'Coordinated powder-coated metal and clay-toned railing planters sit snugly inside the railing line with trailing vines spilling gracefully inward for safe high-rise beauty.',
      specialHighlight:
        'Every bracket is custom-fitted and lock-strapped to your exact railing width, leaving your entire balcony floor free for chairs, yoga mats, or play.',
      suitableHomes:
        'Ideal for narrow apartment balconies, studio flats, and homeowners who want greenery without sacrificing walkway space.',
    },
    plantAllocations: [
      {
        guideId: 'guide-golden-pothos',
        quantity: 3,
        placementNote: 'Trailing golden vines softening inner railing bars',
      },
      {
        guideId: 'guide-philodendron',
        quantity: 2,
        placementNote: 'Full heart-shaped cascading clusters along shaded sections',
      },
      {
        guideId: 'guide-star-jasmine',
        quantity: 1,
        placementNote: 'Fragrant sunny-end accent blooming along the balustrade',
      },
    ],
    potsAndPlanters: [
      {
        name: 'Powder-Coated Galvanised Railing Planters (Ivory & Terracotta)',
        quantity: '4 railing troughs',
        description: 'Rust-resistant lightweight planters with internal drainage reservoirs and bottom plugs.',
      },
    ],
    growingMaterials: [
      {
        name: 'Ultra-Lightweight Cocopeat & Perlite Balcony Mix',
        quantity: '18 kg',
        description: 'Specially formulated to stay light on railings while holding steady moisture in breezy air.',
      },
      {
        name: 'LECA Drainage Pebbles',
        quantity: '3 kg',
        description: 'Prevents waterlogged roots in shallow railing boxes.',
      },
    ],
    accessories: [
      {
        name: 'Adjustable Anti-Slip Railing Brackets & Safety Straps',
        quantity: '4 sets',
        description: 'Rubber-padded steel hooks that protect railing paint and prevent wind shift.',
      },
      {
        name: 'Built-In Drip Catch Inserts',
        quantity: '4 liners',
        description: 'Prevents muddy runoff onto neighbours below.',
      },
    ],
    installationAndSetup: [
      {
        name: 'Railing Width Verification & Inward Safety Mount',
        quantity: 'Included',
        description: 'Always mounted securely on the inward side for high-rise safety compliance.',
      },
      {
        name: 'Potted Delivery & Level Alignment',
        quantity: '1.5–2 hrs on-site',
        description: 'Clean installation with zero drilling or permanent railing alteration.',
      },
    ],
    careGuide: {
      sunlight:
        'Adapted to your railing’s orientation—trailing foliage for shaded/east railings, flowering accents where 3+ hours of sun hit.',
      watering:
        'Exposed railing planters experience more breeze than floor pots, so check moisture frequently in dry weather.',
      plantSpecificCareNotes: [
        'Star Jasmine (sunny end): Water every 2–3 days in summer so flower buds stay hydrated.',
        'Golden Pothos & Heartleaf Philodendron: Water every 4–5 days when the top inch dries; avoid overfilling drip trays.',
      ],
      fertilizing:
        'Add a spoonful of vermicompost to each trough every 6 weeks.',
      pruning:
        'Trim inward vines every 6–8 weeks to keep length tidy and encourage thick lush tops.',
      cleaning:
        'Wipe railing ledges monthly and check bracket tightness after strong seasonal winds.',
      weeklyTime: '15–20 minutes per week',
    },
    suitability: {
      recommendedSize: '20–50 sq. ft. (any balcony with at least 6 ft of straight railing)',
      sunlightConditions: 'Works on east, north, or lightly shaded south/west railings (species matched to light)',
      coverSuitability: 'Suitable for both open and covered balconies; built-in drainage manages rain',
      spaceRequirements: 'Zero floor space needed—ideal for narrow 3-foot-wide apartment balconies',
      waterAccess: 'Long-spout watering can makes reaching railing troughs clean and spill-free',
      installationRequirements: 'Requires standard metal or glass-top handrail (2–6 cm thick); HOA-friendly inward mounting',
    },
    relatedGardenSlugs: ['hanging-garden', 'vertical-balcony-garden', 'corner-garden'],
    createdAt: '2026-11-15T09:25:00.000Z',
    updatedAt: '2026-11-15T09:25:00.000Z',
  },
  {
    id: 'bg-hanging',
    slug: 'hanging-garden',
    name: 'Hanging Garden',
    categoryLabel: 'Elevated Canopy',
    shortDescription:
      'Create an elevated green canopy using ceramic and woven macramé hanging planters filled with trailing foliage.',
    startingPrice: 11400,
    balconySize: '25–60 sq. ft.',
    plantCount: 6,
    sunlightRequirement: 'Bright Indirect to Dappled Morning Light',
    maintenanceDifficulty: 'Moderate',
    availability: 'Made to Order',
    status: 'Published',
    mainImage: IMAGES.balconyHangingRailing,
    mainImagePosition: 'center top',
    mainImageClass: 'scale-[1.45] origin-top',
    galleryImages: [
      IMAGES.balconyHangingRailing,
      IMAGES.potsPlanters,
      IMAGES.plantCare,
      IMAGES.heroLiving,
    ],
    packageOptions: [
      { id: 'pkg-hang-6', label: '6-Planter Overhead Canopy', priceDelta: 0 },
      { id: 'pkg-hang-8', label: '8-Planter Full-Span Canopy + Pulleys', priceDelta: 3600 },
    ],
    about: {
      appearance:
        'A floating curtain of feathery Boston ferns, cascading Golden Pothos, and trailing Philodendron suspended at staggered heights in handcrafted cotton macramé slings and matte terracotta hanging pots.',
      inspiration:
        'Inspired by breezy tropical verandas and botanical conservatories—drawing the eye upward to turn overhead ceiling beams into a living green frame.',
      arrangement:
        'Six lightweight planters hang at alternating drop lengths (45 cm to 85 cm) so sunlight filters evenly through every frond without blocking your view.',
      specialHighlight:
        'Optional retractable pulley hooks let you lower each pot effortlessly to waist height for spill-free watering and pruning.',
      suitableHomes:
        'Ideal for pet-friendly households keeping plants out of reach, compact balconies with busy floor layouts, and shaded covered verandas.',
    },
    plantAllocations: [
      {
        guideId: 'guide-boston-fern',
        quantity: 2,
        placementNote: 'Voluminous feathery focal baskets in sheltered centre positions',
      },
      {
        guideId: 'guide-golden-pothos',
        quantity: 2,
        placementNote: 'Cascading sunlit outer hangers creating vertical movement',
      },
      {
        guideId: 'guide-philodendron',
        quantity: 2,
        placementNote: 'Deep emerald heart-leaf curtains in staggered ceramic hangers',
      },
    ],
    potsAndPlanters: [
      {
        name: 'Lightweight Matte Terracotta & Ivory Hanging Pots (7")',
        quantity: '4 planters',
        description: 'Engineered with sealed drip reservoirs so overhead pots never drip onto the floor.',
      },
      {
        name: 'Hand-Knotted Natural Cotton Macramé Hangers with Ceramic Inserts',
        quantity: '2 sets',
        description: 'Artisanal unbleached cotton hangers adding warm organic craft texture.',
      },
    ],
    growingMaterials: [
      {
        name: 'Featherlight Cocopeat-Perlite Hanging Blend',
        quantity: '15 kg',
        description: 'Retains even moisture for overhead air movement while staying gentle on ceiling anchors.',
      },
    ],
    accessories: [
      {
        name: 'Heavy-Duty Stainless Ceiling Hooks & Wall Anchors',
        quantity: '6 anchor sets',
        description: 'Rust-proof masonry fasteners load-tested for wet soil weight and monsoon gusts.',
      },
      {
        name: 'Brushed Brass Fine-Mist Sprayer',
        quantity: '1 mister',
        description: 'Keeps overhead ferns fresh and vibrant during dry Bengaluru afternoons.',
      },
    ],
    installationAndSetup: [
      {
        name: 'Ceiling Beam & Load-Point Inspection',
        quantity: 'Included',
        description: 'Our installers locate solid RCC ceiling slab or beam anchors (never false plasterboard).',
      },
      {
        name: 'Precision Drilling, Hanging & Staggered Styling',
        quantity: '2.5 hrs on-site',
        description: 'Dust-controlled drilling, anchor mounting, and height balancing.',
      },
    ],
    careGuide: {
      sunlight:
        'Best in bright indirect light or dappled morning sun. Harsh afternoon western sun can dry overhead ferns rapidly.',
      watering:
        'Air circulates around all sides of hanging pots, making them dry faster than floor planters—and ferns drink more often than vines.',
      plantSpecificCareNotes: [
        'Boston Ferns: Water every 2–3 days in warm weather and mist lightly twice a week.',
        'Golden Pothos & Heartleaf Philodendron: Water every 4–6 days once the top inch feels dry; empty excess reservoir water.',
      ],
      fertilizing:
        'Feed with gentle diluted liquid organic plant tonic once a month from February through October.',
      pruning:
        'Trim spent brown fern fronds at the base and pinch overly long trailing stems every 6–8 weeks.',
      cleaning:
        'Lower pots monthly to wipe rims and check macramé cords and ceiling hooks for security.',
      weeklyTime: '25–35 minutes per week',
    },
    suitability: {
      recommendedSize: '25–60 sq. ft. with solid overhead RCC ceiling or sturdy beam',
      sunlightConditions: 'East, north, or shaded south balconies with bright indirect light',
      coverSuitability: 'Requires a covered balcony ceiling for overhead mounting (not suitable for open sky terraces)',
      spaceRequirements: 'Maintains 100% free floor area with at least 6.5 ft head clearance beneath hangers',
      waterAccess: 'Lightweight long-spout watering can or step stool (or add pulley upgrade for easy lowering)',
      installationRequirements: 'Requires 6 small ceiling anchor drill points into solid concrete slab or beam',
    },
    relatedGardenSlugs: ['railing-garden', 'vertical-balcony-garden', 'tropical-balcony-garden'],
    createdAt: '2026-11-15T09:30:00.000Z',
    updatedAt: '2026-11-15T09:30:00.000Z',
  },
  {
    id: 'bg-corner',
    slug: 'corner-garden',
    name: 'Corner Garden',
    categoryLabel: 'Compact Focal Retreat',
    shortDescription:
      'Turn an unused balcony corner into a serene botanical vignette with a statement plant, wooden stand, and layered pots.',
    startingPrice: 9200,
    balconySize: '15–35 sq. ft. (single corner)',
    plantCount: 4,
    sunlightRequirement: 'Bright Indirect to Gentle Morning Sun',
    maintenanceDifficulty: 'Easy',
    availability: 'In Stock',
    status: 'Published',
    mainImage: IMAGES.heroLiving,
    mainImagePosition: 'left center',
    galleryImages: [
      IMAGES.heroLiving,
      IMAGES.indoorPlants,
      IMAGES.potsPlanters,
      IMAGES.plantCare,
      IMAGES.balconyMinimalist,
    ],
    packageOptions: [
      { id: 'pkg-cor-standard', label: 'Complete Corner Vignette (4 Plants + Teak Stand)', priceDelta: 0 },
      { id: 'pkg-cor-premium', label: 'With Fluted Stoneware Upgrade', priceDelta: 2400 },
    ],
    about: {
      appearance:
        'An intimate botanical cluster anchored by a sculptural Fiddle Leaf Fig or Areca Palm elevated on a warm teak bench, surrounded by trailing pothos and architectural low-light companions.',
      inspiration:
        'Designed around the insight that you do not need a large balcony to feel surrounded by nature—one thoughtfully proportioned corner transforms the view from inside your entire living room.',
      arrangement:
        'A classic triangle composition: one tall vertical statement plant in the back corner, a mid-height Monstera or ZZ beside it, and a cascading pothos spilling over the teak stand edge.',
      specialHighlight:
        'Fits neatly within a 3 × 3 ft footprint while still framing your balcony doorway with magazine-worthy warmth.',
      suitableHomes:
        'Ideal for compact studio balconies, utility-adjacent ledges, rental apartments (zero drilling), and first-time plant owners.',
    },
    plantAllocations: [
      {
        guideId: 'guide-fiddle-leaf',
        quantity: 1,
        placementNote: 'Tall sculptural focal anchor in matte ivory stoneware',
      },
      {
        guideId: 'guide-monstera',
        quantity: 1,
        placementNote: 'Mid-level tropical texture beside the focal pot',
      },
      {
        guideId: 'guide-golden-pothos',
        quantity: 1,
        placementNote: 'Cascading accent perched on the wooden plant bench',
      },
      {
        guideId: 'guide-zz-plant',
        quantity: 1,
        placementNote: 'Low-light anchor tucked closer to the shaded inner wall',
      },
    ],
    potsAndPlanters: [
      {
        name: 'Matte Ivory Stoneware Statement Pot (10")',
        quantity: '1 planter',
        description: 'Weighted ceramic planter anchoring the corner silhouette.',
      },
      {
        name: 'Coordinated Terracotta & Sage Ceramic Pots (6"–8")',
        quantity: '3 planters',
        description: 'Warm earthy companions with matching protective saucers.',
      },
    ],
    growingMaterials: [
      {
        name: 'IDEN Aerated Organic Potting Mix & LECA',
        quantity: '20 kg + 3 kg LECA',
        description: 'Lightweight soil blend formulated for breathable ceramic and terracotta pots.',
      },
    ],
    accessories: [
      {
        name: 'Handcrafted Solid Teak Low Plant Bench',
        quantity: '1 bench',
        description: 'Elevates the vignette to create architectural layering inside a compact corner.',
      },
      {
        name: 'Felt & Terracotta Saucers',
        quantity: '4 sets',
        description: 'Protects balcony flooring and wooden bench surfaces cleanly.',
      },
    ],
    installationAndSetup: [
      {
        name: 'Pre-Potted Delivery & Corner Staging',
        quantity: '1.5 hrs on-site',
        description: 'Zero drilling, completely renter-friendly, and easily movable when rearranging.',
      },
    ],
    careGuide: {
      sunlight:
        'Thrives in bright indirect daylight or gentle morning sun just beside sliding glass balcony doors.',
      watering:
        'Each of the four plants dries at its own pace—check topsoil before pouring rather than watering all four blindly.',
      plantSpecificCareNotes: [
        'Fiddle Leaf Fig & Monstera: Water every 7–9 days once the top 2 inches feel dry.',
        'Golden Pothos: Water every 5–7 days when the surface dries.',
        'ZZ Plant: Water only once every 14–18 days.',
      ],
      fertilizing:
        'Top-dress lightly with vermicompost once every 8 weeks.',
      pruning:
        'Trim trailing Pothos runners occasionally and remove any yellowing lower leaves cleanly.',
      cleaning:
        'Wipe broad foliage with a damp cotton cloth every 2–3 weeks and dust the teak bench.',
      weeklyTime: '10–15 minutes per week',
    },
    suitability: {
      recommendedSize: '15–35 sq. ft. (fits cleanly inside a 3 × 3 ft corner footprint)',
      sunlightConditions: 'Bright indirect light or gentle east morning sunlight',
      coverSuitability: 'Best in covered balcony corners or sunlit balcony-adjacent doorways',
      spaceRequirements: 'Only one free 3 × 3 ft corner needed—leaves the rest of the balcony completely open',
      waterAccess: 'One 1.5 L watering can covers the entire corner in minutes',
      installationRequirements: 'No drilling or mounting; ideal for rented apartments',
    },
    relatedGardenSlugs: ['minimalist-balcony-garden', 'tiered-garden', 'railing-garden'],
    createdAt: '2026-11-15T09:35:00.000Z',
    updatedAt: '2026-11-15T09:35:00.000Z',
  },
  {
    id: 'bg-tiered',
    slug: 'tiered-garden',
    name: 'Tiered Garden',
    categoryLabel: 'Multi-Level Botanical Display',
    shortDescription:
      'A multi-level wooden stand arrangement creating lush visual depth while making smart use of compact floor space.',
    startingPrice: 16900,
    balconySize: '30–60 sq. ft.',
    plantCount: 9,
    sunlightRequirement: 'Bright Indirect to Morning Sun (2–5 hrs)',
    maintenanceDifficulty: 'Moderate',
    availability: 'Made to Order',
    status: 'Published',
    mainImage: IMAGES.balconyVerticalTiered,
    mainImagePosition: 'right bottom',
    mainImageClass: 'scale-[1.55] origin-bottom-right',
    galleryImages: [
      IMAGES.balconyVerticalTiered,
      IMAGES.potsPlanters,
      IMAGES.balconySucculent,
      IMAGES.plantCare,
      IMAGES.indoorPlants,
    ],
    packageOptions: [
      { id: 'pkg-tier-standard', label: '3-Level Teak Stand + 9 Potted Plants', priceDelta: 0 },
      { id: 'pkg-tier-wide', label: 'Double-Width Tiered Display + 12 Plants', priceDelta: 5600 },
    ],
    about: {
      appearance:
        'A stepped stadium of lush foliage rising cleanly on a weather-treated three-tier teak stand—combining ferns, Monstera, sculptural succulents, and patterned ceramic & terracotta pots in harmonious rhythm.',
      inspiration:
        'Inspired by classic greenhouse staging benches that let every single plant catch daylight without overshadowing its neighbours.',
      arrangement:
        'Sun-loving succulents and upright Snake Plants occupy the brightest shelves, lush ferns and Philodendrons crown the upper rail, and textured ceramic planters anchor the base.',
      specialHighlight:
        'Packs nine distinct botanical textures into less than 8 sq. ft. of floor footprint while keeping every pot at comfortable watering height.',
      suitableHomes:
        'Perfect for apartment dwellers who love collecting varied plant textures, narrow medium balconies, and renters who cannot drill walls.',
    },
    plantAllocations: [
      {
        guideId: 'guide-boston-fern',
        quantity: 2,
        placementNote: 'Top-tier arching green crowns adding airy softness',
      },
      {
        guideId: 'guide-monstera',
        quantity: 1,
        placementNote: 'Upper statement foliage anchoring the tall tier',
      },
      {
        guideId: 'guide-succulents-cacti',
        quantity: 3,
        placementNote: 'Bright front-step terracotta bowls with pebble dressing',
      },
      {
        guideId: 'guide-snake-plant',
        quantity: 1,
        placementNote: 'Vertical side-tier balance',
      },
      {
        guideId: 'guide-golden-pothos',
        quantity: 2,
        placementNote: 'Trailing edges cascading cleanly beside the timber slats',
      },
    ],
    potsAndPlanters: [
      {
        name: 'Curated Mix of Terracotta, Forest Glaze & Patterned Ceramic Pots (5"–8")',
        quantity: '9 planters',
        description: 'Matched earthy tones sized precisely to fit each tier with drip saucers.',
      },
    ],
    growingMaterials: [
      {
        name: 'Dual Soil Pairing (Aerated Foliage Mix + Gritty Succulent Mix)',
        quantity: '28 kg total',
        description: 'Each plant receives the exact soil substrate suited to its roots—never one-size-fits-all soil.',
      },
    ],
    accessories: [
      {
        name: 'Weather-Treated 3-Level Slatted Teak Plant Stand',
        quantity: '1 stand (90 × 55 × 85 cm)',
        description: 'Outdoor-oiled hardwood stand built for Bengaluru humidity and rain.',
      },
      {
        name: 'Matching Protective Saucers & Pruning Shears',
        quantity: '9 saucers + 1 shear',
        description: 'Keeps lower wooden tiers dry when watering upper shelves.',
      },
    ],
    installationAndSetup: [
      {
        name: 'Stand Assembly & Light-Stratified Plant Placement',
        quantity: '2.5 hrs on-site',
        description: 'Freestanding setup—no wall drilling, easily repositioned seasonally.',
      },
    ],
    careGuide: {
      sunlight:
        'Positions sun-loving succulents toward the outer rail while ferns and foliage stay comfortably sheltered on inner tiers.',
      watering:
        'Because this tiered stand combines ferns, tropical foliage, and succulents, follow two distinct watering rhythms.',
      plantSpecificCareNotes: [
        'Boston Ferns & Golden Pothos (upper tiers): Water every 2–4 days once top soil feels lightly dry.',
        'Monstera: Water every 6–8 days when top 2 inches dry.',
        'Succulents & Snake Plant (lower bright tiers): Water sparingly every 10–14 days once bone dry.',
      ],
      fertilizing:
        'Feed foliage tiers every 6 weeks with vermicompost; feed succulent bowls lightly twice a year.',
      pruning:
        'Trim spent fern fronds and trailing Pothos tips monthly to prevent shading lower shelves.',
      cleaning:
        'Wipe wooden slats monthly and empty saucers after watering so timber stays fresh for years.',
      weeklyTime: '25–30 minutes per week',
    },
    suitability: {
      recommendedSize: '30–60 sq. ft. (compact to medium balconies)',
      sunlightConditions: 'East-facing morning sun or bright filtered south/west balconies',
      coverSuitability: 'Semi-covered or covered balcony recommended to protect timber finish and succulents',
      spaceRequirements: 'Needs a 3.5 × 2 ft floor strip along a wall or railing',
      waterAccess: '2 L watering can reaches every tier comfortably without bending or ladders',
      installationRequirements: 'Freestanding teak stand; zero wall drilling required',
    },
    relatedGardenSlugs: ['vertical-balcony-garden', 'minimalist-balcony-garden', 'tropical-balcony-garden'],
    createdAt: '2026-11-15T09:40:00.000Z',
    updatedAt: '2026-11-15T09:40:00.000Z',
  },
  {
    id: 'bg-vertical',
    slug: 'vertical-balcony-garden',
    name: 'Vertical Balcony Garden',
    categoryLabel: 'Living Green Wall',
    shortDescription:
      'A lush wall-mounted modular vertical garden crafted for balconies with limited floor space.',
    startingPrice: 21500,
    balconySize: '20–55 sq. ft. (1 blank wall)',
    plantCount: 12,
    sunlightRequirement: 'Bright Indirect to Gentle Morning Sun',
    maintenanceDifficulty: 'Moderate',
    availability: 'Made to Order',
    status: 'Published',
    mainImage: IMAGES.balconyVerticalTiered,
    mainImagePosition: 'left center',
    mainImageClass: 'scale-[1.6] origin-left',
    galleryImages: [
      IMAGES.balconyVerticalTiered,
      IMAGES.plantCare,
      IMAGES.potsPlanters,
      IMAGES.balconyEscape,
    ],
    packageOptions: [
      { id: 'pkg-vert-12', label: 'Modular Teak Wall Panel (12 Plants)', priceDelta: 0 },
      { id: 'pkg-vert-drip', label: 'With Micro-Drip Gravity Watering Kit', priceDelta: 4500 },
    ],
    about: {
      appearance:
        'A floor-free living tapestry of heartleaf philodendron, lacy ferns, and variegated golden pothos framed inside a handcrafted teak modular wall panel that turns bare concrete plaster into lush greenery.',
      inspiration:
        'Inspired by architectural vertical gardens engineered for compact urban flats—maximising green surface area without taking away a single chair or step of floor space.',
      arrangement:
        'Twelve removable planter pockets are arranged in a staggered botanical tapestry: fuller ferns fill the centre pockets while cascading philodendron and pothos drape cleanly along the lower edges.',
      specialHighlight:
        'Each modular pocket lifts out cleanly for easy repotting or seasonal plant refreshes, with a waterproof backing sheet protecting your painted wall from dampness.',
      suitableHomes:
        'Ideal for compact city balconies, sunlit side walls beside coffee seating, and modern homes wanting a dramatic vertical focal feature.',
    },
    plantAllocations: [
      {
        guideId: 'guide-philodendron',
        quantity: 4,
        placementNote: 'Upper and side pockets for lush dark-green heartleaf framing',
      },
      {
        guideId: 'guide-golden-pothos',
        quantity: 4,
        placementNote: 'Right and lower pockets creating vibrant cascading trails',
      },
      {
        guideId: 'guide-boston-fern',
        quantity: 4,
        placementNote: 'Central textured pockets adding feathery volume and contrast',
      },
    ],
    potsAndPlanters: [
      {
        name: 'Handcrafted Teak Modular Wall Frame with 12 Removable Inserts',
        quantity: '1 modular wall system (100 × 135 cm)',
        description: 'Treated hardwood frame with ventilated waterproof back-panel and drip channel.',
      },
    ],
    growingMaterials: [
      {
        name: 'Lightweight Vertical-Wall Cocopeat & Perlite Substrate',
        quantity: '24 kg',
        description: 'Specially balanced for upright pockets to hold even moisture without compacting.',
      },
    ],
    accessories: [
      {
        name: 'Heavy-Duty Stainless Wall Anchors & Waterproof Backing Sheet',
        quantity: '1 mounting kit',
        description: 'Keeps wall plaster completely dry and supports full irrigated panel weight safely.',
      },
      {
        name: 'Long-Spout Watering Can & Precision Leaf Shears',
        quantity: '1 set',
        description: 'Simplifies reaching upper pockets and keeping the vertical silhouette sharp.',
      },
    ],
    installationAndSetup: [
      {
        name: 'Wall Masonry Assessment & Waterproofing Layer',
        quantity: 'Included',
        description: 'Verified for solid brick/concrete side walls with rear airflow gap.',
      },
      {
        name: 'Precision Wall Mounting, Planting & Drip Test',
        quantity: '3–4 hrs on-site',
        description: 'Complete clean installation with zero floor clutter left behind.',
      },
    ],
    careGuide: {
      sunlight:
        'Thrives on bright indirect walls or gentle morning sun walls. Avoid unshaded harsh west walls that overheat wall pockets.',
      watering:
        'Upper pockets dry slightly faster than lower pockets—always feel soil in both top and bottom rows before watering.',
      plantSpecificCareNotes: [
        'Boston Fern pockets (centre): Water every 2–3 days in warm weather to keep fronds crisp.',
        'Philodendron & Golden Pothos pockets: Water every 4–5 days; top pockets may need water a day sooner than lower ones.',
      ],
      fertilizing:
        'Apply diluted liquid organic plant feed every 3–4 weeks through your watering can.',
      pruning:
        'Snip trailing stems and dry fern fronds every 3–4 weeks to maintain lush, balanced wall coverage.',
      cleaning:
        'Wipe the bottom drip tray monthly and remove dry leaves tucked behind pockets.',
      weeklyTime: '30–40 minutes per week',
    },
    suitability: {
      recommendedSize: '20–55 sq. ft. (requires one clear 4 × 5 ft solid side wall)',
      sunlightConditions: 'Bright indirect light or gentle east morning light',
      coverSuitability: 'Covered or semi-covered balconies ideal to keep foliage protected from heavy storms',
      spaceRequirements: 'Protrudes only 18 cm from the wall—keeps 100% of floor area usable',
      waterAccess: 'Watering can works well; optional gravity drip kit recommended if a nearby tap is available',
      installationRequirements: 'Requires 4–6 masonry anchor points into a solid concrete or brick wall (not gypsum partitions)',
    },
    relatedGardenSlugs: ['tiered-garden', 'hanging-garden', 'railing-garden'],
    createdAt: '2026-11-15T09:45:00.000Z',
    updatedAt: '2026-11-15T09:45:00.000Z',
  },
];
