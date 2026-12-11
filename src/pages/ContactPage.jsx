import { useState } from 'react';
import {
  siteConfig,
  faqItems,
  buildWhatsAppUrl,
  sanitizeTelHref,
  sanitizeMailtoHref,
} from '../data/siteData';
import { submitFormToSheet } from '../utils/formSubmit';
import { usePageMeta } from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  subject: 'Yeni tikinti',
  message: '',
};

export default function ContactPage() {
  usePageMeta(
    'Əlaqə | Hidro Construction MMC',
    'Hidro Construction MMC əlaqə məlumatları, WhatsApp, müraciət formu və tez-tez verilən suallar (FAQ).'
  );

  const [openFaqId, setOpenFaqId] = useState(faqItems[0]?.id || null);

  const [formState, setFormState] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ text: '', isError: false });

  const phoneHref = sanitizeTelHref(siteConfig.phone);
  const emailHref = sanitizeMailtoHref(siteConfig.email);
  const waUrl = buildWhatsAppUrl();

  function handleChange(e) {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (isSubmitting) return;

    const { name, phone, email, subject, message } = formState;
    if (!name.trim() || !phone.trim() || !email.trim() || !message.trim()) {
      setFeedback({
        text: 'Zəhmət olmasa bütün vacib sahələri doldurun.',
        isError: true,
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback({ text: '', isError: false });

    const result = await submitFormToSheet({
      formType: 'Əlaqə',
      name,
      phone,
      email,
      subject,
      message,
    });

    setIsSubmitting(false);

    if (result.ok) {
      setFeedback({
        text: 'Müraciətiniz qəbul edildi. Komandamız ən qısa zamanda sizinlə əlaqə saxlayacaq.',
        isError: false,
      });
      setFormState(INITIAL_FORM);
    } else {
      setFeedback({
        text: result.error,
        isError: true,
      });
    }
  }

  return (
    <>
      <PageBanner
        image="/assets/banner-contact.jpg"
        breadcrumbs={[{ label: 'Ana səhifə', to: '/' }, { label: 'Əlaqə' }]}
        title="Əlaqə"
        subtitle="Layihə sorğuları və əməkdaşlıq təklifləri üçün əlaqə məlumatlarımızdan və ya müraciət formundan istifadə edin."
      />

      <section className="section bg-white">
        <div className="container">
          <div className="contact-layout">
            <div>
              <dl className="contact-list">
                <div className="contact-item">
                  <dt>Telefon</dt>
                  <dd>
                    {phoneHref ? (
                      <a href={phoneHref}>{siteConfig.phone.trim()}</a>
                    ) : (
                      siteConfig.phone
                    )}
                  </dd>
                </div>
                <div className="contact-item">
                  <dt>E-poçt</dt>
                  <dd>
                    {emailHref ? (
                      <a href={emailHref}>{siteConfig.email.trim()}</a>
                    ) : (
                      siteConfig.email
                    )}
                  </dd>
                </div>
                <div className="contact-item">
                  <dt>Ünvan</dt>
                  <dd>{siteConfig.address.trim()}</dd>
                </div>
                <div className="contact-item">
                  <dt>İş saatları</dt>
                  <dd>{siteConfig.openingHours.trim()}</dd>
                </div>
              </dl>

              <div className="contact-whatsapp" id="whatsapp">
                <p className="contact-wa-note">
                  Sürətli əlaqə üçün birbaşa WhatsApp vasitəsilə yaza bilərsiniz.
                </p>
                {waUrl && (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    WhatsApp-da yaz
                  </a>
                )}
              </div>
            </div>

            <div className="contact-form-wrap">
              <h2 className="form-title">Müraciət göndərin</h2>
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="field-name">Ad və Soyad *</label>
                    <input
                      type="text"
                      id="field-name"
                      name="name"
                      required
                      autoComplete="name"
                      value={formState.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="field-phone">Telefon *</label>
                    <input
                      type="tel"
                      id="field-phone"
                      name="phone"
                      required
                      placeholder="+994 __ ___ __ __"
                      autoComplete="tel"
                      value={formState.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="field-email">E-poçt *</label>
                    <input
                      type="email"
                      id="field-email"
                      name="email"
                      required
                      autoComplete="email"
                      value={formState.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="field-subject">Mövzu</label>
                    <select
                      id="field-subject"
                      name="subject"
                      value={formState.subject}
                      onChange={handleChange}
                    >
                      <option value="Yeni tikinti">Yeni tikinti</option>
                      <option value="Hidrotexniki qurğular">Hidrotexniki qurğular</option>
                      <option value="Əsaslı təmir və yenidənqurma">
                        Əsaslı təmir və yenidənqurma
                      </option>
                      <option value="Ərazi abadlaşdırılması">Ərazi abadlaşdırılması</option>
                      <option value="Digər sorğu">Digər sorğu</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="field-message">Mesajınız *</label>
                  <textarea
                    id="field-message"
                    name="message"
                    rows="5"
                    required
                    value={formState.message}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-footer">
                  <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                    {isSubmitting ? 'Göndərilir...' : 'Sorğunu göndər'}
                  </button>
                  {feedback.text && (
                    <p
                      className={`form-feedback${feedback.isError ? ' is-error' : ''}`}
                      role="status"
                      aria-live="polite"
                    >
                      {feedback.text}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>

          <div className="contact-map-section">
            <iframe
              title="Hidro Construction MMC — Bakı ofisi xəritəsi"
              className="contact-map-frame"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=49.845%2C40.390%2C49.915%2C40.425&layer=mapnik"
            />
          </div>
        </div>
      </section>

      <section className="section bg-light" id="faq" aria-labelledby="faq-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">FAQ</span>
              <h2 id="faq-heading" className="section-heading">
                Tez-tez verilən suallar
              </h2>
            </div>
            <p className="section-intro">
              Tikinti, layihələndirmə, qiymət təklifi və əməkdaşlıq prosesi ilə bağlı ən çox
              soruşulan suallar.
            </p>
          </div>

          <div className="faq-list">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqId === item.id;
              const panelId = `${item.id}-panel`;
              const btnId = `${item.id}-btn`;

              return (
                <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.id}>
                  <h3 className="faq-question-heading">
                    <button
                      type="button"
                      id={btnId}
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    >
                      <span className="faq-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="faq-question-text">{item.question}</span>
                      <span className="faq-icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="faq-answer-wrap"
                    hidden={!isOpen}
                  >
                    <p className="faq-answer">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
