import { Heart, Plus } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Product } from '../../types/store';
import { formatINR, shouldShowProductPrice } from '../../utils/catalog';
import { BotanicalImage } from './BotanicalImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { navigate, addToCart, wishlist, toggleWishlist } = useStore();
  const isSaved = wishlist.includes(product.id);
  const isOutOfStock = product.availability === 'Out of Stock';
  const showPrice = shouldShowProductPrice(product);

  return (
    <article className="group flex flex-col bg-soft-white rounded-2xl border border-charcoal/8 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(37,35,31,0.07)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-warm-beige/30">
        <a
          href={`/products/${product.slug}`}
          onClick={(e) => {
            e.preventDefault();
            navigate(`/products/${product.slug}`);
          }}
          className="block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-inset"
          aria-label={`View ${product.name}`}
        >
          <BotanicalImage
            src={product.image}
            alt={product.name}
            objectPosition={product.imagePosition ?? 'center center'}
            className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${product.imageClass ?? ''}`}
          />
        </a>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={isSaved}
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-soft-white/90 backdrop-blur-sm border border-charcoal/8 flex items-center justify-center text-charcoal/75 hover:text-terracotta transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-terracotta text-terracotta' : ''}`} />
        </button>
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 text-xs text-charcoal/60 mb-1.5">
          <span>{product.subCategory}</span>
          <span aria-hidden="true">·</span>
          <span
            className={
              isOutOfStock
                ? 'text-charcoal/45'
                : product.availability === 'Limited Stock'
                  ? 'text-terracotta font-medium'
                  : 'text-forest font-medium'
            }
          >
            {product.availability}
          </span>
        </div>

        <h3 className="font-serif text-[22px] leading-snug font-semibold text-charcoal mb-1.5">
          <a
            href={`/products/${product.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(`/products/${product.slug}`);
            }}
            className="hover:text-forest transition-colors focus-visible:outline-none focus-visible:underline"
          >
            {product.name}
          </a>
        </h3>

        <p className="text-sm text-charcoal/70 leading-relaxed line-clamp-2 mb-5 flex-1">
          {product.shortDescription}
        </p>

        <div
          className={`flex items-center gap-3 pt-3.5 border-t border-charcoal/8 ${
            showPrice ? 'justify-between' : 'justify-end'
          }`}
        >
          {showPrice && (
            <span className="text-base font-semibold text-charcoal tabular-nums">
              {formatINR(product.price)}
            </span>
          )}

          {showPrice ? (
            <button
              type="button"
              disabled={isOutOfStock}
              onClick={() => addToCart(product)}
              aria-label={`Add ${product.name} to bag`}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                isOutOfStock
                  ? 'bg-warm-beige/50 text-charcoal/45 cursor-not-allowed'
                  : 'bg-forest text-soft-white hover:bg-forest/90'
              }`}
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isOutOfStock ? 'Sold Out' : 'Add to Bag'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate(`/products/${product.slug}`)}
              aria-label={`View details for ${product.name}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-forest text-soft-white hover:bg-forest/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <span>View Details</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
