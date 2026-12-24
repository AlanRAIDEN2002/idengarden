import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  Droplets,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Sprout,
  Sun,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { WHATSAPP_NUMBER } from '../data/catalog';
import { buildWhatsAppUrl, getUnitPrice } from '../utils/cart';
import {
  formatINR,
  getMainCategoryLabel,
  getProductGalleryImages,
  isProductVisible,
  shouldShowProductPrice,
} from '../utils/catalog';
import { BotanicalImage } from '../components/ui/BotanicalImage';
import { ProductCard } from '../components/ui/ProductCard';

interface ProductDetailPageProps {
  slug: string;
}

export function ProductDetailPage({ slug }: ProductDetailPageProps) {
  const { products, guides, navigate, addToCart, wishlist, toggleWishlist } = useStore();
  const product = products.find((p) => p.slug === slug && isProductVisible(p));

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product?.variants[0]?.id ?? 'default'
  );
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!product) {
    return (
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-20 text-center">
        <h1 className="font-serif text-4xl font-semibold text-charcoal mb-3">
          Botanical item not found
        </h1>
        <p className="text-sm text-charcoal/70 mb-6">
          This item may have been updated or removed from our current seasonal collection.
        </p>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="px-6 py-3 rounded-full bg-forest text-soft-white text-sm font-semibold cursor-pointer"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const unitPrice = getUnitPrice(product, activeVariant?.id ?? 'default');
  const isSaved = wishlist.includes(product.id);
  const isOutOfStock = product.availability === 'Out of Stock';
  const showPrice = shouldShowProductPrice(product);

  const relatedProducts = products
    .filter(
      (p) =>
        p.id !== product.id &&
        isProductVisible(p) &&
        p.mainCategory === product.mainCategory
    )
    .slice(0, 4);

  const relatedGuide = guides.find((g) => g.relatedProductSlugs.includes(product.slug));

  const quickWhatsAppUrl = buildWhatsAppUrl(
    WHATSAPP_NUMBER,
    showPrice
      ? `Hello IDEN, I would like to enquire about ${product.name} (${activeVariant?.label ?? 'Standard'}) — ${formatINR(unitPrice)}.`
      : `Hello IDEN, I would like to enquire about ${product.name} (${activeVariant?.label ?? 'Standard'}).`
  );

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-8 pb-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-charcoal/65 mb-6">
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="inline-flex items-center gap-1.5 hover:text-forest transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Shop</span>
        </button>
        <span aria-hidden="true">/</span>
        <span>{getMainCategoryLabel(product.mainCategory)}</span>
        <span aria-hidden="true">/</span>
        <span className="text-charcoal font-medium">{product.subCategory}</span>
      </div>

      {/* Main Contiguous PDP Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-7 lg:sticky lg:top-28">
          {(() => {
            const galleryImages = getProductGalleryImages(product);
            const activeIdx =
              selectedImageIndex < galleryImages.length ? selectedImageIndex : 0;
            const activeImageSrc = galleryImages[activeIdx] ?? product.image;

            return (
              <>
                <div className="aspect-[4/3] rounded-[28px] overflow-hidden bg-warm-beige/30 border border-charcoal/8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeIdx}-${activeImageSrc}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="w-full h-full"
                    >
                      <BotanicalImage
                        src={activeImageSrc}
                        alt={
                          activeIdx === 0
                            ? product.name
                            : `${product.name} — view ${activeIdx + 1}`
                        }
                        objectPosition={activeIdx === 0 ? product.imagePosition : 'center center'}
                        loading="eager"
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {galleryImages.length > 1 && (
                  <div
                    role="group"
                    aria-label={`${product.name} gallery thumbnails`}
                    className="mt-3 flex flex-nowrap items-center gap-[12px] overflow-x-auto pb-1"
                  >
                    {galleryImages.map((imgSrc, idx) => {
                      const isSelected = idx === activeIdx;
                      return (
                        <button
                          key={`${idx}-${imgSrc}`}
                          type="button"
                          onClick={() => setSelectedImageIndex(idx)}
                          aria-label={`View image ${idx + 1} of ${product.name}`}
                          aria-pressed={isSelected}
                          className={`relative w-[84px] h-[84px] sm:w-[96px] sm:h-[96px] md:w-[108px] md:h-[108px] aspect-square shrink-0 rounded-[14px] overflow-hidden bg-warm-beige/30 transition-opacity duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                            isSelected
                              ? 'border-2 border-forest opacity-100'
                              : 'border-2 border-transparent opacity-70 hover:opacity-90'
                          }`}
                        >
                          <BotanicalImage
                            src={imgSrc}
                            alt={`${product.name} thumbnail ${idx + 1}`}
                            objectPosition={idx === 0 ? product.imagePosition : 'center center'}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            );
          })()}

          {product.dimensions && (
            <p className="text-xs text-charcoal/65 mt-3 px-1">
              Approximate size: <strong className="font-medium text-charcoal">{product.dimensions}</strong>
            </p>
          )}
        </div>

        {/* Right Purchase Module */}
        <div className="lg:col-span-5 bg-soft-white rounded-[28px] border border-charcoal/8 p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-charcoal/60 mb-2">
              <span>{product.subCategory}</span>
              <span aria-hidden="true">·</span>
              <span className={isOutOfStock ? 'text-charcoal/45' : 'text-forest font-semibold'}>
                {product.availability}
              </span>
            </div>

            <h1 className="font-serif text-4xl leading-tight font-semibold text-charcoal">
              {product.name}
            </h1>
            {product.botanicalName && (
              <p className="text-sm italic text-charcoal/60 mt-1">{product.botanicalName}</p>
            )}

            {showPrice && (
              <p className="text-2xl font-semibold text-charcoal tabular-nums mt-4">
                {formatINR(unitPrice)}
              </p>
            )}
          </div>

          <p className="text-sm text-charcoal/80 leading-relaxed">{product.description}</p>

          {/* Variants */}
          {product.variants.length > 0 && (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-charcoal/70 uppercase tracking-wider">
                Planter & Setup Option
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const selected = variant.id === activeVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      aria-pressed={selected}
                      className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        selected
                          ? 'border-forest bg-forest text-soft-white'
                          : 'border-charcoal/15 bg-ivory text-charcoal hover:border-forest/50'
                      }`}
                    >
                      {variant.label}
                      {showPrice && variant.priceDelta !== 0 && (
                        <span className="ml-1.5 opacity-80 tabular-nums">
                          ({variant.priceDelta > 0 ? '+' : ''}
                          {formatINR(variant.priceDelta)})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + Primary Purchase Actions */}
          {showPrice ? (
            <>
              <div className="flex items-center gap-3 pt-2">
                <div className="inline-flex items-center rounded-full border border-charcoal/15 bg-ivory">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-11 flex items-center justify-center text-charcoal hover:text-forest cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-11 flex items-center justify-center text-charcoal hover:text-forest cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={() => addToCart(product, activeVariant?.id, quantity, true)}
                  className={`flex-1 py-3.5 px-6 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                    isOutOfStock
                      ? 'bg-warm-beige/60 text-charcoal/45 cursor-not-allowed'
                      : 'bg-terracotta text-soft-white hover:bg-terracotta/90'
                  }`}
                >
                  {isOutOfStock
                    ? 'Currently Unavailable'
                    : `Add to Bag — ${formatINR(unitPrice * quantity)}`}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                  className="w-12 h-12 rounded-full border border-charcoal/15 bg-ivory flex items-center justify-center text-charcoal hover:text-terracotta transition-colors cursor-pointer shrink-0"
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-terracotta text-terracotta' : ''}`} />
                </button>
              </div>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-forest/25 text-forest text-sm font-semibold hover:bg-forest/5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Ask Our Team on WhatsApp</span>
              </a>
            </>
          ) : (
            <div className="flex items-center gap-3 pt-2">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-forest text-soft-white text-sm font-semibold hover:bg-forest/90 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Ask Our Team on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                className="w-12 h-12 rounded-full border border-charcoal/15 bg-ivory flex items-center justify-center text-charcoal hover:text-terracotta transition-colors cursor-pointer shrink-0"
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-terracotta text-terracotta' : ''}`} />
              </button>
            </div>
          )}

          {/* Care Specs */}
          {product.care && (
            <div className="pt-5 border-t border-charcoal/10 space-y-3.5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-charcoal">Care Snapshot</h2>
                <span className="text-xs font-medium text-forest">{product.care.difficulty}</span>
              </div>
              <dl className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Sun className="w-4 h-4 text-terracotta shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-charcoal text-xs">Sunlight</dt>
                    <dd className="text-charcoal/75">{product.care.sunlight}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Droplets className="w-4 h-4 text-forest shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-charcoal text-xs">Watering</dt>
                    <dd className="text-charcoal/75">{product.care.watering}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Sprout className="w-4 h-4 text-forest shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-charcoal text-xs">Soil & Drainage</dt>
                    <dd className="text-charcoal/75">{product.care.soil}</dd>
                  </div>
                </div>
              </dl>
              {relatedGuide && (
                <button
                  type="button"
                  onClick={() => navigate(`/plant-journal/${relatedGuide.slug}`)}
                  className="text-xs font-semibold text-terracotta hover:underline cursor-pointer"
                >
                  Read complete care guide in Plant Journal →
                </button>
              )}
            </div>
          )}

          {/* Included Guarantees */}
          <ul className="pt-4 border-t border-charcoal/8 space-y-2 text-xs text-charcoal/70">
            <li className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
              <span>Carefully inspected and thoughtfully potted before delivery</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
              <span>Includes printed care card & direct WhatsApp plant-care support</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Related Items */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-8">
            Thoughtfully Paired With
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
