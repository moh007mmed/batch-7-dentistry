import React from 'react';
import { Lightbulb, Microscope } from 'lucide-react';
import { IMAGES } from '../data/images';

export default function ResearchPage({ isAr, t }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="grid lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/70 shadow-sm">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16A6A1]/10 text-[#16A6A1] text-xs font-bold">
                  <Microscope className="w-3.5 h-3.5" />
                  {t.nav.research}
                </span>
                <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.sections.researchTitle}</h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {isAr
                    ? 'مساحة مخصصة لأفكار الأبحاث الطلابية، تطورات الذكاء الاصطناعي، طب الأسنان الرقمي، ومشاريع التخرج داخل كلية طب الأسنان بجامعة كردفان.'
                    : 'Dedicated to student research ideas, AI diagnostics, digital dentistry workflows, and undergraduate thesis collaboration.'}
                </p>
              </div>
              <div className="lg:col-span-5 rounded-2xl overflow-hidden shadow-md">
                <img src={IMAGES.digital} alt="Digital dentistry research" className="w-full h-auto object-cover" />
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { titleAr: 'الذكاء الاصطناعي في الأشعة', titleEn: 'AI Caries Detection', descAr: 'مقارنة دقة قراءة الطلاب لصورة الأشعة المجنّحة مع النماذج المساعدة.', descEn: 'Comparing student bitewing accuracy with AI-assisted screening tools.' },
                { titleAr: 'صحة الفم في المجتمع', titleEn: 'Community Oral Health', descAr: 'دراسات مسحية حول الوعي بصحة الفم والوقاية في ولاية شمال كردفان.', descEn: 'Preventive oral hygiene awareness surveys across local schools.' },
                { titleAr: 'المواد السنية الحديثة', titleEn: 'Biomaterials & Composites', descAr: 'تقييم استقرار الألوان وجودة التلميع في حشوات الكومبوزيت النانوية.', descEn: 'Evaluating polish retention and color stability of nanohybrid composites.' },
              ].map((r, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200/70 shadow-sm space-y-2.5">
                  <Lightbulb className="w-6 h-6 text-[#16A6A1]" />
                  <h3 className="font-bold text-[#0B2B45]">{isAr ? r.titleAr : r.titleEn}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{isAr ? r.descAr : r.descEn}</p>
                </div>
              ))}
            </div>
          </section>
  );
}
