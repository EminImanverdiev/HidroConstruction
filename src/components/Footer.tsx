import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG } from '../data/siteConfig';
import { sanitizeEmailHref, sanitizePhoneHref } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const { phone, email, address, workingHours } = SITE_CONFIG.contact;
  const phoneHref = sanitizePhoneHref(phone);
  const emailHref = sanitizeEmailHref(email);
  const hasAnyContact = Boolean(phone.trim() || email.trim() || address.trim() || workingHours.trim());

  return (
    <footer className="bg-white border-t border-[#E6DFD0] text-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E6DFD0]">
          {/* Brand on white */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" aria-label="Hidro Construction — Ana səhifə" className="inline-block bg-white">
              <BrandLogo size="footer" />
            </Link>
            <p className="text-sm text-[#59554C] leading-relaxed max-w-sm">
              Yeni tikinti, əsaslı təmir, yenidənqurma və ərazi abadlaşdırılması üzrə tikinti xidmətləri.
            </p>
          </div>

          {/* Short Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#765019] mb-4">
              Bölmələr
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#222222] hover:text-[#765019] transition-colors">
                  Ana səhifə
                </Link>
              </li>
              <li>
                <Link to="/haqqimizda" className="text-[#222222] hover:text-[#765019] transition-colors">
                  Haqqımızda
                </Link>
              </li>
              <li>
                <Link to="/layiheler" className="text-[#222222] hover:text-[#765019] transition-colors">
                  Layihələr
                </Link>
              </li>
              <li>
                <Link to="/elaqe" className="text-[#222222] hover:text-[#765019] transition-colors">
                  Əlaqə
                </Link>
              </li>
            </ul>
          </div>

          {/* Configured Contact Details */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#765019] mb-4">
              Əlaqə məlumatları
            </h2>
            {hasAnyContact ? (
              <ul className="space-y-2.5 text-sm text-[#222222]">
                {phoneHref && (
                  <li>
                    <a href={phoneHref} className="hover:text-[#765019] transition-colors">
                      {phone}
                    </a>
                  </li>
                )}
                {emailHref && (
                  <li>
                    <a href={emailHref} className="hover:text-[#765019] transition-colors">
                      {email}
                    </a>
                  </li>
                )}
                {address.trim() && <li className="text-[#59554C]">{address}</li>}
                {workingHours.trim() && <li className="text-[#59554C]">{workingHours}</li>}
              </ul>
            ) : (
              <p className="text-sm text-[#59554C] leading-relaxed">
                Əlaqə məlumatları yeniləndikdən sonra burada əks olunacaq. Ətraflı baxmaq üçün{' '}
                <Link
                  to="/elaqe"
                  className="text-[#765019] underline underline-offset-4 hover:text-[#222222]"
                >
                  Əlaqə səhifəsinə
                </Link>{' '}
                keçin.
              </p>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#59554C]">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.legalName}. Bütün hüquqlar qorunur.</p>
          <p>{SITE_CONFIG.domain}</p>
        </div>
      </div>
    </footer>
  );
};
