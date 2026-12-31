import React from 'react';
import { COMMUNITY_PROFILES } from '../data/community';

export default function CommunityPage({ isAr, t }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.nav.community}</h1>
              <p className="text-slate-600 text-sm">{t.common.sampleNote}</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {COMMUNITY_PROFILES.map((p) => (
                <div key={p.id} className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm text-center space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#0B2B45] to-[#16A6A1] text-white font-extrabold text-lg flex items-center justify-center shadow-md">
                    {p.initials}
                  </div>
                  <div>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F3F8FC] text-[#16A6A1]">
                      {p.level}
                    </span>
                    <h3 className="font-bold text-sm text-[#0B2B45] mt-2">{isAr ? p.roleAr : p.roleEn}</h3>
                  </div>
                  <p className="text-xs font-semibold text-[#16A6A1]">{isAr ? p.interestsAr : p.interestsEn}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{isAr ? p.bioAr : p.bioEn}</p>
                </div>
              ))}
            </div>
          </section>
  );
}
