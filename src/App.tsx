import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ToursPage } from './pages/ToursPage';
import { TourDetailPage } from './pages/TourDetailPage';
import { GuideProfilePage } from './pages/GuideProfilePage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { FaqPage } from './pages/FaqPage';
import { LegalPage } from './pages/LegalPage';
import { UserBookingsPage } from './pages/UserBookingsPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { BusinessPartnershipPage } from './pages/BusinessPartnershipPage';
import { BusinessDashboardPage } from './pages/BusinessDashboardPage';
import { GuideStudioPage } from './pages/GuideStudioPage';
import { TouristMarketPage } from './pages/TouristMarketPage';
import { OperatorDashboardPage } from './pages/operator/OperatorDashboardPage';
import { TourFormPage } from './pages/operator/TourFormPage';
import { TourDeparturesPage } from './pages/operator/TourDeparturesPage';
import { TourComponentsPage } from './pages/operator/TourComponentsPage';
import { OperatorBookingsPage } from './pages/operator/OperatorBookingsPage';
import { OperatorPartnersPage } from './pages/operator/OperatorPartnersPage';
import { OperatorLedgerPage } from './pages/operator/OperatorLedgerPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ScrollReveal } from './components/ScrollReveal';
import { ScrollProgress } from './components/ScrollProgress';
import { BackToTop } from './components/BackToTop';
import { initSmoothScroll, scrollToTop } from './lib/scroll';

function AppContent() {
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname || '/');
  const { t } = useLanguage();
  const { role } = useAuth();

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Lenis inertial scrolling (luxury momentum glide)
  useEffect(() => initSmoothScroll(), []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    scrollToTop(true);
  };

  // Route dispatcher
  const renderRoute = () => {
    const [pathOnly, searchPart] = currentPath.split('?');
    const searchParams = new URLSearchParams(searchPart || window.location.search);

    // / — role-aware home: each role lands in its own house
    if (pathOnly === '/' || pathOnly === '') {
      if (role === 'Operator') {
        return <OperatorDashboardPage navigate={navigate} />;
      }
      if (role === 'Business') {
        return <BusinessDashboardPage navigate={navigate} />;
      }
      return <HomePage navigate={navigate} />;
    }

    // Three Specialized Hubs requested
    if (pathOnly === '/business-network' || pathOnly === '/partners/join') {
      return <BusinessPartnershipPage navigate={navigate} />;
    }

    if (pathOnly === '/guide-studio') {
      return <GuideStudioPage navigate={navigate} />;
    }

    if (pathOnly === '/tourist-market') {
      return <TouristMarketPage navigate={navigate} />;
    }

    // /tours
    if (pathOnly === '/tours') {
      const initialSearch = searchParams.get('q') || '';
      return <ToursPage initialSearch={initialSearch} navigate={navigate} />;
    }

    // /tours/:id
    const tourMatch = pathOnly.match(/^\/tours\/([^/]+)$/);
    if (tourMatch) {
      return <TourDetailPage tourId={tourMatch[1]} navigate={navigate} />;
    }

    // /guides/:operatorId
    const guideMatch = pathOnly.match(/^\/guides\/([^/]+)$/);
    if (guideMatch) {
      return <GuideProfilePage operatorId={guideMatch[1]} navigate={navigate} />;
    }

    // /leaderboard
    if (pathOnly === '/leaderboard') {
      return <LeaderboardPage navigate={navigate} />;
    }

    // /help
    if (pathOnly === '/help') {
      return <FaqPage navigate={navigate} />;
    }

    // /terms, /privacy, /refunds
    if (pathOnly === '/terms' || pathOnly === '/privacy' || pathOnly === '/refunds') {
      const docKey = pathOnly === '/privacy' ? 'privacy' : pathOnly === '/refunds' ? 'refunds' : 'terms';
      return <LegalPage docKey={docKey} navigate={navigate} />;
    }

    // /my-bookings
    if (pathOnly === '/my-bookings') {
      return <UserBookingsPage navigate={navigate} />;
    }

    // /login
    if (pathOnly === '/login') {
      return <LoginPage initialRole="User" navigate={navigate} />;
    }

    // /register
    if (pathOnly === '/register') {
      const param = searchParams.get('role');
      const initialRole = param === 'Operator' ? 'Operator' : param === 'Business' ? 'Business' : 'User';
      return <RegisterPage initialRole={initialRole} navigate={navigate} />;
    }

    // /operator/login
    if (pathOnly === '/operator/login') {
      return <LoginPage initialRole="Operator" navigate={navigate} />;
    }

    // /operator/register
    if (pathOnly === '/operator/register') {
      return <RegisterPage initialRole="Operator" navigate={navigate} />;
    }

    // /business/login
    if (pathOnly === '/business/login') {
      return <LoginPage initialRole="Business" navigate={navigate} />;
    }

    // /business/register
    if (pathOnly === '/business/register') {
      return <RegisterPage initialRole="Business" navigate={navigate} />;
    }

    // /business/dashboard
    if (pathOnly === '/business/dashboard' || pathOnly === '/business') {
      return <BusinessDashboardPage navigate={navigate} />;
    }

    // /operator/dashboard
    if (pathOnly === '/operator/dashboard' || pathOnly === '/operator') {
      return <OperatorDashboardPage navigate={navigate} />;
    }

    // /operator/tours/new
    if (pathOnly === '/operator/tours/new') {
      return <TourFormPage navigate={navigate} />;
    }

    // /operator/tours/:id/edit
    const editTourMatch = pathOnly.match(/^\/operator\/tours\/([^/]+)\/edit$/);
    if (editTourMatch) {
      return <TourFormPage tourId={editTourMatch[1]} navigate={navigate} />;
    }

    // /operator/tours/:id/departures
    const departuresMatch = pathOnly.match(/^\/operator\/tours\/([^/]+)\/departures$/);
    if (departuresMatch) {
      return <TourDeparturesPage tourId={departuresMatch[1]} navigate={navigate} />;
    }

    // /operator/tours/:id/components
    const componentsMatch = pathOnly.match(/^\/operator\/tours\/([^/]+)\/components$/);
    if (componentsMatch) {
      return <TourComponentsPage tourId={componentsMatch[1]} navigate={navigate} />;
    }

    // /operator/bookings
    if (pathOnly === '/operator/bookings') {
      return <OperatorBookingsPage navigate={navigate} />;
    }

    // /operator/partners
    if (pathOnly === '/operator/partners') {
      return <OperatorPartnersPage navigate={navigate} />;
    }

    // /operator/ledger
    if (pathOnly === '/operator/ledger') {
      return <OperatorLedgerPage navigate={navigate} />;
    }

    return <NotFoundPage navigate={navigate} />;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollProgress />
      <Navbar currentPath={currentPath} navigate={navigate} />

      <main className="flex-1">
        <ScrollReveal key={currentPath} />
        {renderRoute()}
      </main>

      <Footer navigate={navigate} />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
