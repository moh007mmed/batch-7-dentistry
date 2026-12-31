import React from 'react';
import { Award, BookOpen, Calendar, GraduationCap, HelpCircle, Layers, Send, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/images';
import { NEWS_ARTICLES } from '../data/news';
import { LIBRARY_RESOURCES } from '../data/library';
import { SKILLS_GUIDES } from '../data/skills';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { TOOTH_OF_WEEK_LIST } from '../data/tooth';
import { EVENTS_LIST } from '../data/events';

export default function HomePage({ isAr, t, DirArrow, navigate, setPage, setActiveArticleId, setActiveResource, setActiveSkill, setActiveEvent }) {
  const leadArticle = NEWS_ARTICLES[0];
  const sideArticles = NEWS_ARTICLES.slice(1);
  const featuredTooth = TOOTH_OF_WEEK_LIST[0];

  return (
    <div className="bg-white pb-8">
      {/* Editorial Hero Masthead */}
      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 lg:py-20 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#0369A1]">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{t.hero.badge}</span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] leading-[1.28] tracking-tight">
              {t.hero.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {t.hero.desc}
            </p>
            <p className="text-sm font-semibold text-[#0369A1] border-s-2 border-[#0369A1] ps-3">
              “{t.slogan}”
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => navigate('library')}
                className="w-full sm:w-auto justify-center px-6 py-3 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white font-bold text-sm transition-colors flex items-center gap-2"
              >
                <span>{t.hero.ctaPrimary}</span>
                <DirArrow className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('about')}
                className="w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#0F172A] font-bold text-sm transition-colors"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="space-y-3">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                <img
                  src={IMAGES.digital}
                  alt="Batch 7 Dentistry Editorial"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between text-xs text-slate-500 px-1">
                <span>{isAr ? 'العدد الافتتاحي • منصة الدفعة السابعة' : 'Inaugural Issue • Batch 7 Platform'}</span>
                <span className="font-semibold text-[#0369A1]">{t.brandSub}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Stats Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 py-5">
          {[
            { value: '9', label: t.stats.hubs, icon: Layers },
            { value: '6+', label: t.stats.resources, icon: BookOpen },
            { value: `${QUIZ_QUESTIONS.length}`, label: t.stats.questions, icon: HelpCircle },
            { value: '5', label: t.stats.memories, icon: Award },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="p-3 sm:p-4 rounded-xl bg-[#F8FAFC] border border-slate-100 flex items-center gap-3">
                <Icon className="w-5 h-5 text-[#0369A1] shrink-0" />
                <div>
                  <div className="text-2xl font-extrabold text-[#0F172A] leading-none">{stat.value}</div>
                  <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-20 pt-10 sm:pt-16">
        {/* Featured Editorial News (1 Large Lead Story + 2 Side Stories) */}
        <section className="space-y-8">
          <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#0369A1] mb-1">
                {isAr ? 'المجلة العلمية' : 'Scientific Journal'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">{t.sections.featuredNews}</h2>
            </div>
            <button onClick={() => navigate('news')} className="text-sm font-bold text-[#0369A1] hover:underline flex items-center gap-1 shrink-0">
              {t.common.viewAll}
              <DirArrow className="w-4 h-4" />
            </button>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <article
              onClick={() => { setPage('news'); setActiveArticleId(leadArticle.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="lg:col-span-7 group cursor-pointer space-y-4"
            >
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                <img src={leadArticle.image} alt="" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="font-bold text-[#0369A1]">{isAr ? leadArticle.categoryAr : leadArticle.category}</span>
                  <span>• {leadArticle.date}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] group-hover:text-[#0369A1] transition-colors leading-snug">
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
                  className="py-5 first:pt-0 group cursor-pointer grid grid-cols-12 gap-4 items-center"
                >
                  <div className="col-span-8 space-y-1.5">
                    <div className="text-[11px] font-bold text-[#0369A1]">{isAr ? art.categoryAr : art.category}</div>
                    <h4 className="font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#0369A1] transition-colors leading-snug">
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

        {/* Spotlight Split: Tooth of the Week + Weekly Quiz */}
        <section className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0369A1]">
                  <Sparkles className="w-4 h-4" />
                  {t.sections.toothTitle}
                </span>
                <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full">
                  FDI: {featuredTooth.fdi}
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#0F172A]">
                {isAr ? featuredTooth.nameAr : featuredTooth.nameEn}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {isAr ? featuredTooth.factsAr : featuredTooth.factsEn}
              </p>
              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-[11px] font-bold text-[#0369A1]">{t.tooth.roots}</div>
                  <div className="text-sm font-semibold text-[#0F172A] mt-1">{isAr ? featuredTooth.rootsAr : featuredTooth.rootsEn}</div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="text-[11px] font-bold text-[#0369A1]">{t.tooth.canals}</div>
                  <div className="text-sm font-semibold text-[#0F172A] mt-1">{isAr ? featuredTooth.canalsAr : featuredTooth.canalsEn}</div>
                </div>
              </div>
            </div>
            <button onClick={() => navigate('quiz')} className="self-start text-sm font-bold text-[#0369A1] hover:underline flex items-center gap-1.5">
              <span>{isAr ? 'اختبر فهمك لهذا السن' : 'Test your knowledge on this tooth'}</span>
              <DirArrow className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#BAE6FD] bg-[#F0F9FF] p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <HelpCircle className="w-8 h-8 text-[#0369A1]" />
              <h3 className="text-2xl font-extrabold text-[#0F172A]">{t.sections.quizTitle}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.sections.quizDesc}</p>
            </div>
            <button
              onClick={() => navigate('quiz')}
              className="w-full py-3 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <span>{isAr ? 'ابدأ الاختبار الآن' : 'Start Quiz Now'}</span>
              <DirArrow className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Featured Library */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <h2 className="text-2xl font-extrabold text-[#0F172A]">{t.sections.featuredLib}</h2>
            <button onClick={() => navigate('library')} className="text-sm font-bold text-[#0369A1] hover:underline flex items-center gap-1">
              {t.common.viewAll}
              <DirArrow className="w-4 h-4" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LIBRARY_RESOURCES.slice(0, 3).map((res) => (
              <div key={res.id} className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#0369A1]/50 transition-colors flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-[#0369A1]">{res.year} • {isAr ? res.subjectAr : res.subject}</span>
                    <span className="text-slate-400">{res.format}</span>
                  </div>
                  <h3 className="font-bold text-[#0F172A] leading-snug">{isAr ? res.titleAr : res.titleEn}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{isAr ? res.descAr : res.descEn}</p>
                </div>
                <button
                  onClick={() => { setPage('library'); setActiveResource(res); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="self-start text-xs font-bold text-[#0369A1] hover:underline inline-flex items-center gap-1"
                >
                  {t.library.openResource} <DirArrow className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Skills & Events */}
        <section className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-xl font-extrabold text-[#0F172A]">{t.sections.skillsTitle}</h2>
              <button onClick={() => navigate('skills')} className="text-xs font-bold text-[#0369A1] hover:underline">{t.common.viewAll}</button>
            </div>
            <div className="space-y-4">
              {SKILLS_GUIDES.map((sk) => (
                <button
                  key={sk.id}
                  onClick={() => setActiveSkill(sk)}
                  className="w-full text-start p-3 rounded-2xl border border-slate-200 hover:border-[#0369A1]/40 transition-colors flex items-center gap-4 bg-white"
                >
                  <img src={sk.image} alt="" className="w-20 h-20 rounded-xl object-cover shrink-0 border border-slate-100" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-[#0369A1]">{isAr ? sk.levelAr : sk.level}</div>
                    <div className="font-bold text-sm text-[#0F172A] mt-0.5 truncate">{isAr ? sk.titleAr : sk.titleEn}</div>
                    <div className="text-xs text-slate-500 mt-1 line-clamp-1">{isAr ? sk.summaryAr : sk.summaryEn}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-xl font-extrabold text-[#0F172A]">{t.sections.eventsTitle}</h2>
              <button onClick={() => navigate('events')} className="text-xs font-bold text-[#0369A1] hover:underline">{t.common.viewAll}</button>
            </div>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white px-5">
              {EVENTS_LIST.map((ev) => (
                <div key={ev.id} className="py-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-[#0369A1] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{ev.date}</span>
                    </div>
                    <div className="font-bold text-sm text-[#0F172A] truncate mt-0.5">{isAr ? ev.titleAr : ev.titleEn}</div>
                    <div className="text-xs text-slate-500 truncate">{isAr ? ev.locationAr : ev.locationEn}</div>
                  </div>
                  <button
                    onClick={() => setActiveEvent(ev)}
                    className="px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-[#0F172A] hover:border-[#0369A1] hover:text-[#0369A1] transition-colors shrink-0"
                  >
                    {isAr ? 'التفاصيل' : 'Details'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clean Editorial CTA */}
        <section className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 sm:p-12 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">{t.sections.finalCtaTitle}</h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">{t.sections.finalCtaDesc}</p>
          <button
            onClick={() => navigate('contact')}
            className="mt-2 px-7 py-3 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white font-bold text-sm transition-colors inline-flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>{t.sections.finalCtaBtn}</span>
          </button>
        </section>
      </div>
    </div>
  );
}
