import { usePageMeta } from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';
import NewsGrid from '../components/NewsGrid';

export default function NewsPage() {
  usePageMeta(
    'Yeniliklər | Hidro Construction MMC',
    'Hidro Construction MMC korporativ xəbərlər, layihə yenilikləri və mətbuat məlumatları.'
  );

  return (
    <>
      <PageBanner
        image="/assets/project-mekteb-temiri.jpg"
        breadcrumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Yeniliklər' }]}
        title="Yeniliklər"
        subtitle="Şirkətin fəaliyyəti, tikinti prosesləri və layihə mərhələləri haqqında ən son məlumatlar."
      />

      <section className="section bg-white">
        <div className="container">
          <NewsGrid />
        </div>
      </section>
    </>
  );
}
