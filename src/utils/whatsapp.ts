import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Beynəlxalq WhatsApp nömrəsini təmizləyir (+, boşluq, tire olmadan yalnız rəqəmlər).
 */
export function sanitizeWhatsAppNumber(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function hasWhatsAppNumber(): boolean {
  return sanitizeWhatsAppNumber(SITE_CONFIG.contact.whatsappNumber).length >= 10;
}

/**
 * WhatsApp URL-i qurur: https://wa.me/{number}?text={encodedMessage}
 * Layihə səhifəsindən açıldıqda layihənin adını mesaja əlavə edir.
 */
export function buildWhatsAppUrl(projectTitle?: string): string | null {
  const cleanNumber = sanitizeWhatsAppNumber(SITE_CONFIG.contact.whatsappNumber);
  if (cleanNumber.length < 10) return null;

  const baseMessage = SITE_CONFIG.contact.whatsappDefaultMessage;
  const fullMessage = projectTitle
    ? `${baseMessage} Layihə: ${projectTitle}.`
    : baseMessage;

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(fullMessage)}`;
}

export function sanitizePhoneHref(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const cleaned = trimmed.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : null;
}

export function sanitizeEmailHref(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || !trimmed.includes('@')) return null;
  return `mailto:${trimmed}`;
}
