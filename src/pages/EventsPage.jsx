import React from 'react';
import { MapPin } from 'lucide-react';

export default function EventsPage({ isAr, t, eventFilter, setEventFilter, filteredEvents, savedEvents, toggleSaveEvent, setActiveEvent }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1 className="text-3xl font-extrabold text-[#0F172A]">{t.sections.eventsTitle}</h1>
              <div className="flex flex-wrap gap-2">
                {['All', 'Workshop', 'Seminar', 'Community'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setEventFilter(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      eventFilter === cat ? 'bg-[#0F172A] text-white' : 'bg-white border border-slate-200 text-slate-600'
                    }`}
                  >
                    {cat === 'All' ? t.common.all : cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {filteredEvents.map((ev) => {
                const reminded = savedEvents.includes(ev.id);
                return (
                  <div key={ev.id} className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#0B63C4]/10 text-[#0B63C4] font-bold">
                          {isAr ? ev.categoryAr : ev.category}
                        </span>
                        <span className="font-bold text-slate-500">{ev.date}</span>
                      </div>
                      <h3 className="font-bold text-[#0F172A]">{isAr ? ev.titleAr : ev.titleEn}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{isAr ? ev.descAr : ev.descEn}</p>
                      <div className="text-xs text-slate-500 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#0B63C4]" />
                        <span>{isAr ? ev.locationAr : ev.locationEn}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setActiveEvent(ev)}
                        className="flex-1 py-2 rounded-xl bg-[#F8FAFC] text-[#0F172A] font-bold text-xs hover:bg-[#0F172A] hover:text-white transition-colors"
                      >
                        {isAr ? 'التفاصيل' : 'Details'}
                      </button>
                      <button
                        onClick={() => toggleSaveEvent(ev.id)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                          reminded ? 'bg-[#0B63C4] text-white' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {reminded ? t.common.saved : t.common.save}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
  );
}
