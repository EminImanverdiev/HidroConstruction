import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { SmartImage } from './SmartImage';

interface ProjectCardProps {
  project: ProjectItem;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <article className="group bg-white border border-[#E6DFD0] hover:border-[#C79A35] transition-colors flex flex-col">
      <Link
        to={`/layiheler/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#FAF7F0] border-b border-[#E6DFD0]"
      >
        <SmartImage
          src={project.coverImage}
          alt={project.coverAlt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {project.isDemo && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 text-[#765019] border border-[#E9C567] text-[11px] font-bold uppercase tracking-wider">
            Demo layihə
          </span>
        )}
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#765019] mb-2.5">
          <span>{project.category}</span>
          <span className="text-[#59554C] font-medium tracking-normal normal-case">
            {project.year}
          </span>
        </div>

        <h3 className="text-xl font-bold text-[#222222] leading-snug mb-2">
          <Link
            to={`/layiheler/${project.slug}`}
            className="hover:text-[#765019] transition-colors"
          >
            {project.title}
          </Link>
        </h3>

        <p className="inline-flex items-center gap-1.5 text-sm text-[#59554C] mb-6 flex-1">
          <MapPin className="w-4 h-4 text-[#C79A35] shrink-0" aria-hidden="true" />
          <span>{project.sampleLocation}</span>
        </p>

        <div className="pt-4 border-t border-[#E6DFD0]">
          <Link
            to={`/layiheler/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#765019] hover:text-[#222222] transition-colors"
          >
            <span>Ətraflı bax</span>
            <ArrowRight
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
};
