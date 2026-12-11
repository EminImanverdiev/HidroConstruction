import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ModalProvider } from './context/ModalContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';

// Code-split inner pages for fast initial load; prefetched on nav hover
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const VacanciesPage = lazy(() => import('./pages/VacanciesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function PageFallback() {
  return <div className="page-loader" aria-busy="true" aria-label="Yüklənir" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ModalProvider>
        <Layout>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/haqqimizda" element={<AboutPage />} />
              <Route path="/xidmetler" element={<ServicesPage />} />
              <Route path="/layiheler" element={<ProjectsPage />} />
              <Route path="/layihe/:id" element={<ProjectDetailPage />} />
              <Route path="/layihe" element={<ProjectDetailPage />} />
              <Route path="/vakansiyalar" element={<VacanciesPage />} />
              <Route path="/elaqe" element={<ContactPage />} />

              {/* Backwards-compatible .html redirects */}
              <Route path="/index.html" element={<Navigate to="/" replace />} />
              <Route path="/haqqimizda.html" element={<Navigate to="/haqqimizda" replace />} />
              <Route path="/xidmetler.html" element={<Navigate to="/xidmetler" replace />} />
              <Route path="/layiheler.html" element={<Navigate to="/layiheler" replace />} />
              <Route path="/layihe.html" element={<ProjectDetailPage />} />
              <Route path="/vakansiyalar.html" element={<Navigate to="/vakansiyalar" replace />} />
              <Route path="/elaqe.html" element={<Navigate to="/elaqe" replace />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Layout>
      </ModalProvider>
    </BrowserRouter>
  );
}
