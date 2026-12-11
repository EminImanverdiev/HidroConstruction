import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  description?: string;
  actionLabel?: string;
  actionTo?: string;
  theme?: 'light' | 'dark';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  heading,
  description,
  actionLabel,
  actionTo,
  theme = 'light',
}) => {
  const isDark = theme === 'dark';

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2.5 mb-3">
          <span className="w-8 h-0.5 bg-[#E7B73B] rounded-full" />
          <span
            className={`text-xs font-extrabold uppercase tracking-[0.22em] ${
              isDark ? 'text-[#E7B73B]' : 'text-[#b88116]'
            }`}
          >
            {eyebrow}
          </span>
        </div>
        <h2
          className={`text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.15] ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          {heading}
        </h2>
        {description && (
          <p
            className={`mt-4 text-base leading-relaxed ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className={`group inline-flex items-center gap-2 text-sm font-bold shrink-0 transition-colors ${
            isDark
              ? 'text-[#E7B73B] hover:text-[#f5d36a]'
              : 'text-slate-900 hover:text-[#b88116]'
          }`}
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
};
