import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  FileSpreadsheet,
  MapPin,
  Clock,
  CheckCircle2,
  X,
  Send,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../data/translations';
import { VACANCIES, TENDERS } from '../data/careersAndTenders';
import { COMPANY } from '../data/company';

export const CareersPage: React.FC = () => {
  const { t, tList, lang } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'tenders' ? 'tenders' : 'vacancies';
  const [tab, setTab] = useState<'vacancies' | 'tenders'>(initialTab);
  const [modalTitle, setModalTitle] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const param = searchParams.get('tab');
    if (param === 'tenders' || param === 'vacancies') {
      setTab(param);
    }
  }, [searchParams]);

  const switchTab = (next: 'vacancies' | 'tenders') => {
    setTab(next);
    setSearchParams({ tab: next });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalTitle(null);
    }, 2200);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <PageHero
        eyebrow={t(UI_TEXT.careersEyebrow)}
        title={t(UI_TEXT.navCareers)}
        subtitle={tab === 'vacancies' ? t(UI_TEXT.vacanciesDesc) : t(UI_TEXT.tendersDesc)}
        backgroundImage="/images/about-engineering.jpg"
        breadcrumbCurrent={t(UI_TEXT.navCareers)}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <div className="inline-flex p-1.5 rounded-xl bg-white border border-slate-200 shadow-sm mb-10">
            <button
              type="button"
              onClick={() => switchTab('vacancies')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                tab === 'vacancies'
                  ? 'bg-[#090B0F] text-[#E7B73B] shadow'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>{t(UI_TEXT.vacanciesTitle)}</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab('tenders')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                tab === 'tenders'
                  ? 'bg-[#090B0F] text-[#E7B73B] shadow'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>{t(UI_TEXT.tendersTitle)}</span>
            </button>
          </div>

          {tab === 'vacancies' ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {VACANCIES.map((vac) => (
                <div
                  key={vac.id}
                  className="bg-white rounded-2xl p-7 border border-slate-200 hover:border-[#E7B73B]/60 shadow-sm flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-2.5 py-1 rounded-md bg-[#fdf9ec] text-[#916114] border border-[#E7B73B]/35 text-xs font-bold">
                        {t(vac.department)}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">{t(vac.type)}</span>
                    </div>

                    <h3 className="text-xl font-extrabold text-slate-900 mb-3">{t(vac.title)}</h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-5">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#b88116]" />
                        {t(vac.location)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#b88116]" />
                        {vac.deadline}
                      </span>
                    </div>

                    <ul className="space-y-2.5 mb-6">
                      {tList(vac.requirements).map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-[#b88116] shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalTitle(t(vac.title))}
                    className="w-full py-3 rounded-xl bg-[#090B0F] hover:bg-[#E7B73B] text-white hover:text-[#090B0F] text-sm font-extrabold transition-colors cursor-pointer"
                  >
                    {t(UI_TEXT.applyNow)}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {TENDERS.map((tender) => {
                const isOpen = tender.status === 'open';
                return (
                  <div
                    key={tender.id}
                    className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 hover:border-[#E7B73B]/60 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors"
                  >
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-extrabold font-mono">
                          {tender.code}
                        </span>
                        <span
                          className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                            isOpen
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {isOpen
                            ? lang === 'az'
                              ? 'Açıq Tender'
                              : lang === 'ru'
                                ? 'Открыт'
                                : 'Open Tender'
                            : lang === 'az'
                              ? 'Yekunlaşıb'
                              : lang === 'ru'
                                ? 'Завершён'
                                : 'Closed'}
                        </span>
                        <span className="text-xs font-semibold text-[#b88116]">
                          {t(tender.category)}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2">
                        {t(tender.title)}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {t(tender.description)}
                      </p>
                      <div className="mt-3 text-xs font-semibold text-slate-500">
                        {lang === 'az'
                          ? 'Son müraciət tarixi:'
                          : lang === 'ru'
                            ? 'Крайний срок:'
                            : 'Submission deadline:'}{' '}
                        <span className="text-slate-900">{tender.deadline}</span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <button
                        type="button"
                        disabled={!isOpen}
                        onClick={() => setModalTitle(`${tender.code} — ${t(tender.title)}`)}
                        className={`px-6 py-3.5 rounded-xl text-sm font-extrabold transition-colors ${
                          isOpen
                            ? 'bg-[#E7B73B] hover:bg-[#f0c755] text-[#090B0F] cursor-pointer'
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        {t(UI_TEXT.participateTender)}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Application / Proposal Modal */}
      <AnimatePresence>
        {modalTitle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalTitle(null)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E7B73B]/30"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#b88116]">
                    {tab === 'vacancies' ? t(UI_TEXT.vacanciesTitle) : t(UI_TEXT.tendersTitle)}
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1">{modalTitle}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalTitle(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                  <p className="text-base font-bold text-slate-900">{t(UI_TEXT.formSuccess)}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    required
                    type="text"
                    placeholder={t(UI_TEXT.formName)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#E7B73B] focus:outline-none text-sm"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      type="tel"
                      placeholder={t(UI_TEXT.formPhone)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#E7B73B] focus:outline-none text-sm"
                    />
                    <input
                      required
                      type="email"
                      placeholder={t(UI_TEXT.formEmail)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#E7B73B] focus:outline-none text-sm"
                    />
                  </div>
                  <textarea
                    rows={3}
                    placeholder={t(UI_TEXT.formMessage)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#E7B73B] focus:outline-none text-sm"
                  />
                  <p className="text-xs text-slate-500">
                    CV / Tender sənədlərini birbaşa{' '}
                    <a href={`mailto:${COMPANY.email}`} className="text-[#b88116] font-semibold">
                      {COMPANY.email}
                    </a>{' '}
                    ünvanına da göndərə bilərsiniz.
                  </p>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#E7B73B] hover:bg-[#f0c755] text-[#090B0F] font-extrabold text-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t(UI_TEXT.formSubmit)}</span>
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
