import React, { useEffect, useState } from 'react';
import { Globe, Search } from 'lucide-react';
import Batch7Logo from './Logo';

export default function Header({
  isAr,
  setLang,
  t,
  page,
  navigate,
  moreMenuOpen,
  setMoreMenuOpen,
  setSearchOpen,
}) {
  const [hasOpenedMore, setHasOpenedMore] = useState(() => {
    try {
      return localStorage.getItem('b7_more_opened') === '1';
    } catch {
      return false;
    }
  });
  const [showMoreHint, setShowMoreHint] = useState(false);

  useEffect(() => {
    if (hasOpenedMore) {
      setShowMoreHint(false);
      return;
    }

    const firstTimer = setTimeout(() => setShowMoreHint(true), 60000);
    const hideTimer = setTimeout(() => setShowMoreHint(false), 68000);
    const interval = setInterval(() => {
      setShowMoreHint(true);
      setTimeout(() => setShowMoreHint(false), 8000);
    }, 180000);

    return () => {
      clearTimeout(firstTimer);
      clearTimeout(hideTimer);
      clearInterval(interval);
    };
  }, [hasOpenedMore]);

  const handleToggleMore = () => {
    setShowMoreHint(false);
    if (!hasOpenedMore) {
      setHasOpenedMore(true);
      try {
        localStorage.setItem('b7_more_opened', '1');
      } catch {
        // ignore storage errors
      }
    }
    setMoreMenuOpen((v) => !v);
  };

  // Main 4 visible links (text-only, clean editorial typography)
  const mainNav = [
    { id: 'home', label: isAr ? 'الرئيسية' : 'Home' },
    { id: 'about', label: 'Batch 7' },
    { id: 'news', label: isAr ? 'أخبار طب الأسنان' : 'Dental News', mobileLabel: isAr ? 'الأخبار' : 'News' },
    { id: 'contact', label: isAr ? 'تواصل معنا' : 'Contact', mobileLabel: isAr ? 'تواصل' : 'Contact' },
  ];

  // Remaining 5 pages inside "More"
  const moreNav = [
    { id: 'library', label: isAr ? 'Dental Library — المكتبة' : 'Dental Library' },
    { id: 'skills', label: isAr ? 'Dental Skills — المهارات' : 'Dental Skills' },
    { id: 'quiz', label: isAr ? 'Dental Quiz — الاختبار' : 'Dental Quiz' },
    { id: 'gallery', label: isAr ? 'Batch Memories — الذكريات' : 'Batch Memories' },
    { id: 'events', label: isAr ? 'Events — الفعاليات' : 'Events' },
  ];

  const isMoreActive = moreNav.some((m) => m.id === page);

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Upper Brand Masthead (Pure White) */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
          <button
            onClick={() => navigate('home')}
            className="text-start focus:outline-none min-w-0"
          >
            <Batch7Logo />
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label={t.common.search}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-[#0C4A6E] transition-colors"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:border-[#0C4A6E] hover:text-[#0C4A6E] text-[11px] sm:text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Attached Top Navigation Bar (Rich Medical Blue + Crisp White Typography) */}
      <nav
        aria-label="Main Navigation"
        className="bg-[#0C4A6E] text-white border-b border-[#075985]"
      >
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 h-11 sm:h-12 flex items-center justify-between sm:justify-start gap-1 sm:gap-2">
          {mainNav.map((item) => {
            const active = page === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`relative h-full px-2 sm:px-4 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors flex items-center ${
                  active
                    ? 'text-white bg-white/10'
                    : 'text-sky-100/90 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="sm:hidden">{item.mobileLabel || item.label}</span>
                <span className="hidden sm:inline">{item.label}</span>
                {active && (
                  <span className="absolute bottom-0 inset-x-0 h-[3px] bg-[#7DD3FC]" />
                )}
              </button>
            );
          })}

          {/* More Dropdown Trigger */}
          <div className="relative h-full flex items-center">
            <button
              onClick={handleToggleMore}
              className={`relative h-full px-2.5 sm:px-4 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors flex items-center gap-1 ${
                isMoreActive || moreMenuOpen
                  ? 'text-white bg-white/15'
                  : 'text-sky-100/90 hover:text-white hover:bg-white/5'
              }`}
            >
              {showMoreHint && !hasOpenedMore && (
                <span className="absolute top-1.5 end-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7DD3FC] opacity-80" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7DD3FC]" />
                </span>
              )}
              <span>{t.nav.more}</span>
              <span className="text-[10px] leading-none">{moreMenuOpen ? '▴' : '▾'}</span>
              {isMoreActive && (
                <span className="absolute bottom-0 inset-x-0 h-[3px] bg-[#7DD3FC]" />
              )}
            </button>

            {/* One-time subtle floating hint */}
            {showMoreHint && !hasOpenedMore && !moreMenuOpen && (
              <div
                className={`absolute top-full mt-2 w-52 bg-[#0F172A] text-white text-[11px] font-medium rounded-lg px-3 py-2 shadow-xl z-50 border border-white/10 ${
                  isAr ? 'left-0' : 'right-0'
                }`}
              >
                {isAr
                  ? 'تصفّح "المزيد" للوصول للمكتبة والاختبارات'
                  : 'Open "More" for Library, Quiz & more'}
              </div>
            )}

            {/* Clean Text-Only Dropdown Menu */}
            {moreMenuOpen && (
              <div
                className={`absolute top-full mt-0 w-60 bg-white text-[#0F172A] rounded-b-xl shadow-xl border border-slate-200 border-t-0 py-1.5 z-50 ${
                  isAr ? 'left-0' : 'right-0'
                }`}
              >
                {moreNav.map((item) => {
                  const active = page === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigate(item.id)}
                      className={`w-full text-start px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                        active
                          ? 'bg-[#F0F9FF] text-[#0C4A6E] border-s-2 border-[#0C4A6E]'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-[#0C4A6E]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
