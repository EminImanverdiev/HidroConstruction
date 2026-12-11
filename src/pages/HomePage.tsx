import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { PROJECTS } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { SmartImage } from '../components/SmartImage';
import { WhatsAppAction } from '../components/WhatsAppAction';
import { usePageMeta } from '../hooks/usePageMeta';

export const HomePage: React.FC = () => {
  usePageMeta(
    'Hidro Construction MMC | Tikinti və abadlıq layihələri',
    'Hidro Construction MMC — Azərbaycanda yeni tikinti, əsaslı təmir, yenidənqurma və ərazi abadlaşdırılması layihələri.'
  );

  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="bg-white text-[#222222]">
      {/* 1. Opening Architectural Hero */}
      <section className="relative min-h-[540px] sm:min-h-[620px] lg:min-h-[680px] flex items-end bg-[#222222] border-b border-[#E6DFD0] overflow-hidden">
        <div className="absolute inset-0">
          <SmartImage
            src={SITE_CONFIG.media.heroImage}
            alt={SITE_CONFIG.media.heroAlt}
            priority
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/20"
          />
        </div>

        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span aria-hidden="true" className="w-8 h-[2px] bg-[#E9C567]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9C567]">
                {SITE_CONFIG.legalName}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-white tracking-tight leading-[1.12]">
              Tikinti və abadlıq layihələri
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
              Layihələrimizə baxın və əməkdaşlıq üçün bizimlə əlaqə saxlayın.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <Link
                to="/layiheler"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C79A35] hover:bg-[#765019] text-white text-sm font-bold tracking-wide transition-colors border border-[#C79A35] hover:border-[#765019]"
              >
                <span>Layihələrə bax</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/elaqe"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-[#FAF7F0] text-[#222222] text-sm font-bold tracking-wide transition-colors border border-white"
              >
                <span>Bizimlə əlaqə</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brief Company Introduction */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E6DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-3 mb-3">
                <span aria-hidden="true" className="w-6 h-[2px] bg-[#C79A35]" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#765019]">
                  Haqqımızda
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222] tracking-tight leading-snug">
                Tikinti işlərində dəqiq planlaşdırma və məsuliyyətli icra
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <p className="text-base sm:text-lg text-[#222222] leading-relaxed">
                {SITE_CONFIG.legalName} tədris, inzibati və ictimai təyinatlı obyektlərin inşası,
                mövcud binaların əsaslı təmiri və ərazilərin abadlaşdırılması sahəsində fəaliyyət
                göstərir. Hər bir layihədə texniki normalara, iş qrafikinə və tikinti keyfiyyətinə
                xüsusi diqqət yetiririk.
              </p>
              <div>
                <Link
                  to="/haqqimizda"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#765019] hover:text-[#222222] transition-colors"
                >
                  <span>Şirkət haqqında ətraflı</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Featured Projects */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E6DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <div className="inline-flex items-center gap-3 mb-3">
                <span aria-hidden="true" className="w-6 h-[2px] bg-[#C79A35]" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#765019]">
                  Seçilmiş nümunələr
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#222222] tracking-tight">
                Layihələrimiz
              </h2>
            </div>

            <Link
              to="/layiheler"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#765019] hover:text-[#222222] transition-colors shrink-0"
            >
              <span>Bütün layihələr</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Compact Service Overview: Fəaliyyət istiqamətləri */}
      <section className="py-16 sm:py-24 bg-[#FAF7F0] border-b border-[#E6DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="w-6 h-[2px] bg-[#C79A35]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#765019]">
                Xidmətlər
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#222222] tracking-tight">
              Fəaliyyət istiqamətləri
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {SITE_CONFIG.serviceAreas.map((area) => (
              <div
                key={area.number}
                className="bg-white border border-[#E6DFD0] p-7 sm:p-8 flex flex-col"
              >
                <span className="text-xs font-extrabold tracking-[0.2em] text-[#765019] mb-4">
                  {area.number}
                </span>
                <h3 className="text-xl font-bold text-[#222222] mb-3">{area.title}</h3>
                <p className="text-sm text-[#59554C] leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Closing Contact Section: Layihəniz barədə danışaq */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FAF7F0] border border-[#E6DFD0] p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-3">
                <span aria-hidden="true" className="w-6 h-[2px] bg-[#C79A35]" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#765019]">
                  Əməkdaşlıq
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#222222] tracking-tight">
                Layihəniz barədə danışaq
              </h2>
              <p className="mt-3 text-base text-[#59554C] leading-relaxed">
                Tikinti, əsaslı təmir və ya ərazi abadlaşdırılması üzrə suallarınız üçün əlaqə
                səhifəsinə keçə və ya WhatsApp vasitəsilə yaza bilərsiniz.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <Link
                to="/elaqe"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-[#FAF7F0] text-[#222222] text-sm font-bold tracking-wide transition-colors border border-[#C79A35]"
              >
                <span>Bizimlə əlaqə</span>
                <ArrowRight className="w-4 h-4 text-[#765019]" aria-hidden="true" />
              </Link>
              <WhatsAppAction label="WhatsApp-da yaz" variant="solid" className="py-3.5 px-6" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
