import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import SmartImage from '../components/SmartImage';
import { submitFormToSheet } from '../utils/formSubmit';

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [modal, setModal] = useState(null);
  const [applyFeedback, setApplyFeedback] = useState({ text: '', isError: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const closeBtnRef = useRef(null);

  const closeModal = useCallback(() => {
    setModal(null);
    setApplyFeedback({ text: '', isError: false });
    setIsSubmitting(false);
  }, []);

  const openArticleModal = useCallback((title, kicker, imageSrc, paragraphs = []) => {
    setApplyFeedback({ text: '', isError: false });
    setModal({ type: 'article', title, kicker, imageSrc, paragraphs });
  }, []);

  const openVideoModal = useCallback((title, videoSrc, posterPath) => {
    setApplyFeedback({ text: '', isError: false });
    setModal({ type: 'video', title, kicker: 'Video təqdimat', videoSrc, posterPath });
  }, []);

  const openApplyModal = useCallback((kicker, subjectTitle) => {
    setApplyFeedback({ text: '', isError: false });
    setIsSubmitting(false);
    setModal({ type: 'apply', kicker, title: subjectTitle });
  }, []);

  useEffect(() => {
    if (!modal) {
      document.body.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    function onKeyDown(e) {
      if (e.key === 'Escape') closeModal();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [modal, closeModal]);

  async function handleApplySubmit(e) {
    e.preventDefault();
    if (isSubmitting) return;

    const formEl = e.currentTarget;
    const formData = new FormData(formEl);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('note') || '').trim();

    if (!name || !phone || !email || !message) {
      setApplyFeedback({
        text: 'Zəhmət olmasa bütün vacib sahələri doldurun.',
        isError: true,
      });
      return;
    }

    setIsSubmitting(true);
    setApplyFeedback({ text: '', isError: false });

    const result = await submitFormToSheet({
      formType: modal?.kicker || 'Vakansiya',
      name,
      phone,
      email,
      subject: modal?.title || '',
      message,
    });

    setIsSubmitting(false);

    if (result.ok) {
      setApplyFeedback({
        text: 'Müraciətiniz qəbul edildi. Ən qısa zamanda geri dönüş ediləcək.',
        isError: false,
      });
      formEl.reset();
    } else {
      setApplyFeedback({
        text: result.error,
        isError: true,
      });
    }
  }

  return (
    <ModalContext.Provider
      value={{ openArticleModal, openVideoModal, openApplyModal, closeModal }}
    >
      {children}

      {modal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shared-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="modal-dialog">
            <div className="modal-header">
              <div>
                <span className="modal-meta-kicker">{modal.kicker || ''}</span>
                <h2 className="modal-title" id="shared-modal-title">
                  {modal.title || ''}
                </h2>
              </div>
              <button
                type="button"
                className="modal-close"
                ref={closeBtnRef}
                onClick={closeModal}
                aria-label="Bağla"
              >
                ×
              </button>
            </div>

            <div className="modal-body">
              {modal.type === 'article' && (
                <>
                  {modal.imageSrc && (
                    <div className="modal-img-wrap">
                      <SmartImage src={modal.imageSrc} alt={modal.title} />
                    </div>
                  )}
                  {modal.paragraphs?.length > 0 && (
                    <div className="modal-article-text">
                      {modal.paragraphs.map((text, i) => (
                        <p key={i}>{text}</p>
                      ))}
                    </div>
                  )}
                </>
              )}

              {modal.type === 'video' && (
                <>
                  {modal.videoSrc ? (
                    <video
                      className="modal-video-player"
                      src={modal.videoSrc}
                      controls
                      autoPlay
                      playsInline
                    />
                  ) : (
                    <>
                      <div className="modal-img-wrap">
                        <SmartImage
                          src={modal.posterPath || '/assets/about.jpg'}
                          alt={modal.title}
                        />
                      </div>
                      <p className="body-paragraph">
                        Şirkətin real MP4 videosunu assets/videos/showreel.mp4 ünvanına yerləşdirib
                        src/data/siteData.js faylında showreelVideo sahəsinə yazdıqda video burada
                        birbaşa oynadılacaq.
                      </p>
                    </>
                  )}
                </>
              )}

              {modal.type === 'apply' && (
                <form className="contact-form" onSubmit={handleApplySubmit} noValidate>
                  <div className="form-group">
                    <label htmlFor="apply-name">Ad və Soyad *</label>
                    <input type="text" id="apply-name" name="name" required />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="apply-phone">Telefon *</label>
                      <input
                        type="tel"
                        id="apply-phone"
                        name="phone"
                        required
                        placeholder="+994 __ ___ __ __"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="apply-email">E-poçt *</label>
                      <input type="email" id="apply-email" name="email" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="apply-note">Qeyd / Təklif *</label>
                    <textarea id="apply-note" name="note" rows="4" required />
                  </div>
                  <div className="form-footer">
                    <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                      {isSubmitting ? 'Göndərilir...' : 'Göndər'}
                    </button>
                    {applyFeedback.text && (
                      <p
                        className={`form-feedback${applyFeedback.isError ? ' is-error' : ''}`}
                        role="status"
                        aria-live="polite"
                      >
                        {applyFeedback.text}
                      </p>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal must be used inside ModalProvider');
  return ctx;
}
