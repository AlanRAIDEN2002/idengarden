import { useMemo, useState } from 'react';
import { ArrowLeft, Droplets, Leaf, Search, Sprout, Sun, Wind } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { filterPlantGuides, isProductVisible } from '../utils/catalog';
import { BotanicalImage } from '../components/ui/BotanicalImage';
import { ProductCard } from '../components/ui/ProductCard';

interface PlantJournalPageProps {
  activeSlug?: string;
}

export function PlantJournalPage({ activeSlug }: PlantJournalPageProps) {
  const { guides, products, navigate } = useStore();
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('all');

  const activeGuide = activeSlug ? guides.find((g) => g.slug === activeSlug) : null;

  const filteredGuides = useMemo(
    () => filterPlantGuides(guides, query, difficulty),
    [guides, query, difficulty]
  );

  if (activeGuide) {
    const relatedProducts = products.filter(
      (p) => isProductVisible(p) && activeGuide.relatedProductSlugs.includes(p.slug)
    );

    return (
      <article className="max-w-[1040px] mx-auto px-5 sm:px-8 pt-10 pb-12">
        <button
          type="button"
          onClick={() => navigate('/plant-journal')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal/70 hover:text-forest mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All Plant Care Guides</span>
        </button>

        <div className="flex items-center gap-2 text-xs text-charcoal/60 mb-3">
          <span>{activeGuide.botanicalName}</span>
          <span aria-hidden="true">·</span>
          <span className="text-forest font-semibold">{activeGuide.difficulty}</span>
          <span aria-hidden="true">·</span>
          <span>{activeGuide.readTime}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal leading-tight mb-4">
          {activeGuide.title}
        </h1>
        <p className="text-base sm:text-lg text-charcoal/75 leading-relaxed mb-8">
          {activeGuide.summary}
        </p>

        <div className="aspect-[16/9] rounded-3xl overflow-hidden bg-warm-beige/30 mb-10 border border-charcoal/8">
          <BotanicalImage
            src={activeGuide.image}
            alt={activeGuide.title}
            objectPosition={activeGuide.imagePosition}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {[
            { icon: Sun, label: 'Sunlight', body: activeGuide.sunlight },
            { icon: Droplets, label: 'Watering Rhythm', body: activeGuide.watering },
            { icon: Sprout, label: 'Soil & Drainage', body: activeGuide.soil },
            { icon: Wind, label: 'Humidity & Care', body: activeGuide.humidityAndClimate },
          ].map((block) => (
            <div
              key={block.label}
              className="bg-soft-white rounded-2xl border border-charcoal/8 p-6 space-y-2"
            >
              <div className="flex items-center gap-2 text-forest">
                <block.icon className="w-4 h-4" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-semibold text-charcoal">{block.label}</h2>
              </div>
              <p className="text-sm text-charcoal/80 leading-relaxed">{block.body}</p>
            </div>
          ))}
        </div>

        <div className="bg-warm-beige/45 rounded-2xl p-6 sm:p-8 flex items-start gap-4 mb-14">
          <Leaf className="w-5 h-5 text-forest shrink-0 mt-1" aria-hidden="true" />
          <div>
            <h2 className="font-serif text-2xl font-semibold text-charcoal mb-1">
              Seasonal Climate Note
            </h2>
            <p className="text-sm text-charcoal/80 leading-relaxed">{activeGuide.bengaluruTip}</p>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section>
            <h2 className="font-serif text-3xl font-semibold text-charcoal mb-6">
              Recommended for This Guide
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </article>
    );
  }

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 pb-12">
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-[0.14em] text-terracotta uppercase mb-2">
          Public Plant Encyclopedia
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal">
          Plant Journal & Care Guides
        </h1>
        <p className="text-sm sm:text-base text-charcoal/70 mt-2 max-w-2xl">
          Practical, jargon-free guidance covering sunlight, watering, soil, and seasonal rhythms
          for modern urban homes and balconies.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-soft-white rounded-2xl border border-charcoal/8 p-4 mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {['all', 'Beginner Friendly', 'Easy', 'Moderate'].map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setDifficulty(level)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                difficulty === level
                  ? 'bg-forest text-soft-white'
                  : 'bg-ivory text-charcoal/75 hover:bg-warm-beige/60'
              }`}
            >
              {level === 'all' ? 'All Guides' : level}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="w-4 h-4 text-charcoal/50 absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <label htmlFor="journal-search" className="sr-only">
            Search plant care guides
          </label>
          <input
            id="journal-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search plant name or care topic..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-ivory border border-charcoal/12 text-sm text-charcoal focus:outline-none focus:border-forest"
          />
        </div>
      </div>

      {filteredGuides.length === 0 ? (
        <div className="bg-soft-white rounded-3xl border border-charcoal/8 p-12 text-center">
          <h2 className="font-serif text-3xl font-semibold text-charcoal mb-2">
            No matching plant guides
          </h2>
          <p className="text-sm text-charcoal/70 mb-5">
            Try searching for sunlight, soil, Monstera, or balcony care.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setDifficulty('all');
            }}
            className="px-5 py-2.5 rounded-full bg-forest text-soft-white text-xs font-semibold cursor-pointer"
          >
            Show All Guides
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredGuides.map((guide) => (
            <article
              key={guide.id}
              className="group bg-soft-white rounded-3xl border border-charcoal/8 overflow-hidden flex flex-col sm:flex-row"
            >
              <a
                href={`/plant-journal/${guide.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/plant-journal/${guide.slug}`);
                }}
                className="sm:w-48 lg:w-56 shrink-0 aspect-[4/3] sm:aspect-auto bg-warm-beige/30 overflow-hidden"
              >
                <BotanicalImage
                  src={guide.image}
                  alt={guide.title}
                  objectPosition={guide.imagePosition}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </a>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-charcoal/60 mb-2">
                  <span className="font-semibold text-forest">{guide.difficulty}</span>
                  <span aria-hidden="true">·</span>
                  <span>{guide.readTime}</span>
                </div>
                <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2 leading-snug">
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
                </h2>
                <p className="text-sm text-charcoal/75 leading-relaxed flex-1 mb-4">
                  {guide.summary}
                </p>
                <button
                  type="button"
                  onClick={() => navigate(`/plant-journal/${guide.slug}`)}
                  className="text-left text-xs font-semibold text-terracotta hover:text-forest transition-colors cursor-pointer"
                >
                  Read complete guide →
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
