import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';
import SmartImage from '../components/SmartImage';
import StatsBand from '../components/StatsBand';

const APPROACH_STEPS = [
  {
    num: '01',
    title: 'Planlaşdırma',
    text: 'Sahəyə texniki baxış keçirilir, layihə sənədləri təhlil olunur, material təchizatı və iş qrafiki dəqiqləşdirilir.',
  },
  {
    num: '02',
    title: 'İcra',
    text: 'Tikinti-quraşdırma işləri normativ tələblərə, keyfiyyət standartlarına və SƏTƏM qaydalarına uyğun ardıcıllıqla yerinə yetirilir.',
  },
  {
    num: '03',
    title: 'Təhvil',
    text: 'Obyekt yekun texniki yoxlamadan keçirilir, bütün mühəndis sistemləri sınaqdan çıxarılır və vaxtında sifarişçiyə təhvil verilir.',
  },
];

export default function AboutPage() {
  usePageMeta(
    'Haqqımızda | Hidro Construction MMC',
    'Hidro Construction MMC haqqında məlumat, iş prinsiplərimiz — planlaşdırma, icra və təhvil.'
  );

  return (
    <>
      <PageBanner
        image="/assets/about.jpg"
        breadcrumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Haqqımızda' }]}
        title="Haqqımızda"
        subtitle="Tikinti, hidrotexniki infrastruktur, yenidənqurma və abadlıq layihələrində etibarlı mühəndislik tərəfdaşı."
      />

      <section className="section bg-white">
        <div className="container">
          <div className="about-layout">
            <div className="about-text">
              <span className="section-label">Şirkət profili</span>
              <h2 className="section-heading">Hidro Construction MMC</h2>
              <p className="lead-paragraph">
                Hidro Construction MMC Azərbaycanda yeni binaların tikintisi, hidrotexniki qurğuların
                və mühəndis kommunikasiyalarının qurulması, mövcud obyektlərin əsaslı təmiri və
                ərazilərin abadlaşdırılması üzrə kompleks xidmətlər göstərir.
              </p>
              <p className="body-paragraph">
                Fəaliyyətimizdə əsas prinsip layihə sənədlərinə tam uyğunluq, sertifikatlı tikinti
                materiallarının tətbiqi, sahə təhlükəsizliyinin təmin olunması və sifarişçi qarşısında
                götürülən öhdəliklərin müəyyən edilmiş müddətdə yerinə yetirilməsidir.
              </p>
              <div>
                <Link to="/layiheler" className="btn btn-primary">
                  Layihələrə bax
                </Link>
              </div>
            </div>

            <figure className="about-media">
              <SmartImage
                src="/assets/about.jpg"
                alt="Hidro Construction tikinti meydançası və mühəndis nəzarəti"
                className="about-img"
              />
              <figcaption className="media-caption">
                Tikinti sahəsində mühəndis nəzarəti və icra
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">İş prinsipi</span>
              <h2 className="section-heading">İşə yanaşmamız</h2>
            </div>
            <p className="section-intro">
              Hər bir tikinti və abadlıq layihəsi üç aydın mərhələ üzrə planlı şəkildə icra olunur.
            </p>
          </div>

          <div className="approach-grid">
            {APPROACH_STEPS.map((step) => (
              <article className="approach-item" key={step.num}>
                <span className="approach-num">{step.num}</span>
                <h3 className="approach-title">{step.title}</h3>
                <p className="body-paragraph">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <StatsBand />
    </>
  );
}
