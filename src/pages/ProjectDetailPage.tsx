import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Check, X } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { SmartImage } from '../components/SmartImage';
import { WhatsAppAction } from '../components/WhatsAppAction';
import { usePageMeta } from '../hooks/usePageMeta';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((item) => item.slug === slug);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  usePageMeta(
    project
      ? `${project.title} | Hidro Construction MMC`
      : 'Layihə | Hidro Construction MMC',
    project
      ? `${project.title} — ${project.category}. ${project.overview}`
      : 'Hidro Construction MMC layihə detalları.'
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  if (!project) {
    return <Navigate to="/layiheler" replace />;
  }

  return (
    <div className="bg-white text-[#222222]">
      {/* Breadcrumb + Title Header */}
      <section className="py-12 sm:py-16 bg-[#FAF7F0] border-b border-[#E6DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/layiheler"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#765019] hover:text-[#222222] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Bütün layihələrə qayıt</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#765019]">
              {project.category}
            </span>
            <span aria-hidden="true" className="text-[#C79A35]">•</span>
            <span className="px-2.5 py-0.5 bg-white border border-[#E9C567] text-[#765019] text-xs font-bold">
              {project.status}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#222222] tracking-tight max-w-4xl">
            {project.title}
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Large Opening Image marked İllüstrativ foto */}
          <figure className="border border-[#E6DFD0] bg-[#FAF7F0]">
            <div className="relative aspect-[16/9] overflow-hidden">
              <SmartImage
                src={project.coverImage}
                alt={project.coverAlt}
                priority
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 right-3 px-3 py-1 bg-white/95 border border-[#E6DFD0] text-xs font-semibold text-[#222222]">
                İllüstrativ foto
              </span>
            </div>
          </figure>

          {/* Overview + Specifications Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-2xl font-extrabold text-[#222222] mb-4">
                  Layihə haqqında
                </h2>
                <p className="text-base text-[#222222] leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-[#222222] mb-4">
                  İşlərin əhatə dairəsi
                </h2>
                <ul className="space-y-3">
                  {project.scopeOfWork.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-4 bg-[#FAF7F0] border border-[#E6DFD0] text-sm text-[#222222]"
                    >
                      <Check
                        className="w-4 h-4 text-[#765019] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Metadata Sidebar */}
            <aside className="lg:col-span-5 border border-[#E6DFD0] bg-[#FAF7F0] p-6 sm:p-8 space-y-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#765019]">
                Layihə məlumatları
              </h2>

              <dl className="divide-y divide-[#E6DFD0] text-sm">
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#59554C]">Kateqoriya</dt>
                  <dd className="font-semibold text-[#222222] text-right">{project.category}</dd>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#59554C]">Nümunəvi ərazi</dt>
                  <dd className="font-semibold text-[#222222] text-right">
                    {project.sampleLocation}
                  </dd>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#59554C]">İl</dt>
                  <dd className="font-semibold text-[#222222] text-right">{project.year}</dd>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#59554C]">Status</dt>
                  <dd className="font-semibold text-[#765019] text-right">{project.status}</dd>
                </div>
              </dl>

              <div className="pt-2 space-y-3">
                <WhatsAppAction
                  label="Oxşar layihə üçün yazın"
                  projectTitle={project.title}
                  variant="solid"
                  className="w-full py-3.5"
                />
                <Link
                  to="/layiheler"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 bg-white hover:bg-[#FAF7F0] border border-[#C79A35] text-sm font-semibold text-[#222222] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 text-[#765019]" aria-hidden="true" />
                  <span>Bütün layihələrə qayıt</span>
                </Link>
              </div>
            </aside>
          </div>

          {/* 2–3 Image Gallery (each marked İllüstrativ foto) */}
          <div className="pt-10 border-t border-[#E6DFD0]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
              <h2 className="text-2xl font-extrabold text-[#222222]">Qalereya</h2>
              <span className="text-xs font-semibold text-[#59554C]">
                Bütün şəkillər illüstrativ fotolardır
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.gallery.map((img, idx) => (
                <figure key={idx} className="border border-[#E6DFD0] bg-white">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`${img.caption} — şəkli böyüt`}
                    className="group relative block w-full aspect-[16/10] overflow-hidden bg-[#FAF7F0] cursor-pointer text-left"
                  >
                    <SmartImage
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 bg-white/95 border border-[#E6DFD0] text-[11px] font-semibold text-[#222222]">
                      İllüstrativ foto
                    </span>
                  </button>
                  <figcaption className="px-4 py-3 text-xs text-[#59554C] border-t border-[#E6DFD0]">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Lightbox */}
      {lightboxIndex !== null && project.gallery[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={project.gallery[lightboxIndex].caption}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-white border border-[#E6DFD0]"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E6DFD0]">
              <span className="text-sm font-semibold text-[#222222]">
                {project.gallery[lightboxIndex].caption} — İllüstrativ foto
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Bağla"
                className="p-1.5 text-[#222222] hover:text-[#765019] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#FAF7F0]">
              <SmartImage
                src={project.gallery[lightboxIndex].src}
                alt={project.gallery[lightboxIndex].alt}
                priority
                className="w-full max-h-[78vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
