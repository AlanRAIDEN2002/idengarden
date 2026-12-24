import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Instagram,
  Leaf,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  CUSTOMER_GARDENS,
  FEATURED_BALCONY_SLIDES,
  HERO_COLLECTION_SLIDES,
  IMAGES,
  INSTAGRAM_GALLERY,
  LIFESTYLE_COLLECTIONS,
} from '../data/catalog';
import { BotanicalImage } from '../components/ui/BotanicalImage';
import { ProductCard } from '../components/ui/ProductCard';

const CATEGORY_CARDS = [
  {
    title: 'Indoor Plants',
    subtitle: 'Acclimatised foliage for calm rooms',
    image: IMAGES.indoorPlants,
    path: '/shop?category=plants&sub=Indoor+Plants',
  },
  {
    title: 'Balcony Gardens',
    subtitle: 'Complete apartment green retreats',
    image: IMAGES.balconyEscape,
    path: '/balcony-gardens',
  },
  {
    title: 'Pots and Planters',
    subtitle: 'Stoneware, ceramic & raw terracotta',
    image: IMAGES.potsPlanters,
    path: '/shop?category=pots-and-planters',
  },
  {
    title: 'Plant Care',
    subtitle: 'Aerated mixes, cocopeat & brass tools',
    image: IMAGES.plantCare,
    path: '/shop?category=plant-care',
  },
];

