import { vacancies } from '../data/siteData';
import { useModal } from '../context/ModalContext';
import { usePageMeta } from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

export default function VacanciesPage() {
  usePageMeta(
    'Vakansiyalar | Hidro Construction MMC',
    'Hidro Construction MMC karyera imkanları və aktiv vakansiyalar.'
  );

  const { openApplyModal } = useModal();

  return (
    <>
      <PageBanner
        image="/assets/about.jpg"
        breadcrumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Vakansiyalar' }]}
        title="Vakansiyalar"
        subtitle="Təcrübəli inşaat mühəndislərini, hidrotexnikləri və layihə mütəxəssislərini komandamıza dəvət edirik."
      />

      <section className="section bg-white">
        <div className="container">
          <div className="list-records">
            {vacancies.map((v) => (
              <article className="record-row" key={v.id}>
                <div>
                  <div className="record-meta">
                    <span className="status-badge status-open">{v.type}</span>
                    <span>{v.department}</span>
                    <span>{v.location}</span>
                    <span>Son tarix: {v.deadline}</span>
                  </div>
                  <h2 className="record-title">{v.title}</h2>
                  <ul className="record-reqs">
                    {v.requirements.map((req) => (
                      <li key={req}>{req}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => openApplyModal('Vakansiya müraciəti', v.title)}
                  >
                    Müraciət et
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
