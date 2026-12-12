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
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  subject: 'Yeni tikinti',
  message: '',
};

const PHONE_PREFIX = '+994';

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.3V17h16V7.3l-8 4.9zM19.4 7H4.6L12 11.5 19.4 7z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 1 7 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 0 1 7-7zm0 9.5A2.5 2.5 0 1 0 12 6.5a2.5 2.5 0 0 0 0 5z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm1 5h-2v6l5 3 1-1.7-4-2.3V7z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 .9-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.4z" />
    </svg>
  );
}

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

    const { firstName, lastName, phone, email, subject, message } = formState;
    const name = `${firstName.trim()} ${lastName.trim()}`.trim();
    if (!firstName.trim() || !lastName.trim() || !phone.trim() || !email.trim() || !message.trim()) {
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
      phone: `${PHONE_PREFIX} ${phone.trim()}`,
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
          <div className="cx-layout">
            {/* LEFT: intro + contact info */}
            <div className="cx-info">
              <span className="cx-badge">
                <MailIcon />
                Əlaqə
              </span>
              <h2 className="cx-heading">Sizə necə kömək edə bilərik?</h2>
              <p className="cx-lead">
                Mühəndis komandamız layihəniz barədə suallarınızı cavablandırmağa hazırdır — bir
                mesaj və ya zəng qədər yaxınıq.
              </p>

              <ul className="cx-list">
                <li className="cx-item">
                  <span className="cx-icon"><MailIcon /></span>
                  <div>
                    <span className="cx-item-label">E-poçt:</span>
                    {emailHref ? (
                      <a href={emailHref} className="cx-item-value">{siteConfig.email.trim()}</a>
                    ) : (
                      <span className="cx-item-value">{siteConfig.email}</span>
                    )}
                  </div>
                </li>
                <li className="cx-item">
                  <span className="cx-icon"><PhoneIcon /></span>
                  <div>
                    <span className="cx-item-label">Telefon:</span>
                    {phoneHref ? (
                      <a href={phoneHref} className="cx-item-value">{siteConfig.phone.trim()}</a>
                    ) : (
                      <span className="cx-item-value">{siteConfig.phone}</span>
                    )}
                  </div>
                </li>
                <li className="cx-item">
                  <span className="cx-icon"><PinIcon /></span>
                  <div>
                    <span className="cx-item-label">Ünvan:</span>
                    <span className="cx-item-value">{siteConfig.address.trim()}</span>
                  </div>
                </li>
                <li className="cx-item">
                  <span className="cx-icon"><ClockIcon /></span>
                  <div>
                    <span className="cx-item-label">İş saatları:</span>
                    <span className="cx-item-value cx-item-value-sm">
                      {siteConfig.openingHours.trim()}
                    </span>
                  </div>
                </li>
                {waUrl && (
                  <li className="cx-item" id="whatsapp">
                    <span className="cx-icon cx-icon-wa"><WhatsAppIcon /></span>
                    <div>
                      <span className="cx-item-label">WhatsApp:</span>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cx-item-value cx-wa-link"
                      >
                        Birbaşa yazın →
                      </a>
                    </div>
                  </li>
                )}
              </ul>
            </div>

            {/* RIGHT: form card */}
            <div className="cx-card">
              <form className="cx-form" onSubmit={handleSubmit} noValidate>
                <div className="cx-row">
                  <div className="cx-field">
                    <label htmlFor="field-first-name">Ad*</label>
                    <input
                      type="text"
                      id="field-first-name"
                      name="firstName"
                      placeholder="Adınız"
                      autoComplete="given-name"
                      required
                      value={formState.firstName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="cx-field">
                    <label htmlFor="field-last-name">Soyad*</label>
                    <input
                      type="text"
                      id="field-last-name"
                      name="lastName"
                      placeholder="Soyadınız"
                      autoComplete="family-name"
                      required
                      value={formState.lastName}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="cx-field">
                  <label htmlFor="field-email">E-poçt*</label>
                  <input
                    type="email"
                    id="field-email"
                    name="email"
                    placeholder="E-poçt ünvanınızı daxil edin"
                    autoComplete="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="cx-field">
                  <label htmlFor="field-phone">Telefon nömrəsi*</label>
                  <div className="cx-phone">
                    <span className="cx-phone-prefix" aria-hidden="true">
                      <span className="cx-flag">🇦🇿</span>
                      {PHONE_PREFIX}
                    </span>
                    <input
                      type="tel"
                      id="field-phone"
                      name="phone"
                      placeholder="50 123 45 67"
                      autoComplete="tel-national"
                      required
                      value={formState.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="cx-field">
                  <label htmlFor="field-subject">Mövzu</label>
                  <select
                    id="field-subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                  >
                    <option value="Yeni tikinti">Yeni tikinti</option>
                    <option value="Hidrotexniki qurğular">Hidrotexniki qurğular</option>
                    <option value="Əsaslı təmir və yenidənqurma">Əsaslı təmir və yenidənqurma</option>
                    <option value="Ərazi abadlaşdırılması">Ərazi abadlaşdırılması</option>
                    <option value="Digər sorğu">Digər sorğu</option>
                  </select>
                </div>

                <div className="cx-field">
                  <label htmlFor="field-message">Mesaj*</label>
                  <textarea
                    id="field-message"
                    name="message"
                    rows="5"
                    placeholder="Sualınızı, layihə təfərrüatlarını və ya təklifinizi yazın..."
                    required
                    value={formState.message}
                    onChange={handleChange}
                  />
                </div>

                <div className="cx-footer">
                  <button type="submit" className="cx-submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Göndərilir...' : 'Göndər'}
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
