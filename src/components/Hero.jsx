import React from 'react';
import { IMAGES } from '../data/images';

export default function Hero({ isAr, t, navigate, cards }) {
  const fade = 'radial-gradient(ellipse 50% 50% at center, #000 55%, transparent 100%)';
  const info = isAr
    ? [['الدفعة السابعة', '2026 — 2027'], ['الأبيض، السودان', 'جامعة كردفان'], ['طب الأسنان', 'علم ومهارة ومجتمع']]
    : [['Batch 7', '2026 — 2027'], ['El Obeid, Sudan', 'University of Kordofan'], ['Dentistry', 'Science, skills, community']];
  return (
    <section className="hero-bg text-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:min-h-[calc(100svh-108px)]">
        <div className="lg:col-span-8 grid lg:grid-cols-2 px-5 sm:px-10 pt-8 pb-6 gap-4">
          <div className="flex flex-col justify-between gap-6 relative z-10 order-2 lg:order-1">
            <p className="hidden lg:block max-w-[17rem] text-sm leading-7 text-blue-100">{t.hero.desc}</p>
            <div>
              <h1 className="font-display text-[clamp(2.7rem,6vw,5.6rem)] leading-[1.25] font-light">
                {isAr ? 'تعليم حديث' : 'Modern learning'}
                <span className="block font-bold">{isAr ? 'لابتسامة المستقبل' : 'for future smiles'}</span>
              </h1>
              <p className="lg:hidden mt-3 text-sm leading-7 text-blue-100">{t.hero.desc}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
                <button onClick={() => navigate('library')} className="px-7 py-3 bg-white text-[#07408F] hover:bg-cyan-50">{t.hero.ctaPrimary}</button>
                <button onClick={() => navigate('about')} className="px-7 py-3 border border-white/40 hover:bg-white/10">{t.hero.ctaSecondary}</button>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 flex items-center justify-center">
            <img src={IMAGES.hero} alt={isAr ? 'زرعة أسنان بتاج خزفي' : 'Dental implant with ceramic crown'}
              className="h-[360px] lg:h-[600px] w-auto saturate-150 brightness-110"
              style={{ maskImage: fade, WebkitMaskImage: fade }} />
          </div>
        </div>
        <aside className="lg:col-span-4 lg:border-s border-white/20 flex flex-col justify-end p-5 sm:p-8">
          <div className="grid grid-cols-2 gap-3">
            {cards.map((c) => (
              <button key={c.title} onClick={c.onClick} className="relative aspect-[3/4] overflow-hidden text-start group">
                <img src={c.img} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#041F47] p-3 pt-10 text-sm font-semibold">{c.title}</span>
              </button>
            ))}
          </div>
        </aside>
        <div className="lg:col-span-12 grid grid-cols-3 border-t border-white/20 divide-x rtl:divide-x-reverse divide-white/20">
          {info.map(([a, b]) => (
            <div key={a} className="px-3 sm:px-10 py-4 text-[11px] sm:text-sm text-blue-100">
              <div className="font-semibold text-white">{a}</div>{b}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
