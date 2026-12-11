import { useState, useMemo } from 'react';
import { projects } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';
import ProjectCard from '../components/ProjectCard';

const CATEGORIES = ['Hamısı', 'Yeni tikinti', 'Yenidənqurma', 'Abadlıq'];

export default function ProjectsPage() {
  usePageMeta(
    'Layihələr | Hidro Construction MMC',
    'Hidro Construction MMC layihələri: yeni tikinti, əsaslı təmir, yenidənqurma və ərazi abadlaşdırılması.'
  );

  const [activeCategory, setActiveCategory] = useState('Hamısı');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Hamısı') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <PageBanner
        image="/assets/project-tedris-korpusu.jpg"
        breadcrumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Layihələr' }]}
        title="Layihələr"
        subtitle="Yeni tikinti, yenidənqurma və ərazi abadlaşdırılması istiqamətləri üzrə nümunəvi layihələr."
      />

      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">Portfel</span>
              <h2 className="section-heading">Bütün layihələr</h2>
            </div>

            <div className="filter-tabs" role="group" aria-label="Layihə kateqoriyaları">
              {CATEGORIES.map((cat) => {
                const isActive = cat === activeCategory;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-tab${isActive ? ' is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="portfolio-grid" aria-live="polite">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
