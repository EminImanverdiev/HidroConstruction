import { Link } from 'react-router-dom';
import { ALL_SERVICES } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

export default function ServicesPage() {
  usePageMeta(
    'Xidmətlər | Hidro Construction MMC',
    'Hidro Construction MMC xidmətləri: yeni tikinti, hidrotexniki qurğular, əsaslı təmir, layihələndirmə, fasad və ərazi abadlaşdırılması.'
  );

  return (
    <>
      <PageBanner
        image="/assets/project-ictimai-mekan.jpg"
        breadcrumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Xidmətlər' }]}
        title="Xidmətlər"
        subtitle="Mülki, inzibati və hidrotexniki obyektlər üçün tam dövriyyəli tikinti və mühəndislik həlləri."
      />

      <section className="section bg-white">
        <div className="container">
          <ol className="services-list">
            {ALL_SERVICES.map((srv) => (
              <li className="service-row" key={srv.num}>
                <span className="service-num">{srv.num}</span>
                <div>
                  <h2 className="service-title">{srv.title}</h2>
                  <p className="service-desc">{srv.desc}</p>
                  <ul className="service-bullets">
                    {srv.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div>
              <span className="section-label">Qiymət təklifi</span>
              <h2 className="section-heading">Layihəniz üçün texniki məsləhət alın</h2>
            </div>
            <Link to="/elaqe" className="btn btn-primary">
              Bizimlə əlaqə
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
