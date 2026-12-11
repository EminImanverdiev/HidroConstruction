import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SmartImage } from '../components/SmartImage';
import { WhatsAppAction } from '../components/WhatsAppAction';
import { usePageMeta } from '../hooks/usePageMeta';

export const AboutPage: React.FC = () => {
  usePageMeta(
    'Haqqımızda | Hidro Construction MMC',
    'Hidro Construction MMC haqqında məlumat, işə yanaşmamız — planlaşdırma, icra və təhvil mərhələləri.'
  );

  const { history, metrics, partners, certifications } = SITE_CONFIG.verifiedAboutExtras;
  const hasVerifiedExtras =
    history.length > 0 ||
    metrics.length > 0 ||
    partners.length > 0 ||
    certifications.length > 0;

  return (
    <div className="bg-white text-[#222222]">
      {/* Page Header */}
      <section className="py-14 sm:py-20 bg-[#FAF7F0] border-b border-[#E6DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-3 mb-3">
            <span aria-hidden="true" className="w-6 h-[2px] bg-[#C79A35]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#765019]">
              {SITE_CONFIG.legalName}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#222222] tracking-tight">
            Haqqımızda
          </h1>
        </div>
      </section>

      {/* Two Short Paragraphs + Architecture/Construction-Process Photo */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E6DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#222222] leading-snug">
                Müasir tələblərə uyğun tikinti, yenidənqurma və abadlıq işləri
              </h2>

              <p className="text-base text-[#222222] leading-relaxed">
                {SITE_CONFIG.legalName} Azərbaycanda yeni binaların inşası, mövcud obyektlərin
                əsaslı təmiri və ətraf ərazilərin abadlaşdırılması üzrə tikinti xidmətləri həyata
                keçirir. Fəaliyyətimizdə layihə sənədlərinə tam uyğunluq, səliqəli tikinti
                mədəniyyəti və keyfiyyətli materialların seçimi əsas yer tutur.
              </p>

              <p className="text-base text-[#59554C] leading-relaxed">
                Komandamız işlərin təşkilini şəffaf mərhələlərlə qurur, tikinti meydançasında
                təhlükəsizlik tələblərinə ciddi riayət edir və obyektlərin müəyyən olunmuş müddətdə
                təhvil verilməsinə fokuslanır.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/layiheler"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#765019] hover:text-[#222222] transition-colors"
                >
                  <span>Layihələrə bax</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="border border-[#E6DFD0] bg-[#FAF7F0]">
                <div className="aspect-[16/10] overflow-hidden">
                  <SmartImage
                    src={SITE_CONFIG.media.aboutProcessImage}
                    alt={SITE_CONFIG.media.aboutProcessAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-4 py-2.5 text-xs text-[#59554C] border-t border-[#E6DFD0] bg-white">
                  İllüstrativ foto — tikinti və mühəndislik prosesi
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* İşə yanaşmamız: Planlaşdırma, İcra, Təhvil */}
      <section className="py-16 sm:py-24 bg-[#FAF7F0] border-b border-[#E6DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="w-6 h-[2px] bg-[#C79A35]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#765019]">
                İş prinsipi
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#222222] tracking-tight">
              İşə yanaşmamız
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {SITE_CONFIG.approachSteps.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#E6DFD0] p-7 sm:p-8"
              >
                <div className="text-xs font-extrabold tracking-[0.2em] text-[#765019] mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-[#222222] mb-3">{item.title}</h3>
                <p className="text-sm text-[#59554C] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional verified company metrics / history / partners / certifications */}
      {hasVerifiedExtras && (
        <section className="py-16 sm:py-24 bg-white border-b border-[#E6DFD0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {metrics.length > 0 && (
              <div>
                <h2 className="text-2xl font-extrabold text-[#222222] mb-8">
                  Əsas göstəricilər
                </h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {metrics.map((metric, idx) => (
                    <div key={idx} className="border border-[#E6DFD0] bg-[#FAF7F0] p-6">
                      <div className="text-3xl font-extrabold text-[#765019]">{metric.value}</div>
                      <div className="mt-1 text-sm text-[#59554C]">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {history.length > 0 && (
              <div>
                <h2 className="text-2xl font-extrabold text-[#222222] mb-8">
                  Şirkətin tarixi
                </h2>
                <div className="space-y-4">
                  {history.map((item, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-4 border border-[#E6DFD0] p-6"
                    >
                      <div className="sm:col-span-2 text-lg font-extrabold text-[#765019]">
                        {item.year}
                      </div>
                      <div className="sm:col-span-10">
                        <h3 className="text-base font-bold text-[#222222]">{item.title}</h3>
                        <p className="mt-1 text-sm text-[#59554C]">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {certifications.length > 0 && (
              <div>
                <h2 className="text-2xl font-extrabold text-[#222222] mb-8">
                  Sertifikatlar və lisenziyalar
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {certifications.map((cert, idx) => (
                    <div key={idx} className="border border-[#E6DFD0] p-6">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#765019]">
                        {cert.code}
                      </div>
                      <div className="mt-2 text-sm font-semibold text-[#222222]">{cert.title}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {partners.length > 0 && (
              <div>
                <h2 className="text-2xl font-extrabold text-[#222222] mb-8">Tərəfdaşlar</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {partners.map((partner, idx) => (
                    <div
                      key={idx}
                      className="border border-[#E6DFD0] bg-[#FAF7F0] p-5 text-center text-sm font-semibold text-[#222222]"
                    >
                      {partner}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-[#E6DFD0] bg-[#FAF7F0] p-8 sm:p-10">
          <div>
            <h2 className="text-2xl font-extrabold text-[#222222]">Layihəniz barədə danışaq</h2>
            <p className="mt-2 text-sm text-[#59554C]">
              Əməkdaşlıq və əlavə məlumat üçün bizimlə birbaşa əlaqə saxlayın.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/elaqe"
              className="inline-flex items-center justify-center px-5 py-3 bg-white border border-[#C79A35] text-sm font-bold text-[#222222] hover:bg-[#FAF7F0] transition-colors"
            >
              Əlaqə səhifəsi
            </Link>
            <WhatsAppAction label="WhatsApp-da yaz" variant="solid" />
          </div>
        </div>
      </section>
    </div>
  );
};
