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
  return (
    <div className="space-y-16 sm:space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-[#0B2B45] text-white">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(22,166,161,0.28),transparent_55%)]" />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 relative grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-teal-200">
                    <GraduationCap className="w-4 h-4 text-[#16A6A1]" />
                    <span>{t.hero.badge}</span>
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
                    {t.hero.title}
                  </h1>
                  <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                    {t.hero.desc}
                  </p>
                  <p className="text-sm font-semibold text-[#5EEAD4] italic">
                    “{t.slogan}”
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      onClick={() => navigate('library')}
                      className="px-6 py-3 rounded-xl bg-[#16A6A1] hover:bg-[#128E89] text-white font-bold text-sm shadow-lg shadow-[#16A6A1]/25 flex items-center gap-2 transition-all"
                    >
                      <span>{t.hero.ctaPrimary}</span>
                      <DirArrow className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigate('about')}
                      className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-all"
                    >
                      {t.hero.ctaSecondary}
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#071D30]">
                    <img
                      src={IMAGES.hero}
                      alt="Batch 7 Dentistry Hero Visual"
                      className="w-full h-auto max-w-full object-cover"
                    />
                    <div className="absolute bottom-3 inset-x-3 bg-[#0B2B45]/80 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-[#5EEAD4]">Batch 7 • U of K</div>
                        <div className="text-[11px] text-slate-200">{t.sloganEn}</div>
                      </div>
                      <Sparkles className="w-5 h-5 text-[#5EEAD4] shrink-0" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Stats Strip */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-24 relative z-10">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                {[
                  { value: '12', label: t.stats.hubs, icon: Layers, color: 'text-[#16A6A1]' },
                  { value: '6+', label: t.stats.resources, icon: BookOpen, color: 'text-[#0B2B45]' },
                  { value: `${QUIZ_QUESTIONS.length}`, label: t.stats.questions, icon: HelpCircle, color: 'text-[#16A6A1]' },
                  { value: '5', label: t.stats.memories, icon: Award, color: 'text-[#0B2B45]' },
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div key={i} className="bg-white rounded-2xl p-4 sm:p-5 shadow-md border border-slate-100 flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#F3F8FC] flex items-center justify-center shrink-0">
                        <Icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <div>
                        <div className="text-2xl font-extrabold text-[#0B2B45]">{stat.value}</div>
                        <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Welcome Intro */}
            <section className="max-w-4xl mx-auto px-4 text-center space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-[#16A6A1]/10 text-[#16A6A1] text-xs font-bold">
                {t.brand}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2B45]">
                {t.sections.welcomeTitle}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {t.sections.welcomeDesc}
              </p>
            </section>

            {/* Tooth of the Week + Quiz Split Spotlight */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/70 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16A6A1]/10 text-[#16A6A1] text-xs font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      {t.sections.toothTitle}
                    </span>
                    <span className="text-xs font-bold text-slate-500 bg-[#F3F8FC] px-3 py-1 rounded-full">
                      FDI: {TOOTH_OF_WEEK_LIST[0].fdi}
                    </span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0B2B45]">
                    {isAr ? TOOTH_OF_WEEK_LIST[0].nameAr : TOOTH_OF_WEEK_LIST[0].nameEn}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {isAr ? TOOTH_OF_WEEK_LIST[0].factsAr : TOOTH_OF_WEEK_LIST[0].factsEn}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3 pt-1">
                    <div className="bg-[#F3F8FC] rounded-2xl p-3.5">
                      <div className="text-xs font-bold text-[#16A6A1]">{t.tooth.roots}</div>
                      <div className="text-sm font-semibold mt-1">{isAr ? TOOTH_OF_WEEK_LIST[0].rootsAr : TOOTH_OF_WEEK_LIST[0].rootsEn}</div>
                    </div>
                    <div className="bg-[#F3F8FC] rounded-2xl p-3.5">
                      <div className="text-xs font-bold text-[#16A6A1]">{t.tooth.canals}</div>
                      <div className="text-sm font-semibold mt-1">{isAr ? TOOTH_OF_WEEK_LIST[0].canalsAr : TOOTH_OF_WEEK_LIST[0].canalsEn}</div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => navigate('tooth')}
                  className="self-start px-5 py-2.5 rounded-xl bg-[#0B2B45] hover:bg-[#123d61] text-white text-sm font-bold flex items-center gap-2 transition-all"
                >
                  <span>{t.common.readMore}</span>
                  <DirArrow className="w-4 h-4" />
                </button>
              </div>

              <div className="lg:col-span-5 bg-gradient-to-br from-[#0B2B45] to-[#114063] text-white rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#16A6A1]/25 flex items-center justify-center">
                    <HelpCircle className="w-6 h-6 text-[#5EEAD4]" />
                  </div>
                  <h3 className="text-2xl font-extrabold">{t.sections.quizTitle}</h3>
                  <p className="text-sm text-slate-200 leading-relaxed">{t.sections.quizDesc}</p>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {['Dental Anatomy', 'Endodontics', 'Operative', 'Prosthodontics'].map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => navigate('quiz')}
                  className="w-full py-3 rounded-xl bg-[#16A6A1] hover:bg-[#128E89] text-white font-bold text-sm transition-all flex items-center justify-center gap-2"
                >
                  <span>{isAr ? 'ابدأ الاختبار الأسبوعي' : 'Start Weekly Quiz'}</span>
                  <DirArrow className="w-4 h-4" />
                </button>
              </div>
            </section>

            {/* Featured News */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl font-extrabold text-[#0B2B45]">{t.sections.featuredNews}</h2>
                <button
                  onClick={() => navigate('news')}
                  className="text-sm font-bold text-[#16A6A1] hover:underline flex items-center gap-1"
                >
                  {t.common.viewAll}
                  <DirArrow className="w-4 h-4" />
                </button>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {NEWS_ARTICLES.map((art) => (
                  <article
                    key={art.id}
                    onClick={() => {
                      setPage('news');
                      setActiveArticleId(art.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-200/70 shadow-sm hover:shadow-xl transition-all flex flex-col"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                      <img
                        src={art.image}
                        alt={isAr ? art.titleAr : art.titleEn}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="font-bold text-[#16A6A1]">{isAr ? art.categoryAr : art.category}</span>
                          <span>{art.date}</span>
                        </div>
                        <h3 className="font-bold text-[#0B2B45] leading-snug group-hover:text-[#16A6A1] transition-colors">
                          {isAr ? art.titleAr : art.titleEn}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {isAr ? art.descAr : art.descEn}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#0B2B45] inline-flex items-center gap-1 pt-1">
                        {t.common.readMore} <DirArrow className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Featured Library Preview */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl font-extrabold text-[#0B2B45]">{t.sections.featuredLib}</h2>
                <button
                  onClick={() => navigate('library')}
                  className="text-sm font-bold text-[#16A6A1] hover:underline flex items-center gap-1"
                >
                  {t.common.viewAll}
                  <DirArrow className="w-4 h-4" />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {LIBRARY_RESOURCES.slice(0, 3).map((res) => (
                  <div
                    key={res.id}
                    className="bg-white rounded-2xl p-5 border border-slate-200/70 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F3F8FC] text-[#0B2B45]">
                          {res.year}
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-600">
                          {res.format}
                        </span>
                      </div>
                      <h3 className="font-bold text-[#0B2B45] text-sm leading-snug">
                        {isAr ? res.titleAr : res.titleEn}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {isAr ? res.descAr : res.descEn}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setPage('library');
                        setActiveResource(res);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full py-2 rounded-xl bg-[#F3F8FC] hover:bg-[#16A6A1] hover:text-white text-[#0B2B45] font-bold text-xs transition-all"
                    >
                      {t.library.openResource}
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Skills & Events Compact Row */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-extrabold text-[#0B2B45]">{t.sections.skillsTitle}</h2>
                  <button onClick={() => navigate('skills')} className="text-xs font-bold text-[#16A6A1] hover:underline">
                    {t.common.viewAll}
                  </button>
                </div>
                <div className="space-y-3">
                  {SKILLS_GUIDES.map((sk) => (
                    <button
                      key={sk.id}
                      onClick={() => setActiveSkill(sk)}
                      className="w-full text-start p-3 rounded-2xl bg-[#F3F8FC] hover:bg-[#e5f0f8] transition-colors flex items-center gap-3.5"
                    >
                      <img src={sk.image} alt="" className="w-16 h-16 rounded-xl object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] font-bold text-[#16A6A1]">{isAr ? sk.levelAr : sk.level}</div>
                        <div className="font-bold text-sm text-[#0B2B45] truncate">{isAr ? sk.titleAr : sk.titleEn}</div>
                        <div className="text-xs text-slate-500 truncate">{isAr ? sk.summaryAr : sk.summaryEn}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-extrabold text-[#0B2B45]">{t.sections.eventsTitle}</h2>
                  <button onClick={() => navigate('events')} className="text-xs font-bold text-[#16A6A1] hover:underline">
                    {t.common.viewAll}
                  </button>
                </div>
                <div className="space-y-3">
                  {EVENTS_LIST.map((ev) => (
                    <div
                      key={ev.id}
                      className="p-3.5 rounded-2xl border border-slate-100 hover:border-[#16A6A1]/40 transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-[#16A6A1] flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{ev.date}</span>
                        </div>
                        <div className="font-bold text-sm text-[#0B2B45] truncate mt-0.5">{isAr ? ev.titleAr : ev.titleEn}</div>
                        <div className="text-xs text-slate-500 truncate">{isAr ? ev.locationAr : ev.locationEn}</div>
                      </div>
                      <button
                        onClick={() => setActiveEvent(ev)}
                        className="px-3 py-1.5 rounded-xl bg-[#F3F8FC] text-xs font-bold text-[#0B2B45] hover:bg-[#0B2B45] hover:text-white transition-colors shrink-0"
                      >
                        {isAr ? 'التفاصيل' : 'Details'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Final CTA */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl bg-gradient-to-r from-[#0B2B45] via-[#0f395c] to-[#16A6A1] text-white p-8 sm:p-12 text-center space-y-4 shadow-lg">
                <h2 className="text-2xl sm:text-3xl font-extrabold">{t.sections.finalCtaTitle}</h2>
                <p className="text-sm sm:text-base text-slate-100 max-w-2xl mx-auto">{t.sections.finalCtaDesc}</p>
                <div className="pt-2">
                  <button
                    onClick={() => navigate('contact')}
                    className="px-7 py-3.5 rounded-xl bg-white text-[#0B2B45] hover:bg-[#F3F8FC] font-extrabold text-sm shadow-md transition-all inline-flex items-center gap-2"
                  >
                    <Send className="w-4 h-4 text-[#16A6A1]" />
                    <span>{t.sections.finalCtaBtn}</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
  );
}
