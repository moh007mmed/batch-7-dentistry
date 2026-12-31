import React from 'react';
import { Bookmark, BookmarkCheck, Search } from 'lucide-react';

export default function LibraryPage({ isAr, t, libSearch, setLibSearch, libYear, setLibYear, libType, setLibType, showSavedOnly, setShowSavedOnly, savedIds, filteredLibrary, toggleSaveResource, setActiveResource }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.library.title}</h1>
              <p className="text-sm text-slate-600">{t.library.subtitle}</p>
            </div>

            {/* Filter Toolbar */}
            <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/70 shadow-sm grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="relative">
                <Search className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${isAr ? 'right-3' : 'left-3'}`} />
                <input
                  value={libSearch}
                  onChange={(e) => setLibSearch(e.target.value)}
                  placeholder={t.common.search}
                  className={`w-full py-2.5 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1] ${
                    isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'
                  }`}
                />
              </div>

              <select
                value={libYear}
                onChange={(e) => setLibYear(e.target.value)}
                className="py-2.5 px-3 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1]"
              >
                <option value="All">{t.library.year}: {t.common.all}</option>
                {['Year 1', 'Year 2', 'Year 3', 'Year 4'].map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>

              <select
                value={libType}
                onChange={(e) => setLibType(e.target.value)}
                className="py-2.5 px-3 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1]"
              >
                <option value="All">{t.library.type}: {t.common.all}</option>
                {['Lecture Notes', 'Study Guide', 'Practical Manual', 'Past Exams', 'Reference'].map((ty) => (
                  <option key={ty} value={ty}>{ty}</option>
                ))}
              </select>

              <button
                onClick={() => setShowSavedOnly((v) => !v)}
                className={`py-2.5 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  showSavedOnly
                    ? 'bg-[#16A6A1] text-white'
                    : 'bg-[#F3F8FC] border border-slate-200 text-[#0B2B45] hover:bg-slate-100'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>{t.library.savedOnly} ({savedIds.length})</span>
              </button>
            </div>

            {/* Results Grid */}
            {filteredLibrary.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/70 space-y-3">
                <p className="text-slate-600 font-medium">{t.common.noResults}</p>
                <button
                  onClick={() => { setLibSearch(''); setLibYear('All'); setLibType('All'); setShowSavedOnly(false); }}
                  className="px-4 py-2 rounded-xl bg-[#0B2B45] text-white text-xs font-bold"
                >
                  {t.common.resetFilters}
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredLibrary.map((res) => {
                  const isSaved = savedIds.includes(res.id);
                  return (
                    <div key={res.id} className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#0B2B45] text-white">{res.year}</span>
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#16A6A1]/10 text-[#16A6A1]">
                              {isAr ? res.subjectAr : res.subject}
                            </span>
                          </div>
                          <button
                            onClick={() => toggleSaveResource(res.id)}
                            aria-label="Bookmark"
                            className={`p-1.5 rounded-lg transition-colors ${isSaved ? 'text-[#16A6A1] bg-[#16A6A1]/10' : 'text-slate-400 hover:bg-slate-100'}`}
                          >
                            {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                        </div>
                        <h3 className="font-bold text-[#0B2B45] leading-snug">{isAr ? res.titleAr : res.titleEn}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{isAr ? res.descAr : res.descEn}</p>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                          <span className="font-bold text-rose-600">{res.format} • {res.pages}</span>
                          <span>{res.updated}</span>
                        </div>
                        <button
                          onClick={() => setActiveResource(res)}
                          className="w-full py-2.5 rounded-xl bg-[#F3F8FC] hover:bg-[#0B2B45] hover:text-white text-[#0B2B45] font-bold text-xs transition-all"
                        >
                          {t.library.openResource}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
  );
}
