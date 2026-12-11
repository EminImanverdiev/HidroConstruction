import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../data/translations';
import { NEWS_ITEMS } from '../data/news';

export const NewsPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-slate-50 min-h-screen">
      <PageHero
        eyebrow={t(UI_TEXT.newsEyebrow)}
        title={t(UI_TEXT.newsHeading)}
        backgroundImage="/images/project-waterplant.jpg"
        breadcrumbCurrent={t(UI_TEXT.navNews)}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {NEWS_ITEMS.map((item) => (
              <article
                key={item.id}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#E7B73B]/60 shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <Link to={`/news/${item.slug}`} className="relative aspect-[16/10] overflow-hidden block">
                  <img
                    src={item.image}
                    alt={t(item.title)}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md bg-[#090B0F]/85 text-[#E7B73B] border border-[#E7B73B]/25 text-xs font-bold">
                    {t(item.category)}
                  </span>
                </Link>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-2.5">
                    <Calendar className="w-3.5 h-3.5 text-[#b88116]" />
                    <span>{item.date}</span>
                  </div>
                  <Link to={`/news/${item.slug}`}>
                    <h2 className="text-lg font-extrabold text-slate-900 group-hover:text-[#b88116] transition-colors leading-snug mb-3">
                      {t(item.title)}
                    </h2>
                  </Link>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-5">
                    {t(item.excerpt)}
                  </p>
                  <Link
                    to={`/news/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#b88116] hover:text-[#916114]"
                  >
                    <span>{t(UI_TEXT.readMore)}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
