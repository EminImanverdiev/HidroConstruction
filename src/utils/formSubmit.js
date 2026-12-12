import { siteConfig } from '../data/siteData';

function formatBakuTimestamp() {
  try {
    return new Intl.DateTimeFormat('az-AZ', {
      timeZone: 'Asia/Baku',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return new Date().toISOString();
  }
}

/**
 * Sends form submissions directly to email (formatted as an HTML table) via Google Apps Script Web App.
 * Uses `mode: 'no-cors'` + `text/plain;charset=utf-8` to work reliably across all browsers without CORS issues.
 */
export async function submitFormToSheet({
  formType,
  name,
  phone,
  email,
  subject,
  message,
}) {
  const webhookUrl = (
    siteConfig.forms?.webhookUrl ||
    siteConfig.forms?.googleSheetsWebhookUrl ||
    ''
  ).trim();
  if (!webhookUrl) {
    return {
      ok: false,
      error:
        'Form göndərmə linki hələ qoşulmayıb. src/data/siteData.js faylında forms.webhookUrl sahəsini doldurun.',
    };
  }

  const payload = {
    submittedAt: formatBakuTimestamp(),
    formType: formType || 'Əlaqə',
    name: String(name || '').trim(),
    phone: String(phone || '').trim(),
    email: String(email || '').trim(),
    subject: String(subject || '').trim(),
    message: String(message || '').trim(),
    page: typeof window !== 'undefined' ? window.location.href : '',
  };

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    return { ok: true };
  } catch (err) {
    console.error('[HidroForm] xəta:', err);
    return {
      ok: false,
      error:
        'Göndərmə zamanı bağlantı xətası baş verdi. Zəhmət olmasa yenidən cəhd edin və ya WhatsApp ilə yazın.',
    };
  }
}
