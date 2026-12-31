import React from 'react';
import { Calendar, HelpCircle, Send, Sparkles } from 'lucide-react';
import Hero from '../components/Hero';
import { IMAGES } from '../data/images';
import { NEWS_ARTICLES } from '../data/news';
import { LIBRARY_RESOURCES } from '../data/library';
import { SKILLS_GUIDES } from '../data/skills';
import { TOOTH_OF_WEEK_LIST } from '../data/tooth';
import { EVENTS_LIST } from '../data/events';

export default function HomePage({ isAr, t, DirArrow, navigate, setPage, setActiveArticleId, setActiveResource, setActiveSkill, setActiveEvent }) {
  const leadArticle = NEWS_ARTICLES[0];
  const sideArticles = NEWS_ARTICLES.slice(1);
  const featuredTooth = TOOTH_OF_WEEK_LIST[0];

  return (
    <div className="bg-white">
      <Hero isAr={isAr} t={t} navigate={navigate} cards={[
        { title: isAr ? 'نحت الشمع' : 'Wax carving', img: IMAGES.carving, onClick: () => setActiveSkill(SKILLS_GUIDES[0]) },
        { title: isAr ? 'طب الأسنان الرقمي' : 'Digital dentistry', img: IMAGES.digital, onClick: () => navigate('news') },
      ]} />

      {/* BELOW THE FOLD: CALM WHITE EDITORIAL JOURNAL */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-20 py-14 sm:py-20">
        {/* Featured Dental News */}
        <section className="space-y-8">
          <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#07408F] mb-1">Dental Journal</div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F172A]">{t.sections.featuredNews}</h2>
            </div>
            <button onClick={() => navigate('news')} className="text-sm font-bold text-[#07408F] hover:underline flex items-center gap-1 shrink-0">
              {t.common.viewAll} <DirArrow className="w-4 h-4" />
            </button>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <article
              onClick={() => { setPage('news'); setActiveArticleId(leadArticle.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="lg:col-span-7 media-card group cursor-pointer space-y-4 p-2 rounded-2xl"
            >
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                <img src={leadArticle.image} alt="" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="font-bold text-[#07408F]">{isAr ? leadArticle.categoryAr : leadArticle.category}</span>
                  <span>• {leadArticle.date}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] group-hover:text-[#07408F] transition-colors leading-snug">
                  {isAr ? leadArticle.titleAr : leadArticle.titleEn}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {isAr ? leadArticle.descAr : leadArticle.descEn}
                </p>
              </div>
            </article>

            <div className="lg:col-span-5 divide-y divide-slate-200">
              {sideArticles.map((art) => (
                <article
                  key={art.id}
                  onClick={() => { setPage('news'); setActiveArticleId(art.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="py-5 first:pt-0 media-card group cursor-pointer p-2 rounded-2xl grid grid-cols-12 gap-4 items-center"
                >
                  <div className="col-span-8 space-y-1.5">
                    <div className="text-[11px] font-bold text-[#07408F]">{isAr ? art.categoryAr : art.category}</div>
                    <h4 className="font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#07408F] transition-colors leading-snug">
                      {isAr ? art.titleAr : art.titleEn}
                    </h4>
                    <div className="text-[11px] text-slate-400">{art.date}</div>
                  </div>
                  <div className="col-span-4 aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                    <img src={art.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Tooth of the Week + Quiz */}
        <section className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#07408F]">
                  <Sparkles className="w-4 h-4" />
                  {t.sections.toothTitle}
                </span>
                <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full">
                  FDI: {featuredTooth.fdi}
                </span>
              </div>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#0F172A]">
                {isAr ? featuredTooth.nameAr : featuredTooth.nameEn}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isAr ? featuredTooth.factsAr : featuredTooth.factsEn}
              </p>
              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-[11px] font-bold text-[#07408F]">{t.tooth.roots}</div>
                  <div className="text-sm font-semibold text-[#0F172A] mt-1">{isAr ? featuredTooth.rootsAr : featuredTooth.rootsEn}</div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-[11px] font-bold text-[#07408F]">{t.tooth.canals}</div>
                  <div className="text-sm font-semibold text-[#0F172A] mt-1">{isAr ? featuredTooth.canalsAr : featuredTooth.canalsEn}</div>
                </div>
              </div>
            </div>
            <button onClick={() => navigate('quiz')} className="self-start text-sm font-bold text-[#07408F] hover:underline flex items-center gap-1.5">
              <span>{isAr ? 'اختبر فهمك في Dental Quiz' : 'Test your knowledge in Dental Quiz'}</span>
              <DirArrow className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#07408F] text-white p-6 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <HelpCircle className="w-8 h-8 text-[#9BE7FF]" />
              <h3 className="font-editorial text-2xl font-bold">{t.sections.quizTitle}</h3>
              <p className="text-sm text-sky-100/85 leading-relaxed">{t.sections.quizDesc}</p>
            </div>
            <button
              onClick={() => navigate('quiz')}
              className="w-full py-3 rounded-xl bg-white text-[#07408F] hover:bg-sky-50 font-bold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <span>{isAr ? 'ابدأ الاختبار الآن' : 'Start Quiz Now'}</span>
              <DirArrow className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Featured Library */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <h2 className="font-editorial text-2xl font-bold text-[#0F172A]">{t.sections.featuredLib}</h2>
            <button onClick={() => navigate('library')} className="text-sm font-bold text-[#07408F] hover:underline flex items-center gap-1">
              {t.common.viewAll} <DirArrow className="w-4 h-4" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LIBRARY_RESOURCES.slice(0, 3).map((res) => (
              <div key={res.id} className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#07408F]/40 transition-colors flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-[#07408F]">{res.year} • {isAr ? res.subjectAr : res.subject}</span>
                    <span className="text-slate-400">{res.format}</span>
                  </div>
                  <h3 className="font-bold text-[#0F172A] leading-snug">{isAr ? res.titleAr : res.titleEn}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{isAr ? res.descAr : res.descEn}</p>
                </div>
                <button
                  onClick={() => { setPage('library'); setActiveResource(res); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="self-start text-xs font-bold text-[#07408F] hover:underline inline-flex items-center gap-1"
                >
                  {t.library.openResource} <DirArrow className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Events */}
        <section className="space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#0F172A]">{t.sections.eventsTitle}</h2>
            <button onClick={() => navigate('events')} className="text-xs font-bold text-[#07408F] hover:underline">{t.common.viewAll}</button>
          </div>
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white px-5">
            {EVENTS_LIST.map((ev) => (
              <div key={ev.id} className="py-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#07408F] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{ev.date}</span>
                  </div>
                  <div className="font-bold text-sm text-[#0F172A] truncate mt-0.5">{isAr ? ev.titleAr : ev.titleEn}</div>
                  <div className="text-xs text-slate-500 truncate">{isAr ? ev.locationAr : ev.locationEn}</div>
                </div>
                <button
                  onClick={() => setActiveEvent(ev)}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-[#0F172A] hover:border-[#07408F] hover:text-[#07408F] transition-colors shrink-0"
                >
                  {isAr ? 'التفاصيل' : 'Details'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-8 sm:p-12 text-center space-y-4">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F172A]">{t.sections.finalCtaTitle}</h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">{t.sections.finalCtaDesc}</p>
          <button
            onClick={() => navigate('contact')}
            className="mt-2 px-7 py-3 rounded-xl bg-[#07408F] hover:bg-[#07408F] text-white font-bold text-sm transition-colors inline-flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>{t.sections.finalCtaBtn}</span>
          </button>
        </section>
      </div>
    </div>
  );
}
