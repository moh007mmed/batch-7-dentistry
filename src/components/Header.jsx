import React from 'react';
import { ChevronDown, Globe, Menu, Search, X } from 'lucide-react';
import Batch7Logo from './Logo';

export default function Header({
  isAr,
  setLang,
  t,
  page,
  navigate,
  primaryNav,
  secondaryNav,
  moreMenuOpen,
  setMoreMenuOpen,
  mobileMenuOpen,
  setMobileMenuOpen,
  setSearchOpen,
}) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
        <button onClick={() => navigate('home')} className="text-start focus:outline-none min-w-0">
          <Batch7Logo />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {primaryNav.map((item) => {
            const active = page === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#0369A1]/10 text-[#0369A1]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="relative">
            <button
              onClick={() => setMoreMenuOpen((v) => !v)}
              className={`px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-1 transition-colors whitespace-nowrap ${
                secondaryNav.some((s) => s.id === page)
                  ? 'bg-[#0369A1]/10 text-[#0369A1]'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
              }`}
            >
              {t.nav.more}
              <ChevronDown className={`w-4 h-4 transition-transform ${moreMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            {moreMenuOpen && (
              <div
                className={`absolute top-full mt-2 w-52 bg-white rounded-xl shadow-lg border border-slate-200 p-1.5 z-50 ${
                  isAr ? 'left-0' : 'right-0'
                }`}
              >
                {secondaryNav.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigate(item.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        page === item.id
                          ? 'bg-[#F0F9FF] text-[#0369A1] font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={() => setSearchOpen(true)}
            aria-label={t.common.search}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            onClick={() => setLang(isAr ? 'en' : 'ar')}
            className="px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:border-[#0369A1] hover:text-[#0369A1] text-[11px] sm:text-xs font-bold flex items-center gap-1 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 shrink-0" />
            <span>{isAr ? 'EN' : 'عربي'}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Menu"
            className="lg:hidden p-2 rounded-lg text-[#0F172A] hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {[...primaryNav, ...secondaryNav].map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`px-3.5 py-3 rounded-xl text-sm font-semibold text-start transition-colors flex items-center justify-between ${
                  page === item.id
                    ? 'bg-[#0369A1] text-white'
                    : 'bg-[#F8FAFC] text-[#0F172A] hover:bg-slate-100'
                }`}
              >
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
