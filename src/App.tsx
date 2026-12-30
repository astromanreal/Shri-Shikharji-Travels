import { useCallback, useEffect, useState } from 'react';
import { PageId } from './data/business';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { HomePage } from './pages/HomePage';
import { FleetPage } from './pages/FleetPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageId[] = ['home', 'fleet', 'services', 'about', 'contact'];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').trim().toLowerCase();
  if (VALID_PAGES.includes(hash as PageId)) {
    return hash as PageId;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [isDark, setIsDark] = useState<boolean>(false);
  const [selectedVehicle, setSelectedVehicle] = useState<string>('');
  const [selectedDestination, setSelectedDestination] = useState<string>('');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBookVehicle = useCallback(
    (vehicleName: string) => {
      setSelectedVehicle(vehicleName);
      navigate('contact');
    },
    [navigate]
  );

  const handleInquireRoute = useCallback(
    (destination: string) => {
      setSelectedDestination(destination);
      navigate('contact');
    },
    [navigate]
  );

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f7] text-[#0f1e33] transition-colors duration-200 dark:bg-[#0b1220] dark:text-[#f3f5f8]">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage onNavigate={navigate} onBookVehicle={handleBookVehicle} />
        )}
        {activePage === 'fleet' && <FleetPage onBookVehicle={handleBookVehicle} />}
        {activePage === 'services' && <ServicesPage onInquireRoute={handleInquireRoute} />}
        {activePage === 'about' && <AboutPage onNavigate={navigate} />}
        {activePage === 'contact' && (
          <ContactPage
            initialVehicle={selectedVehicle}
            initialDestination={selectedDestination}
          />
        )}
      </main>

      <Footer onNavigate={navigate} showMap={activePage !== 'contact'} />
      <FloatingActions />
    </div>
  );
}
