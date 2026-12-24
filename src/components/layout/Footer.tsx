import { Instagram, MessageCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { WHATSAPP_NUMBER } from '../../data/catalog';
import { buildWhatsAppUrl } from '../../utils/cart';

export function Footer() {
  const { navigate, setActivePolicy } = useStore();

  const handleNav = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(path);
  };

  const whatsappDirect = buildWhatsAppUrl(
    WHATSAPP_NUMBER,
    'Hello IDEN Bengaluru, I would love to enquire about indoor plants or a balcony garden setup.'
  );

  return (
    <footer className="bg-forest text-ivory mt-20">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-ivory/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={handleNav('/')}
              className="inline-flex items-center gap-2.5 text-ivory"
            >
              <span className="font-serif text-3xl font-semibold tracking-[0.14em]">IDEN</span>
            </a>
            <p className="text-sm text-ivory/80 leading-relaxed max-w-sm">
              Bring nature closer to home. Thoughtfully selected indoor plants, complete balcony
              garden setups, handcrafted planters, and calm plant-care guidance crafted for
              Bengaluru living.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ivory/10 hover:bg-ivory/20 text-ivory text-xs font-medium transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp Studio</span>
              </a>
              <a
                href="#instagram-gallery"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                  window.setTimeout(() => {
                    document.getElementById('instagram-gallery')?.scrollIntoView({ behavior: 'smooth' });
                  }, 80);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ivory/10 hover:bg-ivory/20 text-ivory text-xs font-medium transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                <span>@iden.bengaluru</span>
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold tracking-wider text-sage uppercase">Shop</h2>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <a href="/shop?category=plants" onClick={handleNav('/shop?category=plants')} className="hover:text-soft-white transition-colors">
                  Indoor & Balcony Plants
                </a>
              </li>
              <li>
                <a href="/balcony-gardens" onClick={handleNav('/balcony-gardens')} className="hover:text-soft-white transition-colors">
                  Balcony Gardens
                </a>
              </li>
              <li>
                <a href="/shop?category=pots-and-planters" onClick={handleNav('/shop?category=pots-and-planters')} className="hover:text-soft-white transition-colors">
                  Pots and Planters
                </a>
              </li>
              <li>
                <a href="/shop?category=plant-care" onClick={handleNav('/shop?category=plant-care')} className="hover:text-soft-white transition-colors">
                  Plant Care & Accessories
                </a>
              </li>
            </ul>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold tracking-wider text-sage uppercase">Explore</h2>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <a href="/plant-journal" onClick={handleNav('/plant-journal')} className="hover:text-soft-white transition-colors">
                  Plant Journal
                </a>
              </li>
              <li>
                <a href="/about" onClick={handleNav('/about')} className="hover:text-soft-white transition-colors">
                  About IDEN
                </a>
              </li>
              <li>
                <a href="/contact" onClick={handleNav('/contact')} className="hover:text-soft-white transition-colors">
                  Contact & Consultations
                </a>
              </li>
              <li>
                <a href="/admin" onClick={handleNav('/admin')} className="hover:text-soft-white transition-colors">
                  Admin CMS
                </a>
              </li>
            </ul>
          </div>

          {/* Policies Column */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold tracking-wider text-sage uppercase">Policies & Care</h2>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('shipping')}
                  className="hover:text-soft-white transition-colors cursor-pointer text-left"
                >
                  Shipping and Delivery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('returns')}
                  className="hover:text-soft-white transition-colors cursor-pointer text-left"
                >
                  Returns and Replacements
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('privacy')}
                  className="hover:text-soft-white transition-colors cursor-pointer text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('terms')}
                  className="hover:text-soft-white transition-colors cursor-pointer text-left"
                >
                  Terms and Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/65">
          <p>© {new Date().getFullYear()} IDEN Botanical Studio, Bengaluru. All rights reserved.</p>
          <p>Hand-selected foliage & apartment balcony installations across Bengaluru.</p>
        </div>
      </div>
    </footer>
  );
}
