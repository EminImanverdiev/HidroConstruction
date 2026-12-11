import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  NAV_ITEMS,
  siteConfig,
  sanitizeTelHref,
  sanitizeMailtoHref,
} from '../data/siteData';
import { prefetchRoute } from '../utils/routePrefetch';
import LogoImage from './LogoImage';

const LANGUAGES = ['Azərbaycan', 'English', 'Русский'];

export default function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState('Azərbaycan');
  const langRef = useRef(null);

  const phoneHref = sanitizeTelHref(siteConfig.phone);
  const emailHref = sanitizeMailtoHref(siteConfig.email);
  const emailText = siteConfig.email.trim() || 'info@hidroconstruction.az';
  const phoneText = siteConfig.phone.trim() || '+994 12 409 55 55';

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
  }, [pathname]);

  // Close language dropdown on outside click
  useEffect(() => {
    if (!langOpen) return undefined;
    function handleOutsideClick(e) {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    }
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, [langOpen]);

  function isNavActive(item) {
    if (item.key === 'home') return pathname === '/';
    if (item.key === 'projects') {
      return pathname === '/layiheler' || pathname.startsWith('/layihe');
    }
    return pathname === item.to;
  }

  return (
    <header className="site-header">
      <div className="container header-wrap">
        <Link
          to="/"
          className="brand"
          aria-label="Hidro Construction MMC — Ana səhifə"
        >
          <LogoImage className="brand-logo" width={52} height={52} />
          <span className="brand-wordmark">
            <span className="brand-name-top">HIDRO</span>
            <span className="brand-name-bottom">CONSTRUCTION</span>
          </span>
        </Link>

        <div className="header-right">
          <div className="header-utility">
            {emailHref ? (
              <a href={emailHref} className="utility-item">
                <svg
                  className="utility-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="1" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                <span>{emailText}</span>
              </a>
            ) : (
              <Link to="/elaqe" className="utility-item">
                <span>{emailText}</span>
              </Link>
            )}

            <span className="utility-sep" aria-hidden="true" />

            {phoneHref ? (
              <a href={phoneHref} className="utility-item">
                <svg
                  className="utility-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{phoneText}</span>
              </a>
            ) : (
              <Link to="/elaqe" className="utility-item">
                <span>{phoneText}</span>
              </Link>
            )}

            <span className="utility-sep" aria-hidden="true" />

            <div className="lang-dropdown" ref={langRef}>
              <button
                type="button"
                className="lang-btn"
                aria-expanded={langOpen}
                aria-controls="lang-menu"
                onClick={(e) => {
                  e.stopPropagation();
                  setLangOpen((prev) => !prev);
                }}
              >
                <span>{lang}</span>
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              <div className="lang-menu" id="lang-menu" hidden={!langOpen}>
                {LANGUAGES.map((choice) => (
                  <button
                    key={choice}
                    type="button"
                    className={`lang-option${lang === choice ? ' is-selected' : ''}`}
                    onClick={() => {
                      setLang(choice);
                      setLangOpen(false);
                    }}
                  >
                    {choice}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="header-nav-row">
            <nav aria-label="Əsas menyu">
              <ul className="nav-list">
                {NAV_ITEMS.map((item) => {
                  const active = isNavActive(item);
                  return (
                    <li key={item.key}>
                      <Link
                        to={item.to}
                        className={`nav-link${active ? ' is-active' : ''}`}
                        aria-current={active ? 'page' : undefined}
                        onMouseEnter={() => prefetchRoute(item.to)}
                        onFocus={() => prefetchRoute(item.to)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label="Menyunu aç"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span className="menu-bars" aria-hidden="true" />
        </button>
      </div>

      <div className="mobile-menu" id="mobile-menu" hidden={!mobileOpen}>
        <nav aria-label="Mobil menyu" className="container mobile-nav">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item);
            return (
              <Link
                key={item.key}
                to={item.to}
                className={`mobile-link${active ? ' is-active' : ''}`}
                onClick={() => setMobileOpen(false)}
                onTouchStart={() => prefetchRoute(item.to)}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="mobile-meta">
            <span>{emailText}</span>
            <span>{phoneText}</span>
          </div>
        </nav>
      </div>
    </header>
  );
}
