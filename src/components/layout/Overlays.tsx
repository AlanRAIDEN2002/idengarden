import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import {
  filterAndSortProducts,
  filterPlantGuides,
  formatINR,
  shouldShowProductPrice,
} from '../../utils/catalog';
import { BotanicalImage } from '../ui/BotanicalImage';

const POLICY_COPY: Record<string, { title: string; paragraphs: string[] }> = {
  shipping: {
    title: 'Shipping and Delivery',
    paragraphs: [
      'All live plants, ceramic planters, and balcony collections are transported upright via IDEN’s dedicated Bengaluru studio delivery vehicles to keep foliage and stoneware intact.',
      'Once you confirm your order on WhatsApp, our coordinator shares an available morning or evening delivery window for your Bengaluru locality.',
      'For complete balcony garden setups, our styling team delivers pre-potted plants, positions planters according to your light assessment, and cleans the work area before handover.',
    ],
  },
  returns: {
    title: 'Returns and Replacements',
    paragraphs: [
      'Every plant leaves our nursery healthy and thoroughly inspected. If any plant or ceramic pot arrives damaged during transit, share a photograph on WhatsApp within 24 hours of delivery for a prompt replacement.',
      'Because plants are living organisms that adapt to home light and watering routines, returns are not accepted once accepted in healthy condition—however, our team always offers free WhatsApp care troubleshooting.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'IDEN collects only the details you choose to share—such as your name, WhatsApp number, Bengaluru locality, and delivery address—solely to coordinate orders, balcony consultations, and plant-care support.',
      'We never sell, rent, or share customer phone numbers or apartment addresses with third-party marketers.',
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    paragraphs: [
      'Because every plant is naturally grown and stoneware glazes are kiln-fired in small batches, subtle variations in leaf fullness, height, and ceramic texture are natural hallmarks of authentic living greenery.',
      'Balcony setup quotes are confirmed transparently prior to installation based on balcony dimensions, selected plant palette, and optional wooden decking or seating.',
    ],
  },
};

export function GlobalOverlays() {
  const {
    isSearchOpen,
    setSearchOpen,
    activePolicy,
    setActivePolicy,
    products,
    guides,
    navigate,
    toast,
  } = useStore();

  const [query, setQuery] = useState('');

  const matchedProducts = useMemo(
    () => (query.trim() ? filterAndSortProducts(products, { query }).slice(0, 5) : products.slice(0, 4)),
    [products, query]
  );

  const matchedGuides = useMemo(
    () => (query.trim() ? filterPlantGuides(guides, query, 'all').slice(0, 3) : []),
    [guides, query]
  );

  const policy = activePolicy ? POLICY_COPY[activePolicy] : null;

  return (
    <>
      {/* Global Search Modal */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/55 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Search IDEN store and plant journal"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-soft-white rounded-3xl border border-charcoal/10 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-5 border-b border-charcoal/10 flex items-center gap-3">
              <Search className="w-5 h-5 text-charcoal/55 shrink-0" aria-hidden="true" />
              <label htmlFor="global-search-input" className="sr-only">
                Search plants, pots, balcony setups, or care guides
              </label>
              <input
                id="global-search-input"
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search indoor plants, terracotta pots, LECA, or care guides..."
                className="flex-1 bg-transparent text-base text-charcoal placeholder:text-charcoal/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="w-9 h-9 rounded-full bg-ivory hover:bg-warm-beige/60 flex items-center justify-center text-charcoal cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 max-h-[65vh] overflow-y-auto space-y-6">
              <div>
                <p className="text-xs font-semibold text-charcoal/55 uppercase tracking-wider mb-3">
                  {query.trim() ? 'Matching Products' : 'Popular Botanicals'}
                </p>
                {matchedProducts.length === 0 ? (
                  <p className="text-sm text-charcoal/65">No products matched “{query}”.</p>
                ) : (
                  <ul className="space-y-2">
                    {matchedProducts.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            setQuery('');
                            navigate(`/products/${item.slug}`);
                          }}
                          className="w-full flex items-center gap-3.5 p-2 rounded-xl hover:bg-ivory transition-colors text-left cursor-pointer"
                        >
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-warm-beige/30 shrink-0">
                            <BotanicalImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-charcoal truncate">{item.name}</p>
                            <p className="text-xs text-charcoal/60">{item.subCategory}</p>
                          </div>
                          {shouldShowProductPrice(item) && (
                            <span className="text-sm font-semibold text-forest tabular-nums shrink-0">
                              {formatINR(item.price)}
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {matchedGuides.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-charcoal/55 uppercase tracking-wider mb-3">
                    Plant Journal Guides
                  </p>
                  <ul className="space-y-2">
                    {matchedGuides.map((guide) => (
                      <li key={guide.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            setQuery('');
                            navigate(`/plant-journal/${guide.slug}`);
                          }}
                          className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-ivory/70 hover:bg-ivory text-left cursor-pointer"
                        >
                          <div>
                            <p className="text-sm font-semibold text-charcoal">{guide.title}</p>
                            <p className="text-xs text-charcoal/60">{guide.botanicalName}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-forest shrink-0" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Policy Modal */}
      {policy && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={policy.title}
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="w-full max-w-lg bg-soft-white rounded-3xl border border-charcoal/10 p-7 sm:p-8 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-serif text-3xl font-semibold text-charcoal">{policy.title}</h2>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy dialog"
                className="w-9 h-9 rounded-full bg-ivory hover:bg-warm-beige/60 flex items-center justify-center text-charcoal cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-charcoal/80 leading-relaxed">
              {policy.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Subtle Floating Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-charcoal text-soft-white text-xs font-medium shadow-lg"
        >
          {toast.text}
        </div>
      )}
    </>
  );
}
