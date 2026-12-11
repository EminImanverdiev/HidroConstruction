import { Link } from 'react-router-dom';
import SmartImage from './SmartImage';
import { prefetchRoute } from '../utils/routePrefetch';

export default function ProjectCard({ project }) {
  const detailPath = `/layihe/${encodeURIComponent(project.id)}`;
  const cover = project.images[0];

  return (
    <article className="portfolio-item">
      <Link
        to={detailPath}
        className="portfolio-photo-link"
        onMouseEnter={() => prefetchRoute('/layihe')}
      >
        <span className="demo-tag">{project.status}</span>
        <SmartImage
          src={cover.src}
          alt={cover.alt}
          className="portfolio-photo"
          loading="lazy"
          decoding="async"
        />
      </Link>

      <div className="portfolio-meta">
        <span className="portfolio-cat">{project.category}</span>
        <span>
          {project.location} • {project.year}
        </span>
      </div>

      <h3 className="portfolio-title">
        <Link to={detailPath} onMouseEnter={() => prefetchRoute('/layihe')}>
          {project.title}
        </Link>
      </h3>

      <p className="portfolio-desc">{project.description}</p>

      <Link
        to={detailPath}
        className="portfolio-more"
        onMouseEnter={() => prefetchRoute('/layihe')}
      >
        Ətraflı bax
      </Link>
    </article>
  );
}
