import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import { NEWS_ITEMS } from '../data/news';
import { useLanguage } from '../context/LanguageContext';
import { UI_TEXT } from '../data/translations';

export const NewsDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, tList } = useLanguage();

  const article = NEWS_ITEMS.find((n) => n.slug === slug);
  if (!article) return <Navigate to="/news" replace />;

  return (
    <div className="bg-white min-h-screen pt-28 pb-20">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/news"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#b88116] hover:text-[#916114] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t(UI_TEXT.backToNews)}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-md bg-[#fdf9ec] text-[#916114] border border-[#E7B73B]/40 text-xs font-bold">
            {t(article.category)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Calendar className="w-3.5 h-3.5 text-[#b88116]" />
            {article.date}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-8">
          {t(article.title)}
        </h1>

        <div className="rounded-2xl overflow-hidden aspect-[16/9] shadow-lg mb-10">
          <img
            src={article.image}
            alt={t(article.title)}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-5 text-base sm:text-lg text-slate-700 leading-relaxed">
          {tList(article.content).map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </article>
    </div>
  );
};
