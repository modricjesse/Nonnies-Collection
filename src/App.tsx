import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BeautyBagDrawer } from './components/BeautyBagDrawer';
import { FloatingBeautyAdvisor } from './components/BeautyAdvisorChat';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { DepartmentPage } from './pages/DepartmentPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ComparePage } from './pages/ComparePage';
import { BeautyAdvisorPage } from './pages/BeautyAdvisorPage';
import { LocateUsPage } from './pages/LocateUsPage';
import { PromoteHubPage } from './pages/PromoteHubPage';
import { DeliveryWaitlistPage } from './pages/DeliveryWaitlistPage';
import { AboutGalleryPage } from './pages/AboutGalleryPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function ToastBanner() {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-[#23141C] text-white text-xs sm:text-sm font-medium shadow-xl max-w-[92vw] text-center"
    >
      {toast.message}
    </div>
  );
}

function AppShell() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDFB] text-[#23141C]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <ScrollToTop />
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<CatalogPage />} />
          <Route path="/skincare" element={<DepartmentPage slug="skincare" />} />
          <Route path="/hair-attachments" element={<DepartmentPage slug="hair-attachments" />} />
          <Route path="/hair-care" element={<DepartmentPage slug="hair-care" />} />
          <Route path="/makeup-nails" element={<DepartmentPage slug="makeup-nails" />} />
          <Route path="/fragrances" element={<DepartmentPage slug="fragrances" />} />
          <Route path="/daily-essentials" element={<DepartmentPage slug="daily-essentials" />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/beauty-advisor" element={<BeautyAdvisorPage />} />
          <Route path="/locate-us" element={<LocateUsPage />} />
          <Route path="/promote" element={<PromoteHubPage />} />
          <Route path="/delivery-coming-soon" element={<DeliveryWaitlistPage />} />
          <Route path="/about" element={<AboutGalleryPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <BeautyBagDrawer />
      <FloatingBeautyAdvisor />
      <ToastBanner />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
