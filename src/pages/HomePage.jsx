import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  HERO_SLIDES,
  HOME_SERVICES_PREVIEW,
  projects,
  siteConfig,
} from '../data/siteData';
import { useModal } from '../context/ModalContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useReveal';
import { prefetchRoute } from '../utils/routePrefetch';
import SmartImage from '../components/SmartImage';
import ProjectCard from '../components/ProjectCard';
import StatsBand from '../components/StatsBand';

const SLIDE_INTERVAL_MS = 5600;
const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

export default function HomePage() {
  usePageMeta(
    'Hidro Construction MMC | Ana Səhifə',
    'Hidro Construction MMC — Azərbaycanda mülki, inzibati, hidrotexniki tikinti, əsaslı təmir və abadlıq layihələri.'
  );

  const pageRef = useRef(null);
  useReveal(pageRef);

  const { openVideoModal } = useModal();
  const [current, setCurrent] = useState(0);
  const [displayedSlide, setDisplayedSlide] = useState(0);
  const [isSwitching, setIsSwitching] = useState(false);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const switchTimerRef = useRef(null);

  const hasHeroVideo = Boolean(siteConfig.media?.heroVideo);

  const goTo = useCallback(
    (nextIndex) => {
      const normalized = (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
      if (normalized === current) return;

      setCurrent(normalized);
      setCycle((c) => c + 1);
      setIsSwitching(true);

      if (switchTimerRef.current) window.clearTimeout(switchTimerRef.current);
      switchTimerRef.current = window.setTimeout(() => {
        setDisplayedSlide(normalized);
        setIsSwitching(false);
      }, 220);
    },
    [current]
  );

  useEffect(() => {
    return () => {
      if (switchTimerRef.current) window.clearTimeout(switchTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (hasHeroVideo || paused || HERO_SLIDES.length < 2) return undefined;
    const id = window.setInterval(() => {
      goTo(current + 1);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [hasHeroVideo, paused, current, goTo]);

  const activeCopy = HERO_SLIDES[displayedSlide] || HERO_SLIDES[0];

  return (
    <div ref={pageRef}>
      {/* DYNAMIC CORPORATE HERO SLIDER */}
      <section
        className="hero hero-slider"
        id="hero-slider"
        aria-labelledby="hero-heading"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="hero-slides" id="hero-slides">
          {hasHeroVideo ? (
            <video
              className="hero-bg-video"
              src={siteConfig.media.heroVideo}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.image}
                className={`hero-slide${idx === current ? ' is-active' : ''}`}
                data-slide={idx}
              >
                <SmartImage
                  src={slide.image}
                  alt={slide.alt}
                  className="hero-img"
                  fetchPriority={idx === 0 ? 'high' : undefined}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                />
              </div>
            ))
          )}
        </div>

        <div className="hero-overlay" aria-hidden="true" />

        <div className={`container hero-inner${isSwitching ? ' is-switching' : ''}`}>
          <p className="hero-kicker">{activeCopy.kicker}</p>
          <h1 id="hero-heading" className="hero-title">
            {activeCopy.title}
          </h1>
          <p className="hero-subtitle">{activeCopy.subtitle}</p>
          <div className="hero-actions">
            <Link
              to="/layiheler"
              className="btn btn-primary"
              onMouseEnter={() => prefetchRoute('/layiheler')}
            >
              Layihələrə bax
            </Link>
            <Link
              to="/elaqe"
              className="btn btn-ghost"
              onMouseEnter={() => prefetchRoute('/elaqe')}
            >
              Bizimlə əlaqə
            </Link>
          </div>
        </div>

        {!hasHeroVideo && (
          <>
            <button
              type="button"
              className="hero-arrow hero-arrow-prev"
              aria-label="Əvvəlki slayd"
              onClick={() => goTo(current - 1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="hero-arrow hero-arrow-next"
              aria-label="Növbəti slayd"
              onClick={() => goTo(current + 1)}
            >
              ›
            </button>

            <div className="hero-controls" aria-label="Slayd seçimi">
              <div className="container hero-controls-inner">
                <div className="hero-dots">
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === current;
                    return (
                      <button
                        key={slide.image}
                        type="button"
                        className={`hero-dot${isActive ? ' is-active' : ''}`}
                        aria-label={`Slayd ${idx + 1}`}
                        onClick={() => goTo(idx)}
                      >
                        <span className="hero-dot-bar">
                          <span
                            key={isActive ? `fill-${current}-${cycle}` : 'idle'}
                            className="hero-dot-fill"
                            style={paused && isActive ? { animationPlayState: 'paused' } : undefined}
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section bg-white" id="about-preview" aria-labelledby="about-heading">
        <div className="container">
          <div className="about-layout">
            <div className="about-text reveal">
              <span className="section-label">Haqqımızda</span>
              <h2 id="about-heading" className="section-heading">
                Keyfiyyətli tikinti, mühəndis dəqiqliyi və vaxtında təhvil
              </h2>
              <p className="lead-paragraph">
                Hidro Construction MMC Azərbaycanda yeni binaların inşası, hidrotexniki və
                mühəndis-kommunikasiya qurğularının tikintisi, əsaslı təmir və ərazi abadlaşdırılması
                sahəsində ixtisaslaşmış tikinti şirkətidir.
              </p>
              <p className="body-paragraph">
                Bütün iş mərhələləri texniki normativlərə, əməyin mühafizəsi qaydalarına və müqavilə
                qrafikinə ciddi riayət olunmaqla peşəkar mühəndis komandamız tərəfindən icra edilir.
              </p>
              <div>
                <Link
                  to="/haqqimizda"
                  className="text-link"
                  onMouseEnter={() => prefetchRoute('/haqqimizda')}
                >
                  Şirkət haqqında ətraflı →
                </Link>
              </div>
            </div>

            <figure className="about-media reveal reveal-delay-1">
              <SmartImage
                src="/assets/about.jpg"
                alt="Tikinti meydançasında mühəndislərin iş prosesi"
                loading="lazy"
                decoding="async"
                className="about-img"
              />
              <figcaption className="media-caption">
                Bakı şəhərində tikinti və mühəndis nəzarəti prosesi
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="section bg-light" aria-labelledby="services-heading">
        <div className="container">
          <div className="section-header reveal">
            <div>
              <span className="section-label">Xidmətlər</span>
              <h2 id="services-heading" className="section-heading">
                Fəaliyyət istiqamətləri
              </h2>
            </div>
            <Link
              to="/xidmetler"
              className="text-link"
              onMouseEnter={() => prefetchRoute('/xidmetler')}
            >
              Bütün xidmətlər →
            </Link>
          </div>

          <ol className="services-list">
            {HOME_SERVICES_PREVIEW.map((srv, idx) => (
              <li
                key={srv.num}
                className={`service-row reveal${idx % 2 === 1 ? ' reveal-delay-1' : ''}`}
              >
                <span className="service-num">{srv.num}</span>
                <div>
                  <h3 className="service-title">{srv.title}</h3>
                  <p className="service-desc">{srv.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="section bg-white" aria-labelledby="projects-heading">
        <div className="container">
          <div className="section-header reveal">
            <div>
              <span className="section-label">Portfel</span>
              <h2 id="projects-heading" className="section-heading">
                Seçilmiş layihələr
              </h2>
            </div>
            <Link
              to="/layiheler"
              className="text-link"
              onMouseEnter={() => prefetchRoute('/layiheler')}
            >
              Bütün layihələr →
            </Link>
          </div>

          <div className="portfolio-grid reveal">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* CORPORATE VIDEO SHOWCASE BAND */}
      <section className="video-band" aria-labelledby="video-heading">
        <SmartImage
          src="/assets/about.jpg"
          alt="Tikinti meydançasında mühəndislik və texnika işləri"
          loading="lazy"
          decoding="async"
          className="video-band-bg"
        />
        <div className="container video-band-inner reveal">
          <div className="video-band-copy">
            <span className="section-label">Video icmal</span>
            <h2 id="video-heading" className="section-heading">
              Tikinti meydançalarımızdan kadrlar
            </h2>
            <p className="video-band-desc">
              İcra etdiyimiz obyektlərin tikinti mərhələləri, müasir ağır texnika parkımız və
              mühəndis komandamızın iş prosesi ilə yaxından tanış olun.
            </p>
          </div>
          <button
            type="button"
            className="video-play-btn"
            onClick={() =>
              openVideoModal(
                'Hidro Construction — Tikinti prosesindən video icmal',
                siteConfig.media.showreelVideo,
                siteConfig.media.showreelPoster
              )
            }
          >
            <span className="video-play-icon" aria-hidden="true">
              ▶
            </span>
            <span>Videonu izlə</span>
          </button>
        </div>
      </section>

      {/* UNDERSTATED COMPANY STATS */}
      <StatsBand />

      {/* CLOSING CTA BAND */}
      <section className="section bg-light" aria-labelledby="cta-heading">
        <div className="container">
          <div className="section-header reveal" style={{ marginBottom: 0 }}>
            <div>
              <span className="section-label">Əməkdaşlıq</span>
              <h2 id="cta-heading" className="section-heading">
                Layihəniz barədə danışaq
              </h2>
              <p className="section-intro" style={{ marginTop: 10 }}>
                Yeni tikinti, əsaslı təmir və ya abadlıq layihələri üçün əlaqə səhifəmizdən müraciət
                edə bilərsiniz.
              </p>
            </div>
            <div>
              <Link
                to="/elaqe"
                className="btn btn-primary"
                onMouseEnter={() => prefetchRoute('/elaqe')}
              >
                Əlaqə səhifəsinə keç
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
