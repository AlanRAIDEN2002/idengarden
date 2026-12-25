import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { StoreProvider, useStore } from './context/StoreContext';
import { isProductVisible } from './utils/catalog';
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
import { AdminDashboardPage, type AdminTab } from './pages/AdminDashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';

function getAdminTabFromPath(pathname: string): AdminTab {
  if (pathname.startsWith('/admin/gardens') || pathname.startsWith('/admin/balcony-gardens')) {
    return 'balcony-gardens';
  }
  if (pathname.startsWith('/admin/guides')) return 'guides';
  if (pathname.startsWith('/admin/orders')) return 'orders';
  return 'products';
}

function AdminRouteGuard({ pathname }: { pathname: string }) {
  const { user, authReady, adminChecked, isAdmin } = useAuth();
  const { navigate } = useStore();
  const isLoginRoute = pathname === '/admin/login' || pathname.startsWith('/admin/login/');

  useEffect(() => {
    if (!authReady) return;
    if (user && !adminChecked) return;

    if (isLoginRoute && isAdmin) {
      window.history.replaceState({}, '', '/admin');
      navigate('/admin');
      return;
    }

    if (!isLoginRoute && !user) {
      window.history.replaceState({}, '', '/admin/login');
      document.title = 'Administrator Sign In | IDEN';
    } else if (user && !isAdmin) {
      document.title = 'Access Restricted | IDEN';
    } else if (isLoginRoute) {
      document.title = 'Administrator Sign In | IDEN';
    }
  }, [authReady, adminChecked, isAdmin, isLoginRoute, user, navigate]);

  if (!authReady || (user && !adminChecked)) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-5">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 rounded-full border-2 border-forest/25 border-t-forest animate-spin mx-auto" />
          <p className="text-sm font-medium text-charcoal/70">Verifying administrator session…</p>
        </div>
      </div>
    );
  }

  if (isLoginRoute) {
    if (user && !isAdmin) return <AdminLoginPage deniedOnly />;
    if (isAdmin) {
      return (
        <div className="min-h-[70vh] flex items-center justify-center px-5">
          <p className="text-sm font-medium text-charcoal/70">Redirecting to Admin Console…</p>
        </div>
      );
    }
    return <AdminLoginPage />;
  }

  if (!user) {
    return <AdminLoginPage />;
  }

  if (!isAdmin) {
    return <AdminLoginPage deniedOnly />;
  }

  return <AdminDashboardPage initialTab={getAdminTabFromPath(pathname)} />;
}

function AppShell() {
  const { pathname, products, guides, balconyGardens } = useStore();

  useEffect(() => {
    if (pathname === '/') {
      document.title = 'IDEN — Bring Nature Closer.';
    } else if (pathname.startsWith('/shop')) {
      document.title = 'Shop Botanical Catalogue | IDEN';
    } else if (pathname.startsWith('/products/')) {
      const slug = pathname.replace('/products/', '').split('/')[0];
      const item = products.find((p) => p.slug === slug && isProductVisible(p));
      document.title = item ? `${item.name} | IDEN` : 'Product Details | IDEN';
    } else if (pathname.startsWith('/gardens/') || pathname.startsWith('/balcony-gardens/')) {
      const slug = pathname.replace(/^\/(balcony-gardens|gardens)\//, '').split('/')[0];
      const garden = balconyGardens.find((g) => g.slug === slug);
      document.title = garden ? `${garden.name} | IDEN Gardens` : 'Garden | IDEN';
    } else if (pathname.startsWith('/gardens') || pathname.startsWith('/balcony-gardens')) {
      document.title = 'Gardens | IDEN';
    } else if (pathname.startsWith('/plant-journal/')) {
      const slug = pathname.replace('/plant-journal/', '').split('/')[0];
      const guide = guides.find((g) => g.slug === slug);
      document.title = guide ? `${guide.title} | IDEN Plant Journal` : 'Plant Journal | IDEN';
    } else if (pathname.startsWith('/plant-journal')) {
      document.title = 'Plant Journal & Care Encyclopedia | IDEN';
    } else if (pathname === '/about') {
      document.title = 'About IDEN | Botanical Studio';
    } else if (pathname === '/contact') {
      document.title = 'Contact IDEN';
    } else if (pathname.startsWith('/admin/login')) {
      document.title = 'Administrator Sign In | IDEN';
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
    if (pathname.startsWith('/gardens/') || pathname.startsWith('/balcony-gardens/')) {
      const slug = pathname.replace(/^\/(balcony-gardens|gardens)\//, '').split('/')[0];
      if (slug) return <BalconyGardenDetailPage key={slug} slug={slug} />;
    }
    if (pathname.startsWith('/gardens') || pathname.startsWith('/balcony-gardens')) {
      return <BalconyGardensPage />;
    }
    if (pathname.startsWith('/plant-journal/')) {
      const slug = pathname.replace('/plant-journal/', '').split('/')[0];
      return <PlantJournalPage activeSlug={slug} />;
    }
    if (pathname.startsWith('/plant-journal')) return <PlantJournalPage />;
    if (pathname === '/about') return <AboutPage />;
    if (pathname === '/contact') return <ContactPage />;
    if (pathname.startsWith('/admin')) return <AdminRouteGuard pathname={pathname} />;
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
      <AuthProvider>
        <StoreProvider>
          <AppShell />
        </StoreProvider>
      </AuthProvider>
    </MotionConfig>
  );
}
