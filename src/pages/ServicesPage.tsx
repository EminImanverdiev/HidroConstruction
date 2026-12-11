import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ServiceIcon } from '../components/ServiceIcon';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../data/translations';
import { SERVICES } from '../data/services';

export const ServicesPage: React.FC = () => {
  const { t, tList } = useLanguage();

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={t(UI_TEXT.servicesEyebrow)}
        title={t(UI_TEXT.servicesHeading)}
        subtitle={t(UI_TEXT.heroSubtitle)}
        backgroundImage="/images/project-pipeline.jpg"
        breadcrumbCurrent={t(UI_TEXT.navServices)}
      />

      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={service.id}
                id={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-[#E7B73B]/50 transition-colors"
              >
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/11] shadow-lg">
                    <img
                      src={service.image}
                      alt={t(service.title)}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-[#090B0F]/90 backdrop-blur-md text-[#E7B73B] text-xs font-extrabold tracking-widest border border-[#E7B73B]/30">
                      {service.number}
                    </div>
                  </div>
                </div>

                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="inline-flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#090B0F] text-[#E7B73B] flex items-center justify-center">
                      <ServiceIcon name={service.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#b88116]">
                      {service.number} / 07
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                    {t(service.title)}
                  </h2>

                  <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {t(service.fullDesc)}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {tList(service.highlights).map((item, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2.5 text-sm font-medium text-slate-800 bg-white p-3 rounded-xl border border-slate-200/80"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#b88116] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#090B0F] hover:bg-[#E7B73B] text-white hover:text-[#090B0F] text-sm font-extrabold transition-colors"
                    >
                      <span>{t(UI_TEXT.ctaQuote)}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