export function HomePage() {
  const { navigate, products, guides } = useStore();
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [balconySlideIdx, setBalconySlideIdx] = useState(0);
  const [beforeAfterMode, setBeforeAfterMode] = useState<'after' | 'before' | 'split'>('after');
  const [activeGalleryItem, setActiveGalleryItem] = useState<(typeof INSTAGRAM_GALLERY)[number] | null>(null);

  const activeHeroSlide = HERO_COLLECTION_SLIDES[heroSlideIdx];
  const activeBalconySlide = FEATURED_BALCONY_SLIDES[balconySlideIdx];
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 8);
  const featuredGuides = guides.slice(0, 4);

  return (
    <div className="space-y-20 md:space-y-28">
      {/* SECTION 1: HERO (Inspired by NESTORA reference framing) */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-6 md:pt-10">
        <div className="bg-soft-white rounded-[28px] border border-charcoal/8 pt-6 px-6 sm:pt-10 sm:px-10 lg:pt-12 lg:px-12 pb-[21px] m-0 shadow-[0_18px_48px_rgba(37,35,31,0.04)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col justify-center"
            >
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-terracotta uppercase mb-5">
                <span className="w-7 h-px bg-terracotta/70" aria-hidden="true" />
                <span>A Greener Way to Live</span>
              </div>

              <h1
                className="font-serif text-[46px] sm:text-[56px] xl:text-[64px] leading-[1.02] font-semibold tracking-tight text-charcoal mb-5"
                style={{ textWrap: 'balance' }}
              >
                Bring Nature Home.
              </h1>

              <p className="text-base sm:text-lg font-medium text-forest leading-snug mb-3">
                Beautiful plants. Thoughtfully designed balconies. A greener everyday life.
              </p>

              <p className="text-sm sm:text-[15px] text-charcoal/75 leading-relaxed mb-8 max-w-md">
                Discover carefully selected plants and ready-made balcony gardens designed to bring
                beauty, calm and nature into your home, without complicated gardening.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate('/shop')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-terracotta text-soft-white text-sm font-semibold hover:bg-terracotta/90 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                >
                  <span>Explore Collections</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/balcony-gardens')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-charcoal/20 text-charcoal text-sm font-semibold hover:border-forest hover:text-forest transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                >
                  <span>Discover Balcony Gardens</span>
                </button>
              </div>
            </motion.div>

            {/* Right Editorial Photography + Floating Collection & Trust Cards */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative min-h-[300px] sm:min-h-[460px] lg:min-h-[520px] flex-1 rounded-3xl overflow-hidden bg-warm-beige/30">
                <BotanicalImage
                  src={IMAGES.heroLiving}
                  alt="Sunlit Bengaluru apartment interior featuring a Fiddle Leaf Fig in warm stoneware and trailing pothos on a teak plant stand"
                  loading="eager"
                  className="w-full h-full object-cover"
                />

                {/* Subtle floating featured collection card (top-right, matching NESTORA) */}
                <div className="hidden sm:block absolute top-5 right-5 w-60 rounded-2xl bg-soft-white/95 backdrop-blur-md border border-charcoal/8 p-3.5 shadow-[0_12px_30px_rgba(37,35,31,0.1)]">
                  <div className="flex items-start gap-3">
                    <div className="w-13 h-13 rounded-xl overflow-hidden shrink-0 bg-warm-beige/40">
                      <BotanicalImage
                        src={activeHeroSlide.image}
                        alt={activeHeroSlide.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-charcoal/55">
                        {activeHeroSlide.eyebrow}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate(activeHeroSlide.targetPath)}
                        className="text-left font-semibold text-sm text-charcoal hover:text-forest transition-colors cursor-pointer block truncate w-full"
                      >
                        {activeHeroSlide.title}
                      </button>
                      <p className="text-xs text-charcoal/65 leading-snug mt-0.5 line-clamp-2">
                        {activeHeroSlide.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-charcoal/8">
                    <button
                      type="button"
                      onClick={() => navigate(activeHeroSlide.targetPath)}
                      className="text-xs font-semibold text-forest hover:underline cursor-pointer"
                    >
                      View edit
                    </button>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous featured collection"
                        onClick={() =>
                          setHeroSlideIdx(
                            (idx) =>
                              (idx - 1 + HERO_COLLECTION_SLIDES.length) %
                              HERO_COLLECTION_SLIDES.length
                          )
                        }
                        className="w-7 h-7 rounded-full bg-ivory hover:bg-warm-beige/70 flex items-center justify-center text-charcoal cursor-pointer transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next featured collection"
                        onClick={() =>
                          setHeroSlideIdx((idx) => (idx + 1) % HERO_COLLECTION_SLIDES.length)
                        }
                        className="w-7 h-7 rounded-full bg-ivory hover:bg-warm-beige/70 flex items-center justify-center text-charcoal cursor-pointer transition-colors"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Desktop bottom-right floating trust card */}
                <div className="hidden sm:block absolute right-5 bottom-5 w-64 rounded-2xl bg-soft-white/95 backdrop-blur-md border border-charcoal/8 p-3.5 shadow-[0_12px_30px_rgba(37,35,31,0.1)]">
                  <ul className="space-y-2 text-xs text-charcoal">
                    <li className="flex items-start gap-2.5">
                      <Leaf className="w-4 h-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-charcoal">Carefully selected plants</p>
                        <p className="text-[11px] text-charcoal/65">Acclimatised for Bengaluru light</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-charcoal">Thoughtfully designed setups</p>
                        <p className="text-[11px] text-charcoal/65">Coordinated stoneware & clay</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <BookOpen className="w-4 h-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-charcoal">Plant-care guidance</p>
                        <p className="text-[11px] text-charcoal/65">Simple care notes included</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Mobile trust card cleanly below unobstructed hero photo */}
              <div className="sm:hidden mt-4 rounded-2xl bg-ivory border border-charcoal/8 p-4">
                <ul className="space-y-2.5 text-xs text-charcoal">
                  <li className="flex items-start gap-2.5">
                    <Leaf className="w-4 h-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-charcoal">Carefully selected plants</p>
                      <p className="text-charcoal/65">Nursery-acclimatised for Bengaluru light</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-terracotta shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-charcoal">Thoughtfully designed setups</p>
                      <p className="text-charcoal/65">Coordinated stoneware, terracotta & wood</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <BookOpen className="w-4 h-4 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-charcoal">Plant-care guidance</p>
                      <p className="text-charcoal/65">Simple watering & sunlight notes included</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FOUR LARGE VISUAL CATEGORY CARDS */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 -mt-6" aria-label="Shop by category">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[14px] mt-0 mr-0 ml-0 mb-[-81px] pt-0 pr-0 pb-0 pl-0">
          {CATEGORY_CARDS.map((card) => (
            <a
              key={card.title}
              href={card.path}
              onClick={(e) => {
                e.preventDefault();
                navigate(card.path);
              }}
              className="group bg-soft-white rounded-[22px] border border-charcoal/8 p-[12px] flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(37,35,31,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-warm-beige/30 mb-4">
                <BotanicalImage
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-1">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-charcoal group-hover:text-forest transition-colors">
                    {card.title}
                  </h2>
                  <p className="text-xs text-charcoal/65 mt-0.5">{card.subtitle}</p>
                </div>
                <span
                  className="w-9 h-9 rounded-full bg-ivory border border-charcoal/8 flex items-center justify-center text-charcoal group-hover:bg-forest group-hover:text-soft-white group-hover:border-forest transition-colors shrink-0"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* SECTION 3: FEATURED BALCONY COLLECTION BANNER (Cozy Autumn counterpart) */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8" aria-label="Featured Balcony Collection">
        <div className="relative rounded-[28px] overflow-hidden min-h-[430px] sm:min-h-[490px] flex items-end sm:items-center bg-charcoal">
          <BotanicalImage
            src={activeBalconySlide.image}
            alt={activeBalconySlide.heading}
            objectPosition={activeBalconySlide.imagePosition}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-charcoal/20"
            aria-hidden="true"
          />

          <div className="relative z-10 p-7 sm:p-12 lg:p-16 max-w-xl text-soft-white">
            <p className="text-xs font-semibold tracking-[0.14em] text-warm-beige uppercase mb-3">
              {activeBalconySlide.eyebrow}
            </p>
            <h2
              className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] font-semibold tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              {activeBalconySlide.heading}
            </h2>
            <p className="text-sm sm:text-base text-ivory/85 leading-relaxed mb-8">
              {activeBalconySlide.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate(activeBalconySlide.targetPath)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-soft-white text-charcoal text-sm font-semibold hover:bg-ivory transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
              >
                <span>{activeBalconySlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous balcony collection"
                  onClick={() =>
                    setBalconySlideIdx(
                      (i) => (i - 1 + FEATURED_BALCONY_SLIDES.length) % FEATURED_BALCONY_SLIDES.length
                    )
                  }
                  className="w-10 h-10 rounded-full bg-terracotta text-soft-white hover:bg-terracotta/90 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next balcony collection"
                  onClick={() =>
                    setBalconySlideIdx((i) => (i + 1) % FEATURED_BALCONY_SLIDES.length)
                  }
                  className="w-10 h-10 rounded-full bg-soft-white text-charcoal hover:bg-ivory flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: BESTSELLING PLANTS — GREEN FAVOURITES */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
              Curated Catalogue
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal">
              Green Favourites
            </h2>
            <p className="text-sm sm:text-base text-charcoal/70 mt-2 max-w-xl">
              Beautiful plants selected to make everyday living a little greener.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/shop')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Browse Full Catalogue</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 5: THE BALCONY EXPERIENCE (Before & After + 3 Steps) */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="bg-soft-white rounded-[28px] border border-charcoal/8 p-7 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Process Steps */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
                  The Balcony Experience
                </p>
                <h2
                  className="font-serif text-4xl sm:text-[44px] leading-[1.08] font-semibold text-charcoal mb-4"
                  style={{ textWrap: 'balance' }}
                >
                  From Empty Balcony to Green Retreat.
                </h2>
                <p className="text-sm sm:text-base text-charcoal/70 leading-relaxed mb-8">
                  We handle sunlight assessment, plant pairing, handcrafted planters, and clean
                  setup across Bengaluru apartments—so you step straight into a finished space.
                </p>

                <ol className="space-y-6 mb-9">
                  {[
                    {
                      step: '01.',
                      title: 'Tell us about your balcony.',
                      desc: 'Share your balcony size, sunlight direction, and how you hope to unwind in the space.',
                    },
                    {
                      step: '02.',
                      title: 'We design and select everything.',
                      desc: 'We match climate-resilient plants with breathable ceramic, terracotta pots, and wooden stands.',
                    },
                    {
                      step: '03.',
                      title: 'We deliver and set it up for you.',
                      desc: 'Our Bengaluru team brings every plant pre-potted, arranges the space cleanly, and leaves a simple care guide.',
                    },
                  ].map((item) => (
                    <li key={item.step} className="flex items-start gap-4">
                      <span className="font-serif text-2xl font-semibold text-terracotta leading-none pt-0.5 tabular-nums">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-charcoal">{item.title}</h3>
                        <p className="text-sm text-charcoal/70 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => navigate('/balcony-gardens')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-forest text-soft-white text-sm font-semibold hover:bg-forest/90 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Balcony Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Interactive Before & After Visual Showcase */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                <p className="text-xs font-medium text-charcoal/65">
                  Apartment Balcony Transformation · Bengaluru
                </p>
                <div
                  className="inline-flex items-center gap-1 p-1 rounded-full bg-ivory border border-charcoal/10"
                  role="tablist"
                  aria-label="Before and after balcony view"
                >
                  {(
                    [
                      { id: 'after', label: 'After' },
                      { id: 'before', label: 'Before' },
                      { id: 'split', label: 'Side by Side' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={beforeAfterMode === tab.id}
                      onClick={() => setBeforeAfterMode(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        beforeAfterMode === tab.id
                          ? 'bg-forest text-soft-white'
                          : 'text-charcoal/75 hover:text-charcoal'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {beforeAfterMode === 'split' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 min-h-[340px]">
                  <figure className="relative rounded-2xl overflow-hidden bg-warm-beige/30 min-h-[260px]">
                    <BotanicalImage
                      src={IMAGES.balconyBefore}
                      alt="Empty unfurnished Bengaluru apartment balcony before IDEN styling"
                      className="w-full h-full object-cover"
                    />
                    <figcaption className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-charcoal/80 text-soft-white text-xs font-medium">
                      Before · Bare Balcony
                    </figcaption>
                  </figure>
                  <figure className="relative rounded-2xl overflow-hidden bg-warm-beige/30 min-h-[260px]">
                    <BotanicalImage
                      src={IMAGES.balconyEscape}
                      alt="Lush transformed Bengaluru apartment balcony after IDEN styling"
                      className="w-full h-full object-cover"
                    />
                    <figcaption className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-forest/90 text-soft-white text-xs font-medium">
                      After · Signature Balcony
                    </figcaption>
                  </figure>
                </div>
              ) : (
                <figure className="relative rounded-2xl overflow-hidden bg-warm-beige/30 flex-1 min-h-[340px] sm:min-h-[420px]">
                  <BotanicalImage
                    src={beforeAfterMode === 'before' ? IMAGES.balconyBefore : IMAGES.balconyEscape}
                    alt={
                      beforeAfterMode === 'before'
                        ? 'Empty unfurnished apartment balcony before styling'
                        : 'Lush transformed apartment balcony with coordinated planters and teak seating'
                    }
                    className="w-full h-full object-cover"
                  />
                  <figcaption className="absolute bottom-4 left-4 right-4 sm:right-auto bg-soft-white/92 backdrop-blur-sm border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal">
                    {beforeAfterMode === 'before'
                      ? 'Before: Plain tiled balcony with harsh glare and unused vertical walls.'
                      : 'After: Coordinated terracotta & stoneware planters, wooden deck tiles, and layered palms.'}
                  </figcaption>
                </figure>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: SHOP BY LIFESTYLE */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
            Tailored to Your Home
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal">
            Shop by Lifestyle
          </h2>
          <p className="text-sm sm:text-base text-charcoal/70 mt-2 max-w-xl">
            Start with your light, available space, and weekly rhythm—we will guide you to plants
            that thrive naturally.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {LIFESTYLE_COLLECTIONS.map((item) => (
            <a
              key={item.slug}
              href={`/shop?lifestyle=${item.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/shop?lifestyle=${item.slug}`);
              }}
              className="group relative rounded-2xl overflow-hidden min-h-[240px] flex items-end p-6 bg-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <BotanicalImage
                src={item.image}
                alt={item.title}
                objectPosition={item.imagePosition}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 flex items-end justify-between gap-4 w-full text-soft-white">
                <div>
                  <h3 className="font-serif text-2xl font-semibold capitalize leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ivory/80 mt-1 max-w-xs leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
                <span
                  className="w-9 h-9 rounded-full bg-soft-white/90 text-charcoal flex items-center justify-center shrink-0 group-hover:bg-terracotta group-hover:text-soft-white transition-colors"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* SECTION 7: PLANT CARE AND KNOWLEDGE */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
              Public Plant Encyclopedia
            </p>
            <h2
              className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal"
              style={{ textWrap: 'balance' }}
            >
              Every Plant Deserves the Right Care.
            </h2>
            <p className="text-sm sm:text-base text-charcoal/70 mt-2 max-w-2xl">
              Learn how to care for your plants with simple, practical guides covering sunlight,
              watering, soil and everything they need to thrive.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/plant-journal')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-charcoal/20 text-sm font-semibold text-charcoal hover:border-forest hover:text-forest transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Explore Plant Journal</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredGuides.map((guide) => (
            <article
              key={guide.id}
              className="group bg-soft-white rounded-2xl border border-charcoal/8 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(37,35,31,0.06)]"
            >
              <a
                href={`/plant-journal/${guide.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/plant-journal/${guide.slug}`);
                }}
                className="aspect-[4/3] overflow-hidden bg-warm-beige/30 block"
              >
                <BotanicalImage
                  src={guide.image}
                  alt={guide.title}
                  objectPosition={guide.imagePosition}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </a>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-charcoal/60 mb-2">
                  <span>{guide.difficulty}</span>
                  <span aria-hidden="true">·</span>
                  <span>{guide.readTime}</span>
                </div>
                <h3 className="font-serif text-[22px] leading-snug font-semibold text-charcoal mb-2">
                  <a
                    href={`/plant-journal/${guide.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/plant-journal/${guide.slug}`);
                    }}
                    className="hover:text-forest transition-colors"
                  >
                    {guide.title}
                  </a>
                </h3>
                <p className="text-sm text-charcoal/70 leading-relaxed line-clamp-3 flex-1 mb-4">
                  {guide.summary}
                </p>
                <div className="flex items-center gap-2 text-xs font-medium text-forest pt-3 border-t border-charcoal/8">
                  <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{guide.botanicalName}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 8: BRAND STORY */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="bg-warm-beige/45 rounded-[28px] p-7 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
              Our Story
            </p>
            <h2
              className="font-serif text-4xl sm:text-5xl leading-[1.08] font-semibold text-charcoal"
              style={{ textWrap: 'balance' }}
            >
              Making Every Home a Little Greener.
            </h2>
            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
              IDEN began in Bengaluru with a simple observation: most people long for a calm green
              corner at home, yet busy workweeks, confusing nursery advice, and mismatched plastic
              pots turn plant ownership into a chore.
            </p>
            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
              We exist to bridge botanical expertise with warm architectural taste—pairing resilient
              plants with breathable stoneware, airy potting mixes, and complete balcony styling
              designed around real apartment living.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-terracotta transition-colors cursor-pointer"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-soft-white">
              <BotanicalImage
                src={IMAGES.potsPlanters}
                alt="Handcrafted matte ceramic and raw terracotta planters"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-soft-white mt-8">
              <BotanicalImage
                src={IMAGES.plantCare}
                alt="Organic potting mix, cocopeat, LECA clay balls and brass plant mister"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: CUSTOMER GARDENS */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
            Real Bengaluru Homes
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal">
            Customer Gardens
          </h2>
          <p className="text-sm sm:text-base text-charcoal/70 mt-2 max-w-xl">
            How apartment residents, new homeowners, and families across Bengaluru live with their
            IDEN spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CUSTOMER_GARDENS.map((story) => (
            <article
              key={story.id}
              className="bg-soft-white rounded-2xl border border-charcoal/8 overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-warm-beige/30">
                <BotanicalImage
                  src={story.image}
                  alt={`${story.title} in ${story.locality}`}
                  objectPosition={story.imagePosition}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-charcoal/60 mb-2">
                  <span>{story.locality}</span>
                  <span aria-hidden="true">·</span>
                  <span>{story.balconySpec}</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                  {story.title}
                </h3>
                <blockquote className="text-sm text-charcoal/80 leading-relaxed flex-1 mb-5">
                  “{story.quote}”
                </blockquote>
                <div className="pt-4 border-t border-charcoal/8">
                  <p className="text-sm font-semibold text-charcoal">{story.residentName}</p>
                  <p className="text-xs text-charcoal/60 mt-0.5">{story.residentRole}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 10: INSTAGRAM GALLERY */}
      <section id="instagram-gallery" className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
              @iden.bengaluru
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal">
              From Our Studio & Balconies
            </h2>
          </div>
          <p className="text-sm text-charcoal/65 inline-flex items-center gap-2">
            <Instagram className="w-4 h-4 text-forest" aria-hidden="true" />
            <span>Recent arrangements, planter pairings & home setups</span>
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_GALLERY.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveGalleryItem(item)}
              aria-label={`Inspect studio photo: ${item.tag}`}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-warm-beige/30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <BotanicalImage
                src={item.image}
                alt={item.caption}
                objectPosition={item.imagePosition}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors flex items-end p-3">
                <span className="text-[11px] font-medium text-soft-white opacity-0 group-hover:opacity-100 transition-opacity text-left">
                  {item.tag}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      {activeGalleryItem && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Studio photo preview"
          onClick={() => setActiveGalleryItem(null)}
        >
          <div
            className="bg-soft-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-charcoal/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] bg-warm-beige/30">
              <BotanicalImage
                src={activeGalleryItem.image}
                alt={activeGalleryItem.caption}
                objectPosition={activeGalleryItem.imagePosition}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveGalleryItem(null)}
                aria-label="Close photo preview"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-soft-white/95 text-charcoal flex items-center justify-center cursor-pointer hover:bg-ivory"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-terracotta mb-1">
                  {activeGalleryItem.tag}
                </p>
                <p className="text-sm text-charcoal/85 leading-relaxed">
                  {activeGalleryItem.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const target = activeGalleryItem.linkedPath;
                  setActiveGalleryItem(null);
                  navigate(target);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-soft-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-forest/90"
              >
                <span>Explore Featured</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
