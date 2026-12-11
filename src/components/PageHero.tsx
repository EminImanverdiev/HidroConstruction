import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../data/translations';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  breadcrumbCurrent: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  backgroundImage = '/images/about-engineering.jpg',
  breadcrumbCurrent,
}) => {
  const { t } = useLanguage();

  return (
    <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 bg-[#090B0F] overflow-hidden border-b border-[#E7B73B]/15">
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt={title}
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090B0F] via-[#090B0F]/80 to-[#090B0F]/65" />
        <div className="architectural-grid absolute inset-0 opacity-50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-6">
          <Link to="/" className="hover:text-[#E7B73B] transition-colors">
            {t(UI_TEXT.navHome)}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="text-[#E7B73B]">{breadcrumbCurrent}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-8 h-0.5 bg-[#E7B73B] rounded-full" />
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#E7B73B]">
              {eyebrow}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};
