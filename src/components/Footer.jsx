import React from 'react';
import Batch7Logo from './Logo';

export default function Footer({ t, navigate }) {
  return (
    <footer className="bg-[#F8FAFC] border-t border-slate-200 mt-20 text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4 lg:col-span-2">
          <Batch7Logo />
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">{t.footer.desc}</p>
          <p className="text-xs font-semibold text-[#0369A1]">“{t.slogan}”</p>
        </div>
        <div className="space-y-3">
          <div className="font-bold text-xs uppercase tracking-wider text-slate-500">{t.footer.quickLinks}</div>
          <div className="flex flex-col items-start gap-2 text-sm text-slate-700">
            <button onClick={() => navigate('home')} className="hover:text-[#0369A1] transition-colors">{t.nav.home}</button>
            <button onClick={() => navigate('about')} className="hover:text-[#0369A1] transition-colors">{t.nav.about}</button>
            <button onClick={() => navigate('library')} className="hover:text-[#0369A1] transition-colors">{t.nav.library}</button>
            <button onClick={() => navigate('skills')} className="hover:text-[#0369A1] transition-colors">{t.nav.skills}</button>
          </div>
        </div>
        <div className="space-y-3">
          <div className="font-bold text-xs uppercase tracking-wider text-slate-500">{t.footer.academic}</div>
          <div className="flex flex-col items-start gap-2 text-sm text-slate-700">
            <button onClick={() => navigate('news')} className="hover:text-[#0369A1] transition-colors">{t.nav.news}</button>
            <button onClick={() => navigate('quiz')} className="hover:text-[#0369A1] transition-colors">{t.nav.quiz}</button>
            <button onClick={() => navigate('gallery')} className="hover:text-[#0369A1] transition-colors">{t.nav.gallery}</button>
            <button onClick={() => navigate('events')} className="hover:text-[#0369A1] transition-colors">{t.nav.events}</button>
            <button onClick={() => navigate('contact')} className="hover:text-[#0369A1] transition-colors">{t.nav.contact}</button>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 py-5 px-4 text-center text-xs text-slate-500">
        {t.footer.rights}
      </div>
    </footer>
  );
}
