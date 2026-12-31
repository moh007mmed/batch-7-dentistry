import React from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';

export default function QuizPage({ isAr, t, quizSubject, resetQuiz, filteredQuiz, quizIdx, setQuizIdx, quizAnswers, setQuizAnswers, quizSubmitted, setQuizSubmitted, quizScore, quizReviewMode, setQuizReviewMode }) {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.quiz.title}</h1>
              <p className="text-sm text-slate-600">{t.quiz.subtitle}</p>
            </div>

            {/* Subject Filter */}
            <div className="flex flex-wrap justify-center gap-2">
              {['All', 'Dental Anatomy', 'Endodontics', 'Operative', 'Prosthodontics'].map((subj) => (
                <button
                  key={subj}
                  onClick={() => resetQuiz(subj)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    quizSubject === subj
                      ? 'bg-[#0B2B45] text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {subj === 'All' ? t.common.all : subj}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/70 shadow-sm space-y-6">
              {!quizSubmitted ? (
                (() => {
                  const q = filteredQuiz[quizIdx];
                  const selected = quizAnswers[q.id];
                  const pct = Math.round(((quizIdx + 1) / filteredQuiz.length) * 100);
                  return (
                    <div className="space-y-6">
                      {/* Progress */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                          <span>{t.quiz.question} {quizIdx + 1} {t.quiz.of} {filteredQuiz.length}</span>
                          <span className="text-[#16A6A1]">{q.subject}</span>
                        </div>
                        <div className="h-2 bg-[#F3F8FC] rounded-full overflow-hidden">
                          <div className="h-full bg-[#16A6A1] transition-all duration-300" style={{ width: `${pct}%` }} />
                        </div>
                      </div>

                      <h2 className="text-lg sm:text-xl font-bold text-[#0B2B45] leading-relaxed">
                        {isAr ? q.questionAr : q.questionEn}
                      </h2>

                      <div className="space-y-3">
                        {(isAr ? q.optionsAr : q.optionsEn).map((opt, i) => {
                          const isChosen = selected === i;
                          return (
                            <button
                              key={i}
                              onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: i }))}
                              className={`w-full text-start p-4 rounded-2xl border-2 text-sm font-semibold transition-all flex items-center gap-3 ${
                                isChosen
                                  ? 'border-[#16A6A1] bg-[#16A6A1]/10 text-[#0B2B45]'
                                  : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                              }`}
                            >
                              <span
                                className={`w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 ${
                                  isChosen ? 'bg-[#16A6A1] text-white' : 'bg-[#F3F8FC] text-[#0B2B45]'
                                }`}
                              >
                                {String.fromCharCode(65 + i)}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Question dots */}
                      <div className="flex flex-wrap gap-2 justify-center pt-2">
                        {filteredQuiz.map((item, idx) => (
                          <button
                            key={item.id}
                            onClick={() => setQuizIdx(idx)}
                            className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                              idx === quizIdx
                                ? 'bg-[#0B2B45] text-white'
                                : quizAnswers[item.id] !== undefined
                                ? 'bg-[#16A6A1]/20 text-[#0B2B45]'
                                : 'bg-[#F3F8FC] text-slate-500'
                            }`}
                          >
                            {idx + 1}
                          </button>
                        ))}
                      </div>

                      {/* Nav buttons */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                        <button
                          disabled={quizIdx === 0}
                          onClick={() => setQuizIdx((v) => Math.max(0, v - 1))}
                          className="px-4 py-2.5 rounded-xl bg-[#F3F8FC] text-[#0B2B45] font-bold text-sm disabled:opacity-40"
                        >
                          {t.quiz.prev}
                        </button>

                        {quizIdx < filteredQuiz.length - 1 ? (
                          <button
                            onClick={() => setQuizIdx((v) => Math.min(filteredQuiz.length - 1, v + 1))}
                            className="px-5 py-2.5 rounded-xl bg-[#0B2B45] text-white font-bold text-sm"
                          >
                            {t.quiz.next}
                          </button>
                        ) : (
                          <button
                            onClick={() => setQuizSubmitted(true)}
                            className="px-6 py-2.5 rounded-xl bg-[#16A6A1] hover:bg-[#128E89] text-white font-bold text-sm shadow-md"
                          >
                            {t.quiz.submit}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div className="space-y-6">
                  <div className="text-center space-y-3 py-4">
                    <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-[#0B2B45] to-[#16A6A1] text-white flex flex-col items-center justify-center shadow-lg">
                      <span className="text-2xl font-extrabold">
                        {Math.round((quizScore / filteredQuiz.length) * 100)}%
                      </span>
                      <span className="text-[11px] opacity-85">
                        {quizScore}/{filteredQuiz.length}
                      </span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-[#0B2B45]">{t.quiz.scoreTitle}</h2>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <button
                        onClick={() => setQuizReviewMode((v) => !v)}
                        className="px-5 py-2.5 rounded-xl bg-[#0B2B45] text-white text-sm font-bold"
                      >
                        {t.quiz.review}
                      </button>
                      <button
                        onClick={() => resetQuiz()}
                        className="px-5 py-2.5 rounded-xl bg-[#F3F8FC] border border-slate-200 text-[#0B2B45] text-sm font-bold inline-flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-4 h-4" />
                        {t.quiz.retry}
                      </button>
                    </div>
                  </div>

                  {quizReviewMode && (
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      {filteredQuiz.map((q, idx) => {
                        const userAns = quizAnswers[q.id];
                        const isCorrect = userAns === q.answer;
                        return (
                          <div key={q.id} className="p-4 rounded-2xl bg-[#F3F8FC] space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-bold text-sm text-[#0B2B45]">
                                {idx + 1}. {isAr ? q.questionAr : q.questionEn}
                              </h3>
                              {isCorrect ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                              ) : (
                                <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                              )}
                            </div>
                            <p className="text-xs font-bold text-emerald-700">
                              {t.quiz.correct}: {(isAr ? q.optionsAr : q.optionsEn)[q.answer]}
                            </p>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              <strong>{t.quiz.explanation}:</strong> {isAr ? q.expAr : q.expEn}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
  );
}
