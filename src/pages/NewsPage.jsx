import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NewsPage({ isAr, t, DirArrow, activeArticle, setActiveArticleId, newsFilter, setNewsFilter, filteredNews }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            {activeArticle ? (
              <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-sm">
                <div className="p-6 sm:p-8 space-y-6">
                  <button
                    onClick={() => setActiveArticleId(null)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16A6A1] hover:underline"
                  >
                    {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                    {t.common.back}
                  </button>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="px-3 py-1 rounded-full bg-[#16A6A1]/10 text-[#16A6A1] font-bold">
                        {isAr ? activeArticle.categoryAr : activeArticle.category}
                      </span>
                      <span>{activeArticle.date}</span>
                      <span>• {activeArticle.source}</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2B45]">
                      {isAr ? activeArticle.titleAr : activeArticle.titleEn}
                    </h1>
                  </div>
                  <div className="rounded-2xl overflow-hidden max-h-96 bg-slate-100">
                    <img src={activeArticle.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
                    {(isAr ? activeArticle.bodyAr : activeArticle.bodyEn).map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.nav.news}</h1>
                    <p className="text-sm text-slate-600 mt-1">{t.common.sampleNote}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['All', 'Digital Dentistry', 'AI in Dentistry', 'Clinical Education'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setNewsFilter(cat)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          newsFilter === cat
                            ? 'bg-[#0B2B45] text-white'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {cat === 'All' ? t.common.all : cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {filteredNews.map((art) => (
                    <article
                      key={art.id}
                      onClick={() => setActiveArticleId(art.id)}
                      className="cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-sm hover:shadow-lg transition-all flex flex-col"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                        <img src={art.image} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-[#16A6A1]">{isAr ? art.categoryAr : art.category}</span>
                            <span className="text-slate-500">{art.date}</span>
                          </div>
                          <h2 className="font-bold text-[#0B2B45] leading-snug">{isAr ? art.titleAr : art.titleEn}</h2>
                          <p className="text-xs text-slate-600 leading-relaxed">{isAr ? art.descAr : art.descEn}</p>
                        </div>
                        <span className="text-xs font-bold text-[#16A6A1] inline-flex items-center gap-1">
                          {t.common.readMore} <DirArrow className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
          </section>
  );
}
