import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Heart, LayoutDashboard, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const SHOP_DROPDOWN_LINKS = [
  { label: 'Indoor Plants', path: '/shop?category=plants&sub=Indoor+Plants' },
  { label: 'Balcony Plants', path: '/shop?category=plants&sub=Balcony+Plants' },
  { label: 'Ready-made Garden Kits', path: '/shop?category=balcony-collections' },
  { label: 'Pots and Planters', path: '/shop?category=pots-and-planters' },
  { label: 'Plant Care', path: '/shop?category=plant-care' },
  { label: 'Accessories', path: '/shop?category=plant-care&sub=Accessories' },
];

export function Header() {
  const {
    pathname,
    navigate,
    cartCount,
    wishlist,
    setCartOpen,
    setSearchOpen,
  } = useStore();

  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShopMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShopMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLink = (path: string) => {
    setShopMenuOpen(false);
    setMobileMenuOpen(false);
    navigate(path);
  };

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b ${
      active
        ? 'text-forest border-forest'
        : 'text-charcoal/80 border-transparent hover:text-forest hover:border-forest/40'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-charcoal/8">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Left: Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/');
          }}
          className="inline-flex items-center gap-2.5 text-charcoal whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-md"
          aria-label="IDEN Home"
        >
          <span className="relative block w-8 h-8 rounded-full overflow-hidden shrink-0">
            <img
              src="/assets/aistudio/Botanical_Green_Swirl_Emblem__1__af62aa61.png"
              alt=""
              aria-hidden="true"
              className="absolute max-w-none w-[210%] h-[210%] -left-[54.8%] -top-[50.3%] pointer-events-none select-none"
            />
          </span>
          <span className="font-[Arial] text-2xl font-semibold tracking-[0.14em] text-charcoal">
            IDEN
          </span>
        </a>

        {/* Centre: Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/');
            }}
            className={navLinkClass(pathname === '/')}
          >
            Home
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setShopMenuOpen((open) => !open)}
              aria-expanded={shopMenuOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                pathname.startsWith('/shop') || pathname.startsWith('/products')
              )}`}
            >
              <span>Shop</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  shopMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {shopMenuOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-3 w-64 rounded-2xl bg-soft-white border border-charcoal/10 shadow-[0_18px_40px_rgba(37,35,31,0.1)] p-2.5 z-50"
              >
                <a
                  href="/shop"
                  role="menuitem"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink('/shop');
                  }}
                  className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-forest hover:bg-ivory transition-colors"
                >
                  All Botanical Collections
                </a>
                <div className="my-1.5 h-px bg-charcoal/8" />
                {SHOP_DROPDOWN_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.path}
                    role="menuitem"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink(item.path);
                    }}
                    className="block px-3.5 py-2 rounded-xl text-sm text-charcoal/85 hover:bg-ivory hover:text-forest transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="/gardens"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/gardens');
            }}
            className={navLinkClass(
              pathname.startsWith('/gardens') || pathname.startsWith('/balcony-gardens')
            )}
          >
            Gardens
          </a>

          <a
            href="/plant-journal"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/plant-journal');
            }}
            className={navLinkClass(pathname.startsWith('/plant-journal'))}
          >
            Plant Journal
          </a>

          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/about');
            }}
            className={navLinkClass(pathname === '/about')}
          >
            About
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/contact');
            }}
            className={navLinkClass(pathname === '/contact')}
          >
            Contact
          </a>
        </nav>

        {/* Right: Utilities */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search plants and products"
            className="w-10 h-10 rounded-full flex items-center justify-center text-charcoal/80 hover:text-forest hover:bg-warm-beige/35 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <Search className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => handleLink('/shop?saved=1')}
            aria-label={`View wishlist (${wishlist.length} saved)`}
            className="hidden sm:flex relative w-10 h-10 rounded-full items-center justify-center text-charcoal/80 hover:text-forest hover:bg-warm-beige/35 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <Heart className="w-[18px] h-[18px]" aria-hidden="true" />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-sage text-charcoal text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleLink('/admin')}
            aria-label="Open Admin Dashboard CMS"
            title="Admin Dashboard"
            className={`hidden sm:flex w-10 h-10 rounded-full items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
              pathname.startsWith('/admin')
                ? 'bg-forest text-soft-white'
                : 'text-charcoal/80 hover:text-forest hover:bg-warm-beige/35'
            }`}
          >
            <LayoutDashboard className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative w-10 h-10 rounded-full flex items-center justify-center text-charcoal/90 hover:text-forest hover:bg-warm-beige/35 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            <span
              data-testid="cart-count"
              className={`absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center tabular-nums ${
                cartCount > 0 ? 'bg-terracotta text-soft-white' : 'bg-warm-beige text-charcoal'
              }`}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-charcoal hover:bg-warm-beige/35 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-soft-white border-t border-charcoal/10 px-5 py-5 space-y-4 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {[
              { label: 'Home', path: '/' },
              { label: 'Shop All', path: '/shop' },
              { label: 'Gardens', path: '/gardens' },
              { label: 'Plant Journal', path: '/plant-journal' },
              { label: 'About', path: '/about' },
              { label: 'Contact', path: '/contact' },
              { label: 'Admin CMS', path: '/admin' },
            ].map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.path);
                }}
                className="py-2.5 px-3 rounded-xl text-base font-medium text-charcoal hover:bg-ivory transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-charcoal/8">
            <p className="text-xs font-semibold text-charcoal/55 px-3 mb-2">Shop Categories</p>
            <div className="grid grid-cols-2 gap-1.5">
              {SHOP_DROPDOWN_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(item.path);
                  }}
                  className="py-2 px-3 rounded-lg text-sm text-charcoal/80 hover:bg-ivory transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
