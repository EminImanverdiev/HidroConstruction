import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../data/siteData';

export default function StatsBand() {
  const bandRef = useRef(null);
  const [displayValues, setDisplayValues] = useState(() =>
    siteConfig.stats.map((s) => s.value)
  );

  useEffect(() => {
    const el = bandRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let rafIds = [];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          obs.disconnect();

          const duration = 900;
          const start = performance.now();

          const parsed = siteConfig.stats.map((s) => {
            const match = String(s.value).match(/^(\d+)(.*)$/);
            if (!match) return { numeric: false, raw: s.value };
            return { numeric: true, target: parseInt(match[1], 10), suffix: match[2] || '' };
          });

          function tick(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplayValues(
              parsed.map((item) =>
                item.numeric ? `${Math.round(eased * item.target)}${item.suffix}` : item.raw
              )
            );
            if (p < 1) {
              rafIds.push(requestAnimationFrame(tick));
            }
          }

          rafIds.push(requestAnimationFrame(tick));
        });
      },
      { threshold: 0.3 }
    );

    obs.observe(el);

    return () => {
      obs.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  return (
    <section className="stats-band" aria-label="Şirkət göstəriciləri" ref={bandRef}>
      <div className="container">
        <div className="stats-grid">
          {siteConfig.stats.map((stat, idx) => (
            <div className="stat-item" key={stat.label}>
              <div className="stat-value">{displayValues[idx]}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
