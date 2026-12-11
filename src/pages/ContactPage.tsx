import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  buildWhatsAppUrl,
  sanitizeEmailHref,
  sanitizePhoneHref,
} from '../utils/whatsapp';
import { usePageMeta } from '../hooks/usePageMeta';

export const ContactPage: React.FC = () => {
  usePageMeta(
    'Əlaqə | Hidro Construction MMC',
    'Hidro Construction MMC əlaqə məlumatları: telefon, e-poçt, ünvan, iş saatları və WhatsApp bağlantısı.'
  );

  const { phone, email, address, workingHours } = SITE_CONFIG.contact;
  const phoneHref = sanitizePhoneHref(phone);
  const emailHref = sanitizeEmailHref(email);
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div className="bg-white text-[#222222] min-h-screen">
      {/* Page Header */}
      <section className="py-14 sm:py-20 bg-[#FAF7F0] border-b border-[#E6DFD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-3 mb-3">
            <span aria-hidden="true" className="w-6 h-[2px] bg-[#C79A35]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#765019]">
              Əlaqə
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#222222] tracking-tight">
            Layihəniz barədə danışaq
          </h1>
          <p className="mt-4 text-base text-[#59554C] max-w-2xl leading-relaxed">
            Əməkdaşlıq, tikinti və abadlıq layihələri üzrə sorğularınız üçün bizimlə əlaqə saxlayın.
          </p>
        </div>
      </section>

      {/* Contact Blocks + WhatsApp Section */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Four Separate Contact Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Phone */}
            <div className="border border-[#E6DFD0] bg-white p-7 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-[#FAF7F0] border border-[#E9C567] text-[#765019] flex items-center justify-center mb-5">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#765019] mb-2">
                  Telefon
                </h2>
                {phoneHref ? (
                  <a
                    href={phoneHref}
                    className="text-base font-bold text-[#222222] hover:text-[#765019] transition-colors break-words"
                  >
                    {phone}
                  </a>
                ) : (
                  <p className="text-sm font-medium text-[#59554C]">
                    {SITE_CONFIG.placeholders.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="border border-[#E6DFD0] bg-white p-7 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-[#FAF7F0] border border-[#E9C567] text-[#765019] flex items-center justify-center mb-5">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#765019] mb-2">
                  E-poçt
                </h2>
                {emailHref ? (
                  <a
                    href={emailHref}
                    className="text-base font-bold text-[#222222] hover:text-[#765019] transition-colors break-all"
                  >
                    {email}
                  </a>
                ) : (
                  <p className="text-sm font-medium text-[#59554C]">
                    {SITE_CONFIG.placeholders.email}
                  </p>
                )}
              </div>
            </div>

            {/* Address */}
            <div className="border border-[#E6DFD0] bg-white p-7 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-[#FAF7F0] border border-[#E9C567] text-[#765019] flex items-center justify-center mb-5">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#765019] mb-2">
                  Ünvan
                </h2>
                <p
                  className={
                    address.trim()
                      ? 'text-base font-bold text-[#222222]'
                      : 'text-sm font-medium text-[#59554C]'
                  }
                >
                  {address.trim() || SITE_CONFIG.placeholders.address}
                </p>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="border border-[#E6DFD0] bg-white p-7 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-[#FAF7F0] border border-[#E9C567] text-[#765019] flex items-center justify-center mb-5">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#765019] mb-2">
                  İş saatları
                </h2>
                <p
                  className={
                    workingHours.trim()
                      ? 'text-base font-bold text-[#222222]'
                      : 'text-sm font-medium text-[#59554C]'
                  }
                >
                  {workingHours.trim() || SITE_CONFIG.placeholders.workingHours}
                </p>
              </div>
            </div>
          </div>

          {/* Dedicated WhatsApp Block */}
          <div
            id="whatsapp"
            className="scroll-mt-28 border border-[#C79A35] bg-[#FAF7F0] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#765019]">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#222222]">
                WhatsApp vasitəsilə sürətli əlaqə
              </h2>
              {whatsappUrl ? (
                <p className="text-sm text-[#59554C] leading-relaxed">
                  Düyməyə klikləyərək birbaşa hazır mesajla WhatsApp çatına keçə bilərsiniz.
                </p>
              ) : (
                <p className="text-sm font-semibold text-[#765019]">
                  {SITE_CONFIG.placeholders.whatsapp}
                </p>
              )}
            </div>

            <div className="shrink-0">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#765019] hover:bg-[#5E3F13] text-white text-sm font-bold transition-colors border border-[#765019] w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp-da yaz</span>
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#765019] text-sm font-semibold border border-[#E9C567] w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp nömrəsi əlavə olunacaq</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
