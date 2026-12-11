import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppAction } from './WhatsAppAction';

const NAV_LINKS = [
  { to: '/', label: 'Ana səhifə' },
  { to: '/haqqimizda', label: 'Haqqımızda' },
  { to: '/layiheler', label: 'Layihələr' },
  { to: '/elaqe', label: 'Əlaqə' },
] as const;

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E6DFD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo on white */}
          <Link
            to="/"
            aria-label="Hidro Construction — Ana səhifə"
            className="shrink-0 bg-white"
          >
            <BrandLogo size="header" />
          </Link>

          {/* Desktop Navigation + WhatsApp */}
          <div className="hidden md:flex items-center gap-7 lg:gap-8">
            <nav aria-label="Əsas menyu" className="flex items-center gap-6 lg:gap-7">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`relative py-2 text-sm font-semibold transition-colors ${
                      active
                        ? 'text-[#765019]'
                        : 'text-[#222222] hover:text-[#765019]'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C79A35]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <WhatsAppAction label="WhatsApp" variant="compact" />
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <WhatsAppAction
              label="WhatsApp"
              variant="compact"
              className="px-2.5 py-2 text-xs"
            />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Menyunu bağla' : 'Menyunu aç'}
              className="p-2 border border-[#E6DFD0] text-[#222222] hover:border-[#C79A35] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-white border-t border-[#E6DFD0]"
        >
          <nav aria-label="Mobil menyu" className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`block px-3 py-3 text-base font-semibold border-l-2 transition-colors ${
                    active
                      ? 'border-[#C79A35] bg-[#FAF7F0] text-[#765019]'
                      : 'border-transparent text-[#222222] hover:bg-[#FAF7F0] hover:text-[#765019]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-3 mt-3 border-t border-[#E6DFD0]">
              <WhatsAppAction
                label="WhatsApp-da yaz"
                variant="solid"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
