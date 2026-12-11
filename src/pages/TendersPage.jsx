import { tenders } from '../data/siteData';
import { useModal } from '../context/ModalContext';
import { usePageMeta } from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

export default function TendersPage() {
  usePageMeta(
    'Müsabiqələr | Hidro Construction MMC',
    'Hidro Construction MMC satınalma müsabiqələri, tender elanları və təchizatçı əməkdaşlığı.'
  );

  const { openApplyModal } = useModal();

  return (
    <>
      <PageBanner
        image="/assets/project-heyet-abadliq.jpg"
        breadcrumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Müsabiqələr' }]}
        title="Müsabiqələr"
        subtitle="Tikinti materialları təchizatçıları və subpodratçı şirkətlər üçün elan olunmuş satınalma müsabiqələri."
      />

      <section className="section bg-white">
        <div className="container">
          <div className="list-records">
            {tenders.map((t) => {
              const isOpen = t.status === 'open';
              return (
                <article className="record-row" key={t.code}>
                  <div>
                    <div className="record-meta">
                      <span className="record-code">{t.code}</span>
                      <span className={`status-badge ${isOpen ? 'status-open' : 'status-closed'}`}>
                        {t.statusLabel}
                      </span>
                      <span>{t.category}</span>
                      <span>Son tarix: {t.deadline}</span>
                    </div>
                    <h2 className="record-title">{t.title}</h2>
                    <p className="record-desc">{t.description}</p>
                  </div>

                  <div>
                    {isOpen && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => openApplyModal('Müsabiqə müraciəti', `${t.code} — ${t.title}`)}
                      >
                        Təklif göndər
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
