import React from 'react';

export default function GalleryPage({ isAr, t, galleryFilter, setGalleryFilter, filteredGallery, setLightboxIdx }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.sections.galleryTitle}</h1>
              <div className="flex flex-wrap gap-2">
                {['All', 'Labs', 'Innovation', 'Academic'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setGalleryFilter(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      galleryFilter === cat ? 'bg-[#0B2B45] text-white' : 'bg-white border border-slate-200 text-slate-600'
                    }`}
                  >
                    {cat === 'All' ? t.common.all : cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredGallery.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setLightboxIdx(idx)}
                  className="group text-start bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <div className="text-[11px] font-bold text-[#16A6A1]">{isAr ? item.categoryAr : item.category}</div>
                    <div className="font-bold text-sm text-[#0B2B45] mt-0.5">{isAr ? item.titleAr : item.titleEn}</div>
                  </div>
                </button>
              ))}
            </div>
          </section>
  );
}
