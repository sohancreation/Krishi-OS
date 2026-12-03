import { useState, useEffect } from 'react';
import { NavigationContext } from '@/contexts/NavigationContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Dashboard } from './Dashboard';
import { CropsPage } from './CropsPage';
import { LivestockPage } from './LivestockPage';
import { FishFarmingPage } from './FishFarmingPage';
import { MarketplacePage } from './MarketplacePage';
import { AIPage } from './AIPage';
import { PremiumPage } from './PremiumPage';
import { SettingsPage } from './SettingsPage';
import { FinancePage } from './FinancePage';
import { SchedulePage } from './SchedulePage';
import { ProductionPage } from './ProductionPage';
import { TutorialOverlay } from '@/components/tutorial/TutorialOverlay';
import { useActiveFarm } from '@/hooks/useFarm';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [navParams, setNavParams] = useState<Record<string, any>>({});
  const [pageHistory, setPageHistory] = useState<string[]>([]);
  const { farm } = useActiveFarm();
  const { user } = useAuth();
  const [showTutorial, setShowTutorial] = useState(false);
  const { language } = useLanguage();
  const routerNavigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    const urlParams = new URLSearchParams(window.location.search);
    const isNewSignup = urlParams.get('new_signup') === 'true';

    if (isNewSignup) {
      const timer = setTimeout(() => {
        setShowTutorial(true);
        window.history.replaceState({}, '', window.location.pathname);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [user]);

  const handleTutorialClose = () => {
    setShowTutorial(false);
    if (user) localStorage.setItem(`tutorial_seen_${user.id}`, 'true');
  };

  const handleOpenTutorial = () => setShowTutorial(true);

  const navigateTo = (page: string, params?: Record<string, any>) => {
    if (!user && page !== 'dashboard') {
      toast.info(
        language === 'bn'
          ? 'এই ফিচার ব্যবহার করতে সাইন আপ করুন'
          : 'Please sign up to use this feature'
      );
      routerNavigate('/auth');
      return;
    }

    if (page !== currentPage) {
      setPageHistory(prev => [...prev, currentPage]);
    }
    setCurrentPage(page);
    setNavParams(params || {});
  };

  const goBack = () => {
    if (pageHistory.length > 0) {
      const prevPage = pageHistory[pageHistory.length - 1];
      setPageHistory(prev => prev.slice(0, -1));
      setCurrentPage(prevPage);
      setNavParams({});
    } else {
      setCurrentPage('dashboard');
      setNavParams({});
    }
  };

  useEffect(() => {
    const onAndroidBack = (e: Event) => {
      if (showTutorial) {
        e.preventDefault();
        handleTutorialClose();
        return;
      }
      if (pageHistory.length > 0) {
        e.preventDefault();
        goBack();
        return;
      }
      if (currentPage !== 'dashboard') {
        e.preventDefault();
        setCurrentPage('dashboard');
        setNavParams({});
      }
    };
    window.addEventListener('krishios:android-back', onAndroidBack);
    return () => window.removeEventListener('krishios:android-back', onAndroidBack);
  }, [showTutorial, pageHistory, currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard onOpenTutorial={handleOpenTutorial} />;
      case 'crops': return <CropsPage />;
      case 'livestock': return <LivestockPage />;
      case 'fish-farming': return <FishFarmingPage />;
      case 'marketplace': return <MarketplacePage />;
      case 'finance': return <FinancePage />;
      case 'production': return <ProductionPage />;
      case 'schedule': return <SchedulePage />;
      case 'ai': return <AIPage />;
      case 'premium': return <PremiumPage />;
      case 'settings': return <SettingsPage onOpenTutorial={handleOpenTutorial} />;
      default: return <Dashboard onOpenTutorial={handleOpenTutorial} />;
    }
  };

  return (
    <NavigationContext.Provider value={{ navigateTo, goBack, currentPage, navParams }}>
      <div className="h-screen bg-background flex overflow-hidden">
        <Sidebar currentPage={currentPage} onPageChange={(p) => navigateTo(p)} />
        <div className="flex-1 flex flex-col min-w-0 h-full">
          <Header />
          <main className="flex-1 p-3 sm:p-4 lg:p-6 pb-safe overflow-y-auto min-h-0" id="main-scroll-container">
            {renderPage()}
          </main>
        </div>
      </div>
      <TutorialOverlay open={showTutorial} onClose={handleTutorialClose} />
    </NavigationContext.Provider>
  );
}

const Index = () => {
  return <AppContent />;
};

export default Index;
