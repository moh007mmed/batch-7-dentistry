import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { TOOTH_OF_WEEK_LIST } from '../data/tooth';

export default function ToothOfWeekPage({ isAr, t, selectedToothId, setSelectedToothId, activeTooth, showToothAnswer, setShowToothAnswer }) {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.tooth.title}</h1>
              <p className="text-sm text-slate-600">{t.tooth.subtitle}</p>
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {TOOTH_OF_WEEK_LIST.map((tooth) => (
                <button
                  key={tooth.id}
                  onClick={() => { setSelectedToothId(tooth.id); setShowToothAnswer(false); }}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    selectedToothId === tooth.id
                      ? 'bg-[#0B2B45] text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {isAr ? tooth.nameAr : tooth.nameEn} ({tooth.fdi})
                </button>
              ))}
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/70 shadow-sm space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold text-[#16A6A1]">{t.tooth.notation}</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2B45] mt-1">
                    {isAr ? activeTooth.nameAr : activeTooth.nameEn}
                  </h2>
                </div>
                <div className="flex gap-2">
                  <div className="bg-[#0B2B45] text-white px-4 py-2 rounded-2xl text-center">
                    <div className="text-[10px] opacity-75">FDI</div>
                    <div className="font-extrabold text-sm">{activeTooth.fdi}</div>
                  </div>
                  <div className="bg-[#16A6A1] text-white px-4 py-2 rounded-2xl text-center">
                    <div className="text-[10px] opacity-85">Universal</div>
                    <div className="font-extrabold text-sm">{activeTooth.universal}</div>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-[#F3F8FC] rounded-2xl p-4">
                  <div className="text-xs font-bold text-[#16A6A1]">{t.tooth.roots}</div>
                  <div className="font-bold text-sm mt-1">{isAr ? activeTooth.rootsAr : activeTooth.rootsEn}</div>
                </div>
                <div className="bg-[#F3F8FC] rounded-2xl p-4">
                  <div className="text-xs font-bold text-[#16A6A1]">{t.tooth.canals}</div>
                  <div className="font-bold text-sm mt-1">{isAr ? activeTooth.canalsAr : activeTooth.canalsEn}</div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-bold text-[#0B2B45]">{t.tooth.surfaces}</h3>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {(isAr ? activeTooth.featuresAr : activeTooth.featuresEn).map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700 bg-[#F3F8FC]/60 p-3 rounded-xl">
                      <CheckCircle2 className="w-4 h-4 text-[#16A6A1] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#0B2B45] text-white rounded-2xl p-5 space-y-3">
                <div className="text-xs font-bold text-[#5EEAD4]">{t.tooth.quickCheck}</div>
                <p className="text-sm font-semibold">{isAr ? activeTooth.checkQAr : activeTooth.checkQEn}</p>
                {showToothAnswer ? (
                  <p className="text-sm text-[#5EEAD4] font-bold">
                    {isAr ? activeTooth.checkAnsAr : activeTooth.checkAnsEn}
                  </p>
                ) : (
                  <button
                    onClick={() => setShowToothAnswer(true)}
                    className="px-4 py-2 rounded-xl bg-[#16A6A1] text-white text-xs font-bold"
                  >
                    {isAr ? 'إظهار الإجابة' : 'Reveal Answer'}
                  </button>
                )}
              </div>
            </div>
          </section>
  );
}
