import React, { useEffect, useState } from 'react';
import { IMAGES } from '../data/images';

export default function Hero({ isAr, t, navigate, cards }) {
  const slides = [
    {
      img: IMAGES.hero,
      labelEn: 'Ceramic Implantology',
      labelAr: 'التيجان والزرعات السنية',
    },
    {
      img: IMAGES.digital,
      labelEn: 'Digital Dentistry',
      labelAr: 'طب الأسنان الرقمي',
    },
    {
      img: IMAGES.carving,
      labelEn: 'Wax Carving Lab',
      labelAr: 'معامل نحت الأسنان',
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const info = isAr
    ? [
        ['Batch 7 Dentistry', '2026 — 2027'],
        ['El Obeid, Sudan', 'University of Kordofan'],
        ['طب الأسنان', 'علم ومهارة ومجتمع'],
      ]
    : [
        ['Batch 7 Dentistry', '2026 — 2027'],
        ['El Obeid, Sudan', 'University of Kordofan'],
        ['Dentistry', 'Science, skills, community'],
      ];

  return (
    <section className="relative text-white overflow-hidden bg-[#041F47]">
      {/* FULL-BLEED BACKGROUND IMAGES (Cross-fade + Gentle Breathing Zoom) */}
      <div className="absolute inset-0">
        {slides.map((slide, idx) => (
          <img
            key={slide.img}
            src={slide.img}
            alt={isAr ? slide.labelAr : slide.labelEn}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              idx === activeSlide ? 'opacity-100 hero-bg-zoom' : 'opacity-0'
            }`}
          />
        ))}
        {/* Serene calm medical-blue gradient overlay for ultra-clean readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#041F47]/95 via-[#07408F]/65 to-[#041F47]/75" />
        <div
          className={`absolute inset-0 ${
            isAr
              ? 'bg-gradient-to-l from-[#041F47]/80 via-transparent to-[#041F47]/35'
              : 'bg-gradient-to-r from-[#041F47]/80 via-transparent to-[#041F47]/35'
          }`}
        />
      </div>

      {/* FOREGROUND CONTENT */}
      <div className="relative z-10 max-w-[1440px] mx-auto grid lg:grid-cols-12 lg:grid-rows-[1fr_auto] min-h-[78svh] lg:min-h-[calc(100svh-108px)]">
        {/* Main Editorial Headline Column */}
        <div className="lg:col-span-8 flex flex-col justify-between gap-8 px-5 sm:px-10 py-10 sm:py-14">
          <div className="flex items-center justify-between gap-4 fade-up">
            <p className="max-w-sm text-xs sm:text-sm leading-7 text-sky-100/90">
              {t.hero.desc}
            </p>
          </div>

          <div className="space-y-6 fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-sky-100">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7DD3FC] animate-pulse" />
              <span>{isAr ? slides[activeSlide].labelAr : slides[activeSlide].labelEn}</span>
            </div>

            <h1 className="font-display text-[clamp(2.3rem,6vw,5.2rem)] leading-[1.2] font-light tracking-tight">
              <span className="text-sky-100/85 block">{isAr ? 'تعليم حديث' : 'Modern learning'}</span>
              <span className="font-bold text-white block">{isAr ? 'لابتسامة المستقبل' : 'for future smiles'}</span>
            </h1>

            <div className="flex flex-col sm:flex-row gap-3 pt-1 text-sm font-semibold">
              <button
                onClick={() => navigate('library')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white text-[#07408F] hover:bg-sky-50 active:scale-[0.98] transition-all shadow-lg shadow-black/20"
              >
                {t.hero.ctaPrimary}
              </button>
              <button
                onClick={() => navigate('about')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl border border-white/40 bg-white/5 backdrop-blur-sm hover:bg-white/15 active:scale-[0.98] transition-all"
              >
                Batch 7
              </button>
            </div>

            {/* Quiet Slide Switcher Dots */}
            <div className="flex items-center gap-2 pt-2">
              {slides.map((s, idx) => (
                <button
                  key={s.labelEn}
                  onClick={() => setActiveSlide(idx)}
                  aria-label={s.labelEn}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeSlide
                      ? 'w-8 bg-[#7DD3FC]'
                      : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Side Interactive Feature Cards (Glass Framed) */}
        <aside className="lg:col-span-4 lg:border-s border-white/15 flex flex-col justify-end p-5 sm:p-8 bg-[#041F47]/20 backdrop-blur-[2px]">
          <div className="text-[11px] uppercase tracking-widest font-semibold text-sky-200/80 mb-3">
            {isAr ? 'استكشف سريعاً' : 'Quick Explore'}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {cards.map((c) => (
              <button
                key={c.title}
                onClick={c.onClick}
                className="media-card relative aspect-[3/4] rounded-2xl overflow-hidden text-start border border-white/25 bg-[#041F47] group focus:outline-none"
              >
                <img
                  src={c.img}
                  alt={c.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#041F47]/90 via-[#041F47]/15 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-3 text-xs sm:text-sm font-semibold text-white group-hover:text-[#BAE6FD] transition-colors">
                  {c.title}
                </span>
              </button>
            ))}
          </div>
        </aside>

        {/* Bottom Architectural Metadata Strip */}
        <div className="lg:col-span-12 grid grid-cols-3 border-t border-white/20 bg-[#041F47]/45 backdrop-blur-md divide-x rtl:divide-x-reverse divide-white/15">
          {info.map(([a, b]) => (
            <div key={a} className="px-3 sm:px-10 py-4 text-[10px] sm:text-xs text-sky-100/85">
              <div className="font-semibold text-white truncate">{a}</div>
              <div className="truncate opacity-85">{b}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
