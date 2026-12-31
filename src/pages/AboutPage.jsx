import React from 'react';
import { Compass, Eye, GraduationCap } from 'lucide-react';
import { TIMELINE_ITEMS } from '../data/timeline';

export default function AboutPage({ isAr, t }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">{t.about.title}</h1>
              <p className="text-slate-600">{t.about.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: t.about.whoWeAre, text: t.about.whoWeAreText, icon: GraduationCap },
                { title: t.about.vision, text: t.about.visionText, icon: Eye },
                { title: t.about.mission, text: t.about.missionText, icon: Compass },
              ].map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#0B63C4]/15 text-[#0B63C4] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-extrabold text-[#0F172A]">{card.title}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{card.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/70 shadow-sm space-y-6">
              <h2 className="text-2xl font-extrabold text-[#0F172A]">{t.about.timelineTitle}</h2>
              <div className="space-y-5">
                {TIMELINE_ITEMS.map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="w-16 shrink-0 px-2 py-1.5 rounded-xl bg-[#0F172A] text-white text-xs font-extrabold text-center">
                      {item.year}
                    </div>
                    <div className="flex-1 pb-5 border-b border-slate-100 last:border-b-0">
                      <h3 className="font-bold text-[#0F172A]">{isAr ? item.titleAr : item.titleEn}</h3>
                      <p className="text-sm text-slate-600 mt-1">{isAr ? item.descAr : item.descEn}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
  );
}
