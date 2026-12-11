import { Link, useParams, useSearchParams } from 'react-router-dom';
import { projects, buildWhatsAppUrl } from '../data/siteData';
import { useModal } from '../context/ModalContext';
import { usePageMeta } from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';
import SmartImage from '../components/SmartImage';

export default function ProjectDetailPage() {
  const { id: paramId } = useParams();
  const [searchParams] = useSearchParams();
  const resolvedId = paramId || searchParams.get('id');
  const project = projects.find((p) => p.id === resolvedId) || projects[0];

  const { openArticleModal } = useModal();

  usePageMeta(
    `${project.title} | Hidro Construction MMC`,
    project.description
  );

  const waUrl = buildWhatsAppUrl(project.title);
  const heroImage = project.images[0];

  return (
    <>
      <PageBanner
        image="/assets/hero.jpg"
        breadcrumbs={[
          { label: 'Ana səhifə', to: '/' },
          { label: 'Layihələr', to: '/layiheler' },
          { label: project.title },
        ]}
        title={project.title}
        subtitle={project.description}
      />

      <section className="section bg-white">
        <div className="container">
          <figure className="detail-hero-figure">
            <div className="detail-hero-wrap">
              <SmartImage src={heroImage.src} alt={heroImage.alt} fetchPriority="high" />
            </div>
            <figcaption className="detail-figcaption">
              <span>{heroImage.caption}</span>
            </figcaption>
          </figure>

          <div className="detail-grid">
            <div>
              <h2 className="detail-subhead">Layihə haqqında</h2>
              <p className="lead-paragraph">{project.description}</p>

              <h2 className="detail-subhead detail-subhead-spaced">İşlərin əhatə dairəsi</h2>
              <ul className="scope-list">
                {project.scope.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <aside className="spec-box">
              <h2 className="spec-box-title">Layihə məlumatları</h2>
              <dl className="spec-list">
                <div className="spec-row">
                  <dt>Kateqoriya</dt>
                  <dd>{project.category}</dd>
                </div>
                <div className="spec-row">
                  <dt>Ünvan</dt>
                  <dd>{project.location}</dd>
                </div>
                <div className="spec-row">
                  <dt>İl</dt>
                  <dd>{project.year}</dd>
                </div>
                <div className="spec-row">
                  <dt>Status</dt>
                  <dd>{project.status}</dd>
                </div>
              </dl>

              <div className="spec-actions">
                {waUrl ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Oxşar layihə üçün yazın
                  </a>
                ) : (
                  <Link to="/elaqe#whatsapp" className="btn btn-primary">
                    Oxşar layihə üçün yazın
                  </Link>
                )}

                <Link to="/layiheler" className="btn btn-outline-dark">
                  Bütün layihələrə qayıt
                </Link>
              </div>
            </aside>
          </div>

          {project.video && (
            <div className="project-video-block">
              <h2 className="detail-subhead">Layihədən video</h2>
              <video
                className="project-video-player"
                controls
                preload="metadata"
                playsInline
                src={project.video}
              />
            </div>
          )}

          <div className="detail-gallery-section">
            <h2 className="detail-subhead">Foto qalereya</h2>
            <div className="detail-gallery-grid">
              {project.images.map((imgObj) => (
                <figure className="gallery-figure" key={imgObj.src + imgObj.caption}>
                  <button
                    type="button"
                    className="gallery-thumb-btn"
                    aria-label={imgObj.caption}
                    onClick={() => openArticleModal(imgObj.caption, project.title, imgObj.src, [])}
                  >
                    <SmartImage
                      src={imgObj.src}
                      alt={imgObj.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                  <figcaption className="detail-figcaption">
                    <span>{imgObj.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
