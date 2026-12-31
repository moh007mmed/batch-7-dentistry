import React from 'react';
import { Send } from 'lucide-react';

export default function ContactPage({ t, contactTab, setContactTab, formState, setFormState, handleContactSubmit }) {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-extrabold text-[#0B2B45]">{t.contact.title}</h1>
              <p className="text-sm text-slate-600">{t.contact.subtitle}</p>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/70 shadow-sm space-y-6">
              <div className="flex flex-wrap gap-2">
                {Object.entries(t.contact.tabs).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setContactTab(key)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      contactTab === key ? 'bg-[#0B2B45] text-white' : 'bg-[#F3F8FC] text-slate-600 hover:bg-slate-200/70'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">{t.contact.name}</label>
                    <input
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">{t.contact.email}</label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">{t.contact.subject}</label>
                  <input
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">{t.contact.message}</label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F8FC] border border-slate-200 text-sm focus:outline-none focus:border-[#16A6A1]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#16A6A1] hover:bg-[#128E89] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.contact.submit}</span>
                </button>
              </form>
            </div>
          </section>
  );
}
