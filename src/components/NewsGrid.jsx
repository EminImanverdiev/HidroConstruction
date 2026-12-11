import { newsItems } from '../data/siteData';
import { useModal } from '../context/ModalContext';
import SmartImage from './SmartImage';

export default function NewsGrid({ className = 'news-grid' }) {
  const { openArticleModal } = useModal();

  return (
    <div className={className}>
      {newsItems.map((item) => {
        const handleOpen = () =>
          openArticleModal(item.title, item.date, item.image, item.paragraphs);

        return (
          <article className="news-item" key={item.id}>
            <button
              type="button"
              className="news-photo-btn"
              aria-label={item.title}
              onClick={handleOpen}
            >
              <SmartImage
                src={item.image}
                alt={item.alt}
                className="news-photo"
                loading="lazy"
                decoding="async"
              />
            </button>

            <span className="news-date">{item.date}</span>

            <h3 className="news-title">
              <button type="button" onClick={handleOpen}>
                {item.title}
              </button>
            </h3>

            <p className="news-excerpt">{item.excerpt}</p>
          </article>
        );
      })}
    </div>
  );
}
