import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/layout/CartDrawer';
import { GlobalOverlays } from './components/layout/Overlays';
import { WhatsAppWidget } from './components/ui/WhatsAppWidget';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { BalconyGardensPage } from './pages/BalconyGardensPage';
import { BalconyGardenDetailPage } from './pages/BalconyGardenDetailPage';
import { PlantJournalPage } from './pages/PlantJournalPage';
import { AboutPage, ContactPage } from './pages/AboutContactPages';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

function AppShell() {
  const { pathname, products, guides, balconyGardens } = useStore();

  useEffect(() => {
    if (pathname === '/') {
      document.title = 'IDEN — Bring Nature Closer.';
    } else if (pathname.startsWith('/shop')) {
      document.title = 'Shop Botanical Catalogue | IDEN Bengaluru';
    } else if (pathname.startsWith('/products/')) {
      const slug = pathname.replace('/products/', '').split('/')[0];
      const item = products.find((p) => p.slug === slug);
      document.title = item ? `${item.name} | IDEN` : 'Product Details | IDEN';
    } else if (pathname.startsWith('/balcony-gardens/')) {
      const slug = pathname.replace('/balcony-gardens/', '').split('/')[0];
      const garden = balconyGardens.find((g) => g.slug === slug);
      document.title = garden ? `${garden.name} | IDEN Balcony Gardens` : 'Balcony Garden | IDEN';
    } else if (pathname.startsWith('/balcony-gardens')) {
      document.title = 'Balcony Gardens Bengaluru | IDEN';
    } else if (pathname.startsWith('/plant-journal/')) {
      const slug = pathname.replace('/plant-journal/', '').split('/')[0];
      const guide = guides.find((g) => g.slug === slug);
      document.title = guide ? `${guide.title} | IDEN Plant Journal` : 'Plant Journal | IDEN';
    } else if (pathname.startsWith('/plant-journal')) {
      document.title = 'Plant Journal & Care Encyclopedia | IDEN';
    } else if (pathname === '/about') {
      document.title = 'About IDEN | Botanical Studio Bengaluru';
    } else if (pathname === '/contact') {
      document.title = 'Contact IDEN Bengaluru';
    } else if (pathname.startsWith('/admin')) {
      document.title = 'Admin CMS Dashboard | IDEN';
    }
  }, [pathname, products, guides, balconyGardens]);

  const renderPage = () => {
    if (pathname === '/' || pathname === '') return <HomePage />;
    if (pathname.startsWith('/shop')) return <ShopPage />;
    if (pathname.startsWith('/products/')) {
      const slug = pathname.replace('/products/', '').split('/')[0];
      return <ProductDetailPage key={slug} slug={slug} />;
    }
    if (pathname.startsWith('/balcony-gardens/')) {
      const slug = pathname.replace('/balcony-gardens/', '').split('/')[0];
      if (slug) return <BalconyGardenDetailPage key={slug} slug={slug} />;
    }
    if (pathname.startsWith('/balcony-gardens')) return <BalconyGardensPage />;
    if (pathname.startsWith('/plant-journal/')) {
      const slug = pathname.replace('/plant-journal/', '').split('/')[0];
      return <PlantJournalPage activeSlug={slug} />;
    }
    if (pathname.startsWith('/plant-journal')) return <PlantJournalPage />;
    if (pathname === '/about') return <AboutPage />;
    if (pathname === '/contact') return <ContactPage />;
    if (pathname.startsWith('/admin')) return <AdminDashboardPage />;
    return <HomePage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <CartDrawer />
      <GlobalOverlays />
      <WhatsAppWidget />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </MotionConfig>
  );
}
