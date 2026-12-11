import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
  const { pathname, hash } = useLocation();
  const progressRef = useRef(null);

  // Scroll to top or hash target on route change
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  // Lightweight scroll progress bar using direct DOM update (zero React re-renders on scroll)
  useEffect(() => {
    function updateBar() {
      const bar = progressRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
      bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }

    updateBar();
    window.addEventListener('scroll', updateBar, { passive: true });
    window.addEventListener('resize', updateBar, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateBar);
      window.removeEventListener('resize', updateBar);
    };
  }, [pathname]);

  return (
    <>
      <div className="scroll-progress-bar" ref={progressRef} aria-hidden="true" />
      <a className="skip-link" href="#main-content">
        Əsas məzmuna keç
      </a>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
