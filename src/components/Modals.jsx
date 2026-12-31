import React from 'react';
import { CheckCircle2, Info, MapPin, Search, X } from 'lucide-react';

export default function Modals({
  isAr,
  t,
  searchOpen,
  setSearchOpen,
  searchQuery,
  setSearchQuery,
  globalSearchResults,
  activeResource,
  setActiveResource,
  savedIds,
  toggleSaveResource,
  activeSkill,
  setActiveSkill,
  activeEvent,
  setActiveEvent,
  savedEvents,
  toggleSaveEvent,
  lightboxIdx,
  setLightboxIdx,
  filteredGallery,
  toast,
}) {
  return (
    <>
      {/* Global Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/60 backdrop-blur-sm p-4 flex items-start justify-center pt-20" onClick={() => setSearchOpen(false)}>
          <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl p-5 space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              <Search className="w-5 h-5 text-[#0369A1]" />
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                className="flex-1 text-sm focus:outline-none"
              />
              <button onClick={() => setSearchOpen(false)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto space-y-2">
              {searchQuery.trim() === '' ? (
                <p className="text-xs text-slate-400 text-center py-6">{t.common.searchPlaceholder}</p>
              ) : globalSearchResults.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6">{t.common.noResults}</p>
              ) : (
                globalSearchResults.map((res, idx) => (
                  <button
                    key={idx}
                    onClick={res.action}
                    className="w-full text-start p-3 rounded-xl hover:bg-[#F8FAFC] flex items-center justify-between gap-2"
                  >
                    <span className="text-sm font-semibold text-[#0F172A]">{res.label}</span>
                    <span className="text-[11px] font-bold text-[#0369A1] bg-[#0369A1]/10 px-2 py-0.5 rounded-full shrink-0">
                      {res.type}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Library Resource Modal */}
      {activeResource && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/60 backdrop-blur-sm p-4 flex items-center justify-center" onClick={() => setActiveResource(null)}>
          <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold text-[#0369A1]">{activeResource.year} • {isAr ? activeResource.subjectAr : activeResource.subject}</span>
                <h3 className="text-lg font-extrabold text-[#0F172A] mt-1">{isAr ? activeResource.titleAr : activeResource.titleEn}</h3>
              </div>
              <button onClick={() => setActiveResource(null)} className="p-1.5 rounded-xl hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{isAr ? activeResource.descAr : activeResource.descEn}</p>
            <div className="p-3.5 rounded-2xl bg-[#F8FAFC] text-xs text-slate-600 flex items-start gap-2">
              <Info className="w-4 h-4 text-[#0369A1] shrink-0 mt-0.5" />
              <span>{t.library.downloadInfo}</span>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => {
                  toggleSaveResource(activeResource.id);
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-bold"
              >
                {savedIds.includes(activeResource.id) ? t.common.saved : t.common.save}
              </button>
              <button
                onClick={() => setActiveResource(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600"
              >
                {t.common.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Skill Guide Modal */}
      {activeSkill && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/65 backdrop-blur-sm p-4 flex items-center justify-center" onClick={() => setActiveSkill(null)}>
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-[#0369A1]">{isAr ? activeSkill.levelAr : activeSkill.level} • {activeSkill.duration}</span>
                <h3 className="text-2xl font-extrabold text-[#0F172A] mt-1">{isAr ? activeSkill.titleAr : activeSkill.titleEn}</h3>
              </div>
              <button onClick={() => setActiveSkill(null)} className="p-1.5 rounded-xl hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <img src={activeSkill.image} alt="" className="w-full h-48 object-cover rounded-2xl" />
            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-bold text-[#0F172A] mb-1.5">{t.skills.objectives}</h4>
                <ul className="space-y-1 text-slate-700 list-disc list-inside">
                  {(isAr ? activeSkill.objectivesAr : activeSkill.objectivesEn).map((x, i) => <li key={i}>{x}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-[#0F172A] mb-1.5">{t.skills.tools}</h4>
                <div className="flex flex-wrap gap-2">
                  {(isAr ? activeSkill.toolsAr : activeSkill.toolsEn).map((x, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-[#F8FAFC] text-xs font-semibold">{x}</span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-bold text-[#0F172A] mb-1.5">{t.skills.steps}</h4>
                <ol className="space-y-1.5 text-slate-700 list-decimal list-inside">
                  {(isAr ? activeSkill.stepsAr : activeSkill.stepsEn).map((x, i) => <li key={i}>{x}</li>)}
                </ol>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-rose-50 text-rose-800">
                  <h4 className="font-bold text-xs mb-1.5">{t.skills.mistakes}</h4>
                  <ul className="space-y-1 text-xs list-disc list-inside">
                    {(isAr ? activeSkill.mistakesAr : activeSkill.mistakesEn).map((x, i) => <li key={i}>{x}</li>)}
                  </ul>
                </div>
                <div className="p-3.5 rounded-2xl bg-teal-50 text-teal-900">
                  <h4 className="font-bold text-xs mb-1.5">{t.skills.tips}</h4>
                  <ul className="space-y-1 text-xs list-disc list-inside">
                    {(isAr ? activeSkill.tipsAr : activeSkill.tipsEn).map((x, i) => <li key={i}>{x}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Event Details Modal */}
      {activeEvent && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/60 backdrop-blur-sm p-4 flex items-center justify-center" onClick={() => setActiveEvent(null)}>
          <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-bold text-[#0369A1]">{activeEvent.date}</span>
              <button onClick={() => setActiveEvent(null)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <h3 className="text-xl font-extrabold text-[#0F172A]">{isAr ? activeEvent.titleAr : activeEvent.titleEn}</h3>
            <p className="text-sm text-slate-600">{isAr ? activeEvent.descAr : activeEvent.descEn}</p>
            <div className="text-xs text-slate-500 flex items-center gap-1.5 bg-[#F8FAFC] p-3 rounded-xl">
              <MapPin className="w-4 h-4 text-[#0369A1]" />
              <span>{isAr ? activeEvent.locationAr : activeEvent.locationEn}</span>
            </div>
            <button
              onClick={() => toggleSaveEvent(activeEvent.id)}
              className="w-full py-2.5 rounded-xl bg-[#0369A1] text-white font-bold text-sm"
            >
              {savedEvents.includes(activeEvent.id) ? t.common.saved : t.common.save}
            </button>
          </div>
        </div>
      )}

      {/* Gallery Lightbox */}
      {lightboxIdx !== null && filteredGallery[lightboxIdx] && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/90 backdrop-blur-md p-4 flex items-center justify-center" onClick={() => setLightboxIdx(null)}>
          <div className="max-w-3xl w-full space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between text-white">
              <div className="font-bold text-sm">{isAr ? filteredGallery[lightboxIdx].titleAr : filteredGallery[lightboxIdx].titleEn}</div>
              <button onClick={() => setLightboxIdx(null)} className="p-2 rounded-xl bg-white/10 hover:bg-white/20">
                <X className="w-5 h-5" />
              </button>
            </div>
            <img src={filteredGallery[lightboxIdx].image} alt="" className="w-full max-h-[70vh] object-contain rounded-2xl bg-black/30" />
            <p className="text-xs text-slate-200 text-center">{isAr ? filteredGallery[lightboxIdx].descAr : filteredGallery[lightboxIdx].descEn}</p>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#0F172A] text-white px-5 py-3 rounded-2xl shadow-xl border border-white/15 text-xs sm:text-sm font-semibold flex items-center gap-2 max-w-[90vw]">
          <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
