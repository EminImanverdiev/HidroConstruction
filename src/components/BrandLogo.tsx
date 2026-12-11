import React, { useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

interface BrandLogoProps {
  size?: 'header' | 'footer';
}

/**
 * Rəsmi kəsilmiş loqo ayrıca dəyişdirilə bilən fayldan (SITE_CONFIG.brand.logoPath)
 * ağ fon üzərində göstərilir. Əgər raster fayl hələ yerləşdirilməyibsə,
 * ehtiyat vektor versiyasına (/images/logo.svg) keçir.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'header' }) => {
  const [src, setSrc] = useState<string>(SITE_CONFIG.brand.logoPath);
  const boxClass = size === 'header' ? 'h-10 w-10 sm:h-14 sm:w-14' : 'h-14 w-14';

  return (
    <span className="inline-flex items-center gap-2 sm:gap-3 bg-white">
      <img
        src={src}
        alt={SITE_CONFIG.brand.logoAlt}
        width={56}
        height={56}
        onError={() => {
          if (src !== '/images/logo.svg') {
            setSrc('/images/logo.svg');
          }
        }}
        className={`${boxClass} object-contain bg-white shrink-0`}
      />
      <span className="leading-tight">
        <span className="block text-[13px] sm:text-base font-extrabold tracking-[0.04em] sm:tracking-[0.06em] uppercase text-[#222222] whitespace-nowrap">
          {SITE_CONFIG.companyName}
        </span>
        <span className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-[#765019] mt-0.5">
          MMC
        </span>
      </span>
    </span>
  );
};
