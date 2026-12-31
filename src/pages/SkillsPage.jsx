import React from 'react';
import { Clock } from 'lucide-react';
import { SKILLS_GUIDES } from '../data/skills';

export default function SkillsPage({ isAr, t, setActiveSkill }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.skills.title}</h1>
              <p className="text-sm text-slate-600">{t.skills.subtitle}</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {SKILLS_GUIDES.map((sk) => (
                <div key={sk.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-sm hover:shadow-lg transition-all flex flex-col">
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                    <img src={sk.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#16A6A1]/10 text-[#16A6A1]">{isAr ? sk.levelAr : sk.level}</span>
                        <span className="text-slate-500 flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{sk.duration}</span>
                      </div>
                      <h2 className="text-xl font-extrabold text-[#0B2B45]">{isAr ? sk.titleAr : sk.titleEn}</h2>
                      <p className="text-sm text-slate-600">{isAr ? sk.summaryAr : sk.summaryEn}</p>
                    </div>
                    <button
                      onClick={() => setActiveSkill(sk)}
                      className="self-start px-5 py-2.5 rounded-xl bg-[#0B2B45] hover:bg-[#16A6A1] text-white text-sm font-bold transition-colors"
                    >
                      {t.skills.openGuide}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
  );
}
