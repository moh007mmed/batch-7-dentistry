import React from 'react';
import Batch7Logo from './Logo';

export default function Footer({ t, navigate }) {
  return (
    <footer className="bg-[#0B2B45] text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3 lg:col-span-2">
          <Batch7Logo light />
          <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">{t.footer.desc}</p>
          <p className="text-xs font-semibold text-[#5EEAD4]">“{t.slogan}”</p>
        </div>
        <div className="space-y-2.5">
          <div className="font-bold text-sm text-white">{t.footer.quickLinks}</div>
          <div className="flex flex-col items-start gap-1.5 text-xs text-slate-300">
            <button onClick={() => navigate('about')} className="hover:text-[#5EEAD4]">{t.nav.about}</button>
            <button onClick={() => navigate('library')} className="hover:text-[#5EEAD4]">{t.nav.library}</button>
            <button onClick={() => navigate('skills')} className="hover:text-[#5EEAD4]">{t.nav.skills}</button>
            <button onClick={() => navigate('quiz')} className="hover:text-[#5EEAD4]">{t.nav.quiz}</button>
          </div>
        </div>
        <div className="space-y-2.5">
          <div className="font-bold text-sm text-white">{t.footer.academic}</div>
          <div className="flex flex-col items-start gap-1.5 text-xs text-slate-300">
            <button onClick={() => navigate('tooth')} className="hover:text-[#5EEAD4]">{t.nav.tooth}</button>
            <button onClick={() => navigate('news')} className="hover:text-[#5EEAD4]">{t.nav.news}</button>
            <button onClick={() => navigate('events')} className="hover:text-[#5EEAD4]">{t.nav.events}</button>
            <button onClick={() => navigate('contact')} className="hover:text-[#5EEAD4]">{t.nav.contact}</button>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-slate-400">
        {t.footer.rights}
      </div>
    </footer>
  );
}
