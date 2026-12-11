import React, { useState } from 'react';
import { PROJECTS, PROJECT_FILTERS, type ProjectCategory } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { usePageMeta } from '../hooks/usePageMeta';

export const ProjectsPage: React.FC = () => {
  usePageMeta(
    'Layihələr | Hidro Construction MMC',
    'Hidro Construction MMC demo layihələri: yeni tikinti, yenidənqurma və ərazi abadlaşdırılması nümunələri.'
  );

  const [activeFilter, setActiveFilter] = useState<'Hamısı' | ProjectCategory>('Hamısı');

  const visibleProjects =
    activeFilter === 'Hamısı'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <div className="bg-white text-[#222222] min-h-screen">
      {/* Page Header */}
      <section className="py-14 sm:py-20 bg-[#FAF7F0] border-b border-[#E6DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-3 mb-3">
            <span aria-hidden="true" className="w-6 h-[2px] bg-[#C79A35]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#765019]">
              Portfel
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#222222] tracking-tight">
            Layihələr
          </h1>
          <p className="mt-4 text-base text-[#59554C] max-w-2xl leading-relaxed">
            Yeni tikinti, əsaslı təmir və ərazi abadlaşdırılması üzrə nümunəvi demo layihələr.
          </p>
        </div>
      </section>

      {/* Filters + Responsive Grid (1 col mobile, 2 cols tablet, 3 cols desktop) */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="group"
            aria-label="Layihə kateqoriyaları üzrə filtr"
            className="flex flex-wrap items-center gap-2.5 pb-8 mb-10 border-b border-[#E6DFD0]"
          >
            {PROJECT_FILTERS.map((filter) => {
              const selected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2.5 text-sm font-semibold border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#765019] text-white border-[#765019]'
                      : 'bg-white text-[#222222] border-[#E6DFD0] hover:border-[#C79A35] hover:text-[#765019]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
