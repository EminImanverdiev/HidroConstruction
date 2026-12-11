import { Link } from 'react-router-dom';
import SmartImage from './SmartImage';

export default function PageBanner({ image, breadcrumbs = [], title, subtitle }) {
  return (
    <section className="page-banner">
      <SmartImage
        src={image}
        alt=""
        className="page-banner-bg"
        aria-hidden="true"
        fetchPriority="high"
      />
      <div className="container">
        <nav className="breadcrumb" aria-label="Yol göstərici">
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <span key={crumb.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                {index > 0 && <span className="breadcrumb-sep">/</span>}
                {isLast || !crumb.to ? (
                  <span className="breadcrumb-current">{crumb.label}</span>
                ) : (
                  <Link to={crumb.to}>{crumb.label}</Link>
                )}
              </span>
            );
          })}
        </nav>
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}
