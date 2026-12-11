export const routeLoaders = {
  '/haqqimizda': () => import('../pages/AboutPage'),
  '/xidmetler': () => import('../pages/ServicesPage'),
  '/layiheler': () => import('../pages/ProjectsPage'),
  '/layihe': () => import('../pages/ProjectDetailPage'),
  '/vakansiyalar': () => import('../pages/VacanciesPage'),
  '/elaqe': () => import('../pages/ContactPage'),
};

const prefetched = new Set();

export function prefetchRoute(path) {
  if (!path) return;
  const base = path.startsWith('/layihe/') ? '/layihe' : path;
  if (prefetched.has(base)) return;
  const loader = routeLoaders[base];
  if (loader) {
    prefetched.add(base);
    loader().catch(() => {
      prefetched.delete(base);
    });
  }
}
