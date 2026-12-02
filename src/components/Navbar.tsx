import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import {
  Sun,
  Moon,
  LogOut,
  Compass,
  Menu,
  X,
  Mountain,
  Handshake,
  Briefcase,
  ChevronDown,
  LayoutDashboard,
  CalendarCheck,
  Award,
  Layers,
  FileSpreadsheet,
  ArrowRight,
  ShieldCheck,
  User,
} from 'lucide-react';
import { ConfirmModal } from './ConfirmModal';

interface NavbarProps {
  currentPath: string;
  navigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, navigate }) => {
  const { session, role, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portalsDropdownOpen, setPortalsDropdownOpen] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isOperator = role === 'Operator';
  const isBusiness = role === 'Business';

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
    setPortalsDropdownOpen(false);
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setPortalsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Smart navbar — compact + shadow once scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isPortalsActive =
    currentPath === '/tourist-market' ||
    currentPath === '/business-network' ||
    currentPath === '/guide-studio' ||
    currentPath === '/operator/ledger';

  return (
    <>
      <header className={`sticky top-0 z-40 bg-[#FDF9F3]/95 dark:bg-[#12100E]/95 backdrop-blur-md border-b border-[#ECE1D2] dark:border-[#26211D] transition-all duration-300 ${scrolled ? 'shadow-[0_8px_30px_-12px_rgba(28,22,15,0.3)]' : ''}`}>
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-6 transition-all duration-300 ${scrolled ? 'h-14' : 'h-16'}`}>
          
          {/* Left: Brand Monogram & Wordmark */}
          <div className="flex items-center gap-6 xl:gap-8 shrink-0">
            <button
              onClick={() => handleNavClick('/')}
              className="flex items-center gap-2.5 group text-left focus:outline-none cursor-pointer"
            >
              <img
                src="/logo.png"
                alt="Montera logo"
                className="w-9 h-9 rounded-xl object-cover shadow-sm ring-1 ring-black/5 group-hover:scale-105 transition-transform"
              />
              <span className="font-display font-bold text-xl tracking-tight text-[#1C160F] dark:text-[#EFEAE2]">
                {t.nav.brand}
              </span>
            </button>

            {/* Main Primary Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-semibold text-stone-600 dark:text-stone-300">
              {/* Home */}
              <button
                onClick={() => handleNavClick('/')}
                className={`px-3 py-1.5 rounded-lg transition-colors font-medium cursor-pointer ${
                  currentPath === '/'
                    ? 'text-[#E5590C] bg-orange-50/80 dark:bg-orange-950/40 font-bold'
                    : 'hover:text-[#1C160F] dark:hover:text-white hover:bg-stone-100/60 dark:hover:bg-stone-800/40'
                }`}
              >
                {t.nav.home}
              </button>

              {/* Browse Tours (/tours) */}
              <button
                onClick={() => handleNavClick('/tours')}
                className={`px-3 py-1.5 rounded-lg transition-colors font-medium flex items-center gap-1.5 cursor-pointer ${
                  currentPath === '/tours'
                    ? 'text-[#E5590C] bg-orange-50/80 dark:bg-orange-950/40 font-bold'
                    : 'hover:text-[#1C160F] dark:hover:text-white hover:bg-stone-100/60 dark:hover:bg-stone-800/40'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>{t.nav.browse}</span>
              </button>

              {/* Leaderboard */}
              <button
                onClick={() => handleNavClick('/leaderboard')}
                className={`px-3 py-1.5 rounded-lg transition-colors font-medium flex items-center gap-1.5 cursor-pointer ${
                  currentPath === '/leaderboard'
                    ? 'text-[#E5590C] bg-orange-50/80 dark:bg-orange-950/40 font-bold'
                    : 'hover:text-[#1C160F] dark:hover:text-white hover:bg-stone-100/60 dark:hover:bg-stone-800/40'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>{t.nav.leaderboard}</span>
              </button>

              {/* Role-Specific Navigation */}
              {role === 'User' && (
                <button
                  onClick={() => handleNavClick('/my-bookings')}
                  className={`px-3 py-1.5 rounded-lg transition-colors font-medium flex items-center gap-1.5 cursor-pointer ${
                    currentPath === '/my-bookings'
                      ? 'text-[#E5590C] bg-orange-50/80 dark:bg-orange-950/40 font-bold'
                      : 'hover:text-[#1C160F] dark:hover:text-white hover:bg-stone-100/60 dark:hover:bg-stone-800/40'
                  }`}
                >
                  <CalendarCheck className="w-3.5 h-3.5" />
                  <span>{t.nav.myBookings}</span>
                </button>
              )}

              {isOperator && (
                <>
                  <button
                    onClick={() => handleNavClick('/operator/dashboard')}
                    className={`px-3 py-1.5 rounded-lg transition-colors font-medium flex items-center gap-1.5 cursor-pointer ${
                      currentPath.startsWith('/operator') && currentPath !== '/operator/ledger'
                        ? 'text-[#E5590C] bg-orange-50/80 dark:bg-orange-950/40 font-bold'
                        : 'hover:text-[#1C160F] dark:hover:text-white hover:bg-stone-100/60 dark:hover:bg-stone-800/40'
                    }`}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>{t.nav.operatorDashboard}</span>
                  </button>

                  <button
                    onClick={() => handleNavClick('/operator/ledger')}
                    className={`px-3 py-1.5 rounded-lg transition-colors font-medium flex items-center gap-1.5 cursor-pointer ${
                      currentPath === '/operator/ledger'
                        ? 'text-[#E5590C] bg-orange-50/80 dark:bg-orange-950/40 font-bold'
                        : 'hover:text-[#1C160F] dark:hover:text-white hover:bg-stone-100/60 dark:hover:bg-stone-800/40'
                    }`}
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    <span>{t.nav.ledger}</span>
                  </button>
                </>
              )}

              {isBusiness && (
                <>
                  <button
                    onClick={() => handleNavClick('/business/dashboard')}
                    className={`px-3 py-1.5 rounded-lg transition-colors font-medium flex items-center gap-1.5 cursor-pointer ${
                      currentPath.startsWith('/business')
                        ? 'text-[#E5590C] bg-orange-50/80 dark:bg-orange-950/40 font-bold'
                        : 'hover:text-[#1C160F] dark:hover:text-white hover:bg-stone-100/60 dark:hover:bg-stone-800/40'
                    }`}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>{t.nav.businessDashboard}</span>
                  </button>

                  <button
                    onClick={() => handleNavClick('/business-network')}
                    className={`px-3 py-1.5 rounded-lg transition-colors font-medium flex items-center gap-1.5 cursor-pointer ${
                      currentPath === '/business-network'
                        ? 'text-[#E5590C] bg-orange-50/80 dark:bg-orange-950/40 font-bold'
                        : 'hover:text-[#1C160F] dark:hover:text-white hover:bg-stone-100/60 dark:hover:bg-stone-800/40'
                    }`}
                  >
                    <Handshake className="w-3.5 h-3.5" />
                    <span>{t.nav.businessConnect}</span>
                  </button>
                </>
              )}

              {/* Portals & Ecosystem Dropdown Menu */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setPortalsDropdownOpen(!portalsDropdownOpen)}
                  className={`px-3 py-1.5 rounded-lg transition-all font-medium flex items-center gap-1.5 cursor-pointer ${
                    isPortalsActive || portalsDropdownOpen
                      ? 'text-[#E5590C] bg-orange-50/80 dark:bg-orange-950/40 font-bold'
                      : 'hover:text-[#1C160F] dark:hover:text-white hover:bg-stone-100/60 dark:hover:bg-stone-800/40'
                  }`}
                  aria-expanded={portalsDropdownOpen}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{t.nav.portals}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      portalsDropdownOpen ? 'rotate-180 text-[#E5590C]' : 'text-stone-400'
                    }`}
                  />
                </button>

                {/* Dropdown Card */}
                {portalsDropdownOpen && (
                  <div className="absolute left-0 mt-2 w-80 rounded-2xl bg-white dark:bg-[#1A1613] border border-[#ECE1D2] dark:border-[#2C2723] shadow-xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-3 py-2 border-b border-stone-100 dark:border-stone-800/80 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                        {t.nav.portalsSubtitle}
                      </span>
                    </div>

                    {/* Tourist Market */}
                    <button
                      onClick={() => handleNavClick('/tourist-market')}
                      className={`w-full text-left p-2.5 rounded-xl transition-all flex items-start gap-3 group cursor-pointer ${
                        currentPath === '/tourist-market'
                          ? 'bg-orange-50 dark:bg-orange-950/50'
                          : 'hover:bg-stone-50 dark:hover:bg-stone-800/60'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-xs font-bold text-stone-900 dark:text-stone-100">
                            {t.nav.touristMarket}
                          </span>
                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400">
                            Market
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-500 dark:text-stone-400 line-clamp-1 mt-0.5">
                          {t.sections.touristMarketDesc}
                        </p>
                      </div>
                    </button>

                    {/* Business Network */}
                    <button
                      onClick={() => handleNavClick('/business-network')}
                      className={`w-full text-left p-2.5 rounded-xl transition-all flex items-start gap-3 group cursor-pointer ${
                        currentPath === '/business-network'
                          ? 'bg-orange-50 dark:bg-orange-950/50'
                          : 'hover:bg-stone-50 dark:hover:bg-stone-800/60'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-xs font-bold text-stone-900 dark:text-stone-100">
                            {t.nav.businessConnect}
                          </span>
                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400">
                            B2B
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-500 dark:text-stone-400 line-clamp-1 mt-0.5">
                          {t.sections.businessHubDesc}
                        </p>
                      </div>
                    </button>

                    {/* Guide Studio */}
                    <button
                      onClick={() => handleNavClick('/guide-studio')}
                      className={`w-full text-left p-2.5 rounded-xl transition-all flex items-start gap-3 group cursor-pointer ${
                        currentPath === '/guide-studio'
                          ? 'bg-orange-50 dark:bg-orange-950/50'
                          : 'hover:bg-stone-50 dark:hover:bg-stone-800/60'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-xs font-bold text-stone-900 dark:text-stone-100">
                            {t.nav.guideStudio}
                          </span>
                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400">
                            Pro
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-500 dark:text-stone-400 line-clamp-1 mt-0.5">
                          {t.sections.guideStudioDesc}
                        </p>
                      </div>
                    </button>

                    {/* Operator Onboarding / Registration CTA for non-operators */}
                    {!isAuthenticated && (
                      <div className="pt-2 mt-1 border-t border-stone-100 dark:border-stone-800/80">
                        <button
                          onClick={() => handleNavClick('/register?role=Operator')}
                          className="w-full text-left p-2 rounded-xl bg-orange-50/70 dark:bg-orange-950/30 hover:bg-orange-100/70 dark:hover:bg-orange-950/60 text-[#E5590C] transition-all flex items-center justify-between cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4" />
                            <span className="text-xs font-bold">{t.nav.registerAsOperator}</span>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Right Section: Utility & Authenticated Identity */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Language Selector */}
            <LanguageSelector />

            {/* Theme Toggle (Dark / Light) */}
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-xl border border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-900/80 text-stone-700 dark:text-stone-300 hover:text-[#E5590C] transition-all cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[#E5590C]" />
              )}
            </button>

            {/* Auth State & User Controls */}
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <div
                  onClick={() => handleNavClick(isOperator ? '/operator/dashboard' : '/my-bookings')}
                  className="flex items-center gap-2 pl-2 pr-2.5 py-1 rounded-xl bg-stone-100 dark:bg-stone-800/60 hover:bg-stone-200/60 dark:hover:bg-stone-800 cursor-pointer transition-colors border border-stone-200/60 dark:border-stone-700/50"
                  title={`${session?.displayName} (${isOperator ? t.nav.operatorRole : t.nav.hikerRole})`}
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white ${
                    isOperator ? 'bg-stone-900 dark:bg-stone-700' : 'bg-[#E5590C]'
                  }`}>
                    {session?.displayName?.charAt(0) || 'U'}
                  </div>
                  <div className="hidden md:flex flex-col text-left">
                    <span className="text-xs font-bold text-stone-800 dark:text-stone-200 max-w-[100px] truncate leading-tight">
                      {session?.displayName}
                    </span>
                    <span className={`text-[10px] font-semibold leading-tight flex items-center gap-0.5 ${
                      isOperator ? 'text-[#E5590C]' : 'text-emerald-600 dark:text-emerald-400'
                    }`}>
                      {isOperator ? <Mountain className="w-2.5 h-2.5" /> : isBusiness ? <Briefcase className="w-2.5 h-2.5" /> : <Compass className="w-2.5 h-2.5" />}
                      {isOperator ? t.nav.operatorRole : isBusiness ? t.nav.businessRole : t.nav.hikerRole}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setLogoutConfirmOpen(true)}
                  title={t.nav.signOut}
                  className="p-2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 rounded-lg transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={() => handleNavClick('/login')}
                  className="px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:text-[#E5590C] transition-colors cursor-pointer"
                >
                  {t.nav.signIn}
                </button>
                <button
                  onClick={() => handleNavClick('/register')}
                  className="px-3 sm:px-3.5 py-1.5 text-xs font-bold text-white bg-[#E5590C] hover:bg-[#C2470A] rounded-xl transition-all shadow-xs cursor-pointer active:scale-95"
                >
                  {t.nav.join}
                </button>
              </div>
            )}

            {/* Mobile Hamburger Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-stone-700 dark:text-stone-200" />}
            </button>
          </div>
        </div>

        {/* Mobile Full Clean Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-[#161311] px-4 pt-3 pb-6 space-y-3 shadow-2xl">
            
            {/* If Authenticated: User Status Card */}
            {isAuthenticated && (
              <div className="flex items-center justify-between p-3 rounded-xl bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white ${
                    isOperator ? 'bg-stone-900' : 'bg-[#E5590C]'
                  }`}>
                    {session?.displayName?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-stone-900 dark:text-stone-100 block">
                      {session?.displayName}
                    </span>
                    <span className="text-[10px] text-stone-500 flex items-center gap-1 font-semibold">
                      {isOperator ? t.nav.operatorRole : isBusiness ? t.nav.businessRole : t.nav.hikerRole}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setLogoutConfirmOpen(true)}
                  className="text-xs font-semibold text-red-600 hover:text-red-700"
                >
                  {t.nav.signOut}
                </button>
              </div>
            )}

            {/* Primary Nav Links */}
            <div className="space-y-1">
              <button
                onClick={() => handleNavClick('/')}
                className="w-full text-left py-2 px-3 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800"
              >
                {t.nav.home}
              </button>
              <button
                onClick={() => handleNavClick('/tours')}
                className="w-full text-left py-2 px-3 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800"
              >
                {t.nav.browse}
              </button>
              <button
                onClick={() => handleNavClick('/leaderboard')}
                className="w-full text-left py-2 px-3 rounded-lg text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800"
              >
                {t.nav.leaderboard}
              </button>

              {role === 'User' && (
                <button
                  onClick={() => handleNavClick('/my-bookings')}
                  className="w-full text-left py-2 px-3 rounded-lg text-sm font-semibold text-[#E5590C] hover:bg-orange-50 dark:hover:bg-orange-950/40"
                >
                  {t.nav.myBookings}
                </button>
              )}

              {isOperator && (
                <>
                  <button
                    onClick={() => handleNavClick('/operator/dashboard')}
                    className="w-full text-left py-2 px-3 rounded-lg text-sm font-semibold text-[#E5590C] hover:bg-orange-50 dark:hover:bg-orange-950/40"
                  >
                    {t.nav.operatorDashboard}
                  </button>
                  <button
                    onClick={() => handleNavClick('/operator/ledger')}
                    className="w-full text-left py-2 px-3 rounded-lg text-sm font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800"
                  >
                    {t.nav.ledger}
                  </button>
                </>
              )}

              {isBusiness && (
                <>
                  <button
                    onClick={() => handleNavClick('/business/dashboard')}
                    className="w-full text-left py-2 px-3 rounded-lg text-sm font-semibold text-[#E5590C] hover:bg-orange-50 dark:hover:bg-orange-950/40"
                  >
                    {t.nav.businessDashboard}
                  </button>
                  <button
                    onClick={() => handleNavClick('/business-network')}
                    className="w-full text-left py-2 px-3 rounded-lg text-sm font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800"
                  >
                    {t.nav.businessConnect}
                  </button>
                </>
              )}
            </div>

            {/* Portals Section */}
            <div className="pt-2 border-t border-stone-100 dark:border-stone-800/80 space-y-1">
              <div className="px-3 py-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  {t.nav.portals} & Services
                </span>
              </div>
              <button
                onClick={() => handleNavClick('/tourist-market')}
                className="w-full text-left py-2 px-3 rounded-lg text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 flex items-center justify-between"
              >
                <span>
                  {t.nav.touristMarket}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
              </button>
              <button
                onClick={() => handleNavClick('/business-network')}
                className="w-full text-left py-2 px-3 rounded-lg text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 flex items-center justify-between"
              >
                <span>
                  {t.nav.businessConnect}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
              </button>
              <button
                onClick={() => handleNavClick('/guide-studio')}
                className="w-full text-left py-2 px-3 rounded-lg text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 flex items-center justify-between"
              >
                <span>
                  {t.nav.guideStudio}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
              </button>

              {!isAuthenticated && (
                <button
                  onClick={() => handleNavClick('/register?role=Operator')}
                  className="w-full text-left py-2 px-3 rounded-lg text-sm font-bold text-[#E5590C] hover:bg-orange-50 dark:hover:bg-orange-950/40 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    {t.nav.forOperators}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Sign Out Confirmation Modal */}
      <ConfirmModal
        isOpen={logoutConfirmOpen}
        title={t.nav.signOut}
        message={t.nav.signOutConfirmMessage}
        confirmLabel={t.nav.signOut}
        cancelLabel={t.common.cancel}
        isDestructive={true}
        onConfirm={() => {
          logout();
          setLogoutConfirmOpen(false);
        }}
        onCancel={() => setLogoutConfirmOpen(false)}
      />
    </>
  );
};
