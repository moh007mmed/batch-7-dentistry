import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Calendar,
  ChevronDown,
  Globe,
  Grid,
  HelpCircle,
  Home,
  Image as ImageIcon,
  Mail,
  Newspaper,
  Search,
  Stethoscope,
  Users,
  X,
} from 'lucide-react';
import Batch7Logo from './Logo';

export default function Header({
  isAr,
  setLang,
  t,
  page,
  navigate,
  moreMenuOpen,
  setMoreMenuOpen,
  mobileMenuOpen,
  setMobileMenuOpen,
  setSearchOpen,
}) {
  // Check if the user has already opened "More" before
  const [hasOpenedMore, setHasOpenedMore] = useState(() => {
    try {
      return localStorage.getItem('b7_more_opened') === '1';
    } catch {
      return false;
    }
  });
  const [showMoreHint, setShowMoreHint] = useState(false);

  // Trigger a gentle one-time hint periodically until "More" is opened once
  useEffect(() => {
    if (hasOpenedMore) {
      setShowMoreHint(false);
      return;
    }

    const firstTimer = setTimeout(() => setShowMoreHint(true), 60000); // after 1 min
    const hideTimer = setTimeout(() => setShowMoreHint(false), 68000); // hide after 8 sec
    const interval = setInterval(() => {
      setShowMoreHint(true);
      setTimeout(() => setShowMoreHint(false), 8000);
    }, 180000); // repeat every 3 min until opened

    return () => {
      clearTimeout(firstTimer);
      clearTimeout(hideTimer);
      clearInterval(interval);
    };
  }, [hasOpenedMore]);

  const markMoreOpened = () => {
    setShowMoreHint(false);
    if (!hasOpenedMore) {
      setHasOpenedMore(true);
      try {
        localStorage.setItem('b7_more_opened', '1');
      } catch {
        // ignore storage errors
      }
    }
  };

  const handleToggleDesktopMore = () => {
    markMoreOpened();
    setMoreMenuOpen((v) => !v);
  };

  const handleToggleMobileMore = () => {
    markMoreOpened();
    setMobileMenuOpen((v) => !v);
  };

  // 4 Primary visible items
  const mainNav = [
    { id: 'home', label: isAr ? 'الرئيسية' : 'Home', short: isAr ? 'الرئيسية' : 'Home', icon: Home },
    { id: 'about', label: 'Batch 7', short: 'Batch 7', icon: Users },
    { id: 'news', label: isAr ? 'أخبار طب الأسنان' : 'Dental News', short: isAr ? 'الأخبار' : 'News', icon: Newspaper },
    { id: 'contact', label: isAr ? 'تواصل معنا' : 'Contact', short: isAr ? 'تواصل' : 'Contact', icon: Mail },
  ];

  // Remaining 5 pages inside "More"
  const moreNav = [
    { id: 'library', label: isAr ? 'Dental Library — المكتبة' : 'Dental Library', icon: BookOpen },
    { id: 'skills', label: isAr ? 'Dental Skills — المهارات' : 'Dental Skills', icon: Stethoscope },
    { id: 'quiz', label: isAr ? 'Dental Quiz — الاختبار' : 'Dental Quiz', icon: HelpCircle },
    { id: 'gallery', label: isAr ? 'Batch Memories — الذكريات' : 'Batch Memories', icon: ImageIcon },
    { id: 'events', label: isAr ? 'Events — الفعاليات' : 'Events', icon: Calendar },
  ];

  const isMoreActive = moreNav.some((m) => m.id === page);

  return (
    <>
      {/* Top Sticky Masthead */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-lg border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
          <button onClick={() => navigate('home')} className="text-start focus:outline-none min-w-0">
            <Batch7Logo />
          </button>

          {/* Desktop Pill Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#F8FAFC] border border-slate-200/80 rounded-2xl p-1">
            {mainNav.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#0369A1] shadow-sm ring-1 ring-slate-200/80'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="relative">
              <button
                onClick={handleToggleDesktopMore}
                className={`relative px-3.5 py-1.5 rounded-xl text-sm font-semibold flex items-center gap-1 transition-all whitespace-nowrap ${
                  isMoreActive || moreMenuOpen
                    ? 'bg-white text-[#0369A1] shadow-sm ring-1 ring-slate-200/80'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {showMoreHint && !hasOpenedMore && (
                  <span className="absolute -top-1 -end-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0284C7] opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#0369A1]" />
                  </span>
                )}
                <span>{t.nav.more}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${moreMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {showMoreHint && !hasOpenedMore && !moreMenuOpen && (
                <div
                  className={`absolute top-full mt-2.5 w-56 bg-[#0F172A] text-white text-xs font-medium rounded-xl px-3 py-2 shadow-lg z-50 ${
                    isAr ? 'left-0' : 'right-0'
                  }`}
                >
                  {isAr ? 'افتح "المزيد" للوصول للمكتبة والاختبارات' : 'Open "More" for Library, Quiz & more'}
                </div>
              )}

              {moreMenuOpen && (
                <div
                  className={`absolute top-full mt-2.5 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-1.5 z-50 ${
                    isAr ? 'left-0' : 'right-0'
                  }`}
                >
                  {moreNav.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => navigate(item.id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          page === item.id
                            ? 'bg-[#F0F9FF] text-[#0369A1] font-semibold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0 text-[#0369A1]" />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Search & Language Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label={t.common.search}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#0369A1] hover:text-[#0369A1] text-[11px] sm:text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Pill Bottom Navbar */}
      <div className="lg:hidden fixed bottom-3 inset-x-3 z-40 max-w-md mx-auto">
        {showMoreHint && !hasOpenedMore && !mobileMenuOpen && (
          <div className="mb-2 flex justify-end px-2">
            <div className="bg-[#0F172A] text-white text-[11px] font-semibold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
              <span>{isAr ? 'افتح "المزيد" للمكتبة والاختبارات' : 'Tap More for Library & Quiz'}</span>
            </div>
          </div>
        )}

        <nav
          aria-label="Mobile Navigation"
          className="bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-lg shadow-slate-900/10 rounded-2xl px-1.5 py-1.5"
        >
          <div className="grid grid-cols-5 gap-1">
            {mainNav.map((item) => {
              const Icon = item.icon;
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl transition-all ${
                    active
                      ? 'bg-[#0369A1] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="text-[10px] font-bold leading-none truncate max-w-full">
                    {item.short}
                  </span>
                </button>
              );
            })}

            <button
              onClick={handleToggleMobileMore}
              className={`relative flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl transition-all ${
                mobileMenuOpen || isMoreActive
                  ? 'bg-[#F0F9FF] text-[#0369A1] ring-1 ring-[#BAE6FD]'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {showMoreHint && !hasOpenedMore && (
                <span className="absolute top-1.5 end-2 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0284C7] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0369A1]" />
                </span>
              )}
              {mobileMenuOpen ? <X className="w-4 h-4 shrink-0" /> : <Grid className="w-4 h-4 shrink-0" />}
              <span className="text-[10px] font-bold leading-none">{t.nav.more}</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile "More" Bottom Sheet */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-sm flex items-end"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl border-t border-slate-200 p-5 pb-8 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto" />
            <div className="flex items-center justify-between">
              <div className="font-bold text-sm text-[#0F172A]">
                {isAr ? 'باقي الأقسام الأكاديمية' : 'More Academic Sections'}
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {moreNav.map((item) => {
                const active = page === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    className={`flex items-center gap-3 p-3.5 rounded-2xl text-sm font-semibold text-start transition-colors border ${
                      active
                        ? 'bg-[#F0F9FF] border-[#BAE6FD] text-[#0369A1]'
                        : 'bg-[#F8FAFC] border-slate-200/80 text-[#0F172A] hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0 text-[#0369A1]" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
