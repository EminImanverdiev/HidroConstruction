import { Link } from 'react-router-dom';
import {
  siteConfig,
  sanitizeTelHref,
  sanitizeMailtoHref,
} from '../data/siteData';
import { prefetchRoute } from '../utils/routePrefetch';
import LogoImage from './LogoImage';

export default function Footer() {
  const phoneHref = sanitizeTelHref(siteConfig.phone);
  const emailHref = sanitizeMailtoHref(siteConfig.email);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="footer-brand">
              <span className="footer-logo-plate">
                <LogoImage className="footer-logo-img" width={44} height={44} />
              </span>
              <span className="footer-brand-name">HIDRO CONSTRUCTION MMC</span>
            </Link>
            <p className="footer-about">
              Mülki, inzibati və hidrotexniki tikinti, əsaslı təmir və abadlıq layihələrinin peşəkar
              icrası.
            </p>
          </div>

          <div>
            <h2 className="footer-title">Səhifələr</h2>
            <ul className="footer-links">
              <li><Link to="/">Ana səhifə</Link></li>
              <li><Link to="/haqqimizda" onMouseEnter={() => prefetchRoute('/haqqimizda')}>Haqqımızda</Link></li>
              <li><Link to="/xidmetler" onMouseEnter={() => prefetchRoute('/xidmetler')}>Xidmətlər</Link></li>
              <li><Link to="/layiheler" onMouseEnter={() => prefetchRoute('/layiheler')}>Layihələr</Link></li>
              <li><Link to="/vakansiyalar" onMouseEnter={() => prefetchRoute('/vakansiyalar')}>Vakansiyalar</Link></li>
              <li><Link to="/elaqe" onMouseEnter={() => prefetchRoute('/elaqe')}>Əlaqə</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-title">Xidmətlər</h2>
            <ul className="footer-links">
              <li><Link to="/xidmetler">Yeni tikinti</Link></li>
              <li><Link to="/xidmetler">Hidrotexniki qurğular</Link></li>
              <li><Link to="/xidmetler">Əsaslı təmir və yenidənqurma</Link></li>
              <li><Link to="/xidmetler">Fasad və hidroizolyasiya</Link></li>
              <li><Link to="/xidmetler">Ərazi abadlaşdırılması</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-title">Əlaqə</h2>
            <div className="footer-contact">
              {phoneHref && <a href={phoneHref}>{siteConfig.phone.trim()}</a>}
              {emailHref && <a href={emailHref}>{siteConfig.email.trim()}</a>}
              {siteConfig.address.trim() && <p>{siteConfig.address.trim()}</p>}
              {siteConfig.openingHours.trim() && <p>{siteConfig.openingHours.trim()}</p>}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Hidro Construction MMC. Bütün hüquqlar qorunur.</p>
          <p>hidroconstruction.az</p>
        </div>
      </div>
    </footer>
  );
}
