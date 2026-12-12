/**
 * Hidro Construction MMC — Yalnız E-poçt (Cədvəl formatında) Form Göndəricisi
 * Google Sheets tələb olunmur — bütün müraciətlər birbaşa HTML cədvəl kimi e-poçta gəlir.
 *
 * QURAŞDIRMA:
 * 1. https://script.new açın (və ya mövcud Apps Script layihənizi açın).
 * 2. Aşağıdakı TARGET_EMAIL hissəsinə müraciətlərin gedəcəyi e-poçtu yazın.
 * 3. Ctrl + S ilə yadda saxlayın.
 * 4. Mövcud layihədə: Deploy → Manage deployments → Edit (qələm) → Version: "New version" → Deploy.
 *    (Yeni layihədə: Deploy → New deployment → Web app → Execute as: Me → Who has access: Anyone → Deploy.)
 */

var TARGET_EMAIL = 'emin.imanverdievv@gmail.com'; // Şirkət üçün: 'info@hidroconstruction.az'

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildRow(label, valueHtml, striped) {
  var bg = striped ? '#F8F8F5' : '#FFFFFF';
  return (
    '<tr style="background-color:' + bg + ';">' +
    '  <td style="padding:12px 16px;border:1px solid #E5E5DF;width:190px;font-weight:700;color:#202020;vertical-align:top;font-size:13px;">' +
    escapeHtml(label) +
    '  </td>' +
    '  <td style="padding:12px 16px;border:1px solid #E5E5DF;color:#202020;vertical-align:top;font-size:14px;line-height:1.6;">' +
    valueHtml +
    '  </td>' +
    '</tr>'
  );
}

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    var submittedAt = data.submittedAt || new Date().toLocaleString('az-AZ');
    var formType = data.formType || 'Əlaqə';
    var name = data.name || '-';
    var phone = data.phone || '-';
    var email = data.email || '-';
    var subject = data.subject || '-';
    var message = data.message || '-';
    var page = data.page || '-';

    var phoneClean = String(phone).replace(/[^\d+]/g, '');
    var phoneHtml = phoneClean
      ? '<a href="tel:' + escapeHtml(phoneClean) + '" style="color:#202020;text-decoration:none;font-weight:600;">' + escapeHtml(phone) + '</a>'
      : escapeHtml(phone);

    var emailHtml =
      email.indexOf('@') !== -1
        ? '<a href="mailto:' + escapeHtml(email) + '" style="color:#7A580E;text-decoration:underline;">' + escapeHtml(email) + '</a>'
        : escapeHtml(email);

    var messageHtml = escapeHtml(message).replace(/\r?\n/g, '<br>');

    var htmlBody =
      '<div style="font-family:Inter,Arial,sans-serif;background-color:#F5F5F2;padding:24px;">' +
      '  <div style="max-width:680px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E5E5DF;">' +
      '    <div style="background-color:#202020;padding:20px 24px;border-bottom:3px solid #E7B73B;">' +
      '      <div style="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#E7B73B;">HIDRO CONSTRUCTION MMC</div>' +
      '      <div style="margin-top:6px;font-size:20px;font-weight:700;color:#FFFFFF;">Yeni ' + escapeHtml(formType) + ' müraciəti</div>' +
      '    </div>' +
      '    <div style="padding:24px;">' +
      '      <table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;">' +
      buildRow('Tarix (Bakı)', escapeHtml(submittedAt), false) +
      buildRow('Form növü', escapeHtml(formType), true) +
      buildRow('Ad və Soyad', '<strong>' + escapeHtml(name) + '</strong>', false) +
      buildRow('Telefon', phoneHtml, true) +
      buildRow('E-poçt', emailHtml, false) +
      buildRow('Mövzu / Vakansiya', escapeHtml(subject), true) +
      buildRow('Mesaj / Qeyd', messageHtml, false) +
      buildRow('Səhifə', escapeHtml(page), true) +
      '      </table>' +
      '      <p style="margin:18px 0 0;font-size:12px;color:#5A5A56;">' +
      '        Birbaşa cavab yazmaq üçün poçt proqramınızda <strong>Reply / Cavabla</strong> düyməsini sıxa bilərsiniz.' +
      '      </p>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    var plainBody =
      'Hidro Construction MMC — Yeni ' + formType + ' müraciəti\n' +
      '--------------------------------------------------\n' +
      'Tarix (Bakı): ' + submittedAt + '\n' +
      'Form növü: ' + formType + '\n' +
      'Ad və Soyad: ' + name + '\n' +
      'Telefon: ' + phone + '\n' +
      'E-poçt: ' + email + '\n' +
      'Mövzu / Vakansiya: ' + subject + '\n' +
      'Mesaj / Qeyd:\n' + message + '\n\n' +
      'Səhifə: ' + page;

    var mailOptions = {
      to: TARGET_EMAIL,
      subject: '[Hidro Construction] ' + formType + ' — ' + name + ' (' + subject + ')',
      body: plainBody,
      htmlBody: htmlBody,
      name: 'Hidro Construction Sayt',
    };

    if (email && email.indexOf('@') !== -1) {
      mailOptions.replyTo = email;
    }

    MailApp.sendEmail(mailOptions);

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, status: 'Hidro Construction e-poçt xidməti aktivdir.' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Redaktorda bu funksiyanı seçib "Run" basın:
 * - Google-dan e-poçt göndərmə icazəsini alır,
 * - TARGET_EMAIL ünvanına test cədvəl maili göndərir.
 */
function testMail() {
  var fakeEvent = {
    postData: {
      contents: JSON.stringify({
        submittedAt: new Date().toLocaleString('az-AZ'),
        formType: 'Test',
        name: 'Test İstifadəçi',
        phone: '+994 50 123 45 67',
        email: 'test@example.com',
        subject: 'Yoxlama',
        message: 'Bu, Apps Script redaktorundan göndərilən test mailidir.',
        page: 'Apps Script redaktoru',
      }),
    },
  };
  var result = doPost(fakeEvent);
  Logger.log(result.getContent());
}
