/**
 * Hidro Construction MMC — Google Sheets Form Qəbuledicisi (Apps Script)
 *
 * QURAŞDIRMA (2 dəqiqə):
 * 1. Google Sheets açın (https://sheets.new) və fayla ad verin (məs: "Hidro Construction Müraciətlər").
 * 2. Üst menyudan: Extensions → Apps Script seçin.
 * 3. Açılan redaktordakı mövcud kodu silin və bu faylın bütün məzmununu ora yapışdırın.
 * 4. (İstəyə bağlı) Aşağıdakı NOTIFY_EMAIL sahəsinə öz e-poçtunuzu yazsanız,
 *    hər müraciətdə həm cədvələ düşəcək, həm də mail gələcək.
 * 5. Yadda saxlayın (Ctrl+S) → sağ yuxarıda "Deploy" → "New deployment" seçin.
 * 6. Type: "Web app" seçin:
 *      - Execute as: "Me"
 *      - Who has access: "Anyone"
 * 7. "Deploy" basın → Google icazə istəyəndə "Authorize access" → Advanced → Go to ... (unsafe) → Allow.
 * 8. Verilən "Web app URL" linkini kopyalayıb src/data/siteData.js faylında
 *    `forms.googleSheetsWebhookUrl` sahəsinə yapışdırın.
 */

var SHEET_NAME = 'Müraciətlər';
var NOTIFY_EMAIL = ''; // Məsələn: 'info@hidroconstruction.az' (boş qalsa yalnız cədvələ yazar)

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    if (sheet.getLastRow() === 0) {
      var headers = [
        'Tarix (Bakı)',
        'Form növü',
        'Ad və Soyad',
        'Telefon',
        'E-poçt',
        'Mövzu / Vakansiya',
        'Mesaj / Qeyd',
        'Səhifə',
      ];
      sheet.appendRow(headers);
      var headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#202020');
      headerRange.setFontColor('#E7B73B');
      sheet.setFrozenRows(1);
    }

    var row = [
      data.submittedAt || new Date().toLocaleString('az-AZ'),
      data.formType || 'Əlaqə',
      data.name || '',
      data.phone || '',
      data.email || '',
      data.subject || '',
      data.message || '',
      data.page || '',
    ];

    sheet.appendRow(row);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: '[Hidro Construction] Yeni ' + (data.formType || 'müraciət') + ': ' + (data.name || ''),
        body:
          'Yeni müraciət daxil oldu:\n\n' +
          'Tarix: ' + row[0] + '\n' +
          'Form növü: ' + row[1] + '\n' +
          'Ad və Soyad: ' + row[2] + '\n' +
          'Telefon: ' + row[3] + '\n' +
          'E-poçt: ' + row[4] + '\n' +
          'Mövzu: ' + row[5] + '\n' +
          'Mesaj:\n' + row[6] + '\n\n' +
          'Səhifə: ' + row[7],
      });
    }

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
    JSON.stringify({ ok: true, status: 'Hidro Construction webhook aktivdir.' })
  ).setMimeType(ContentService.MimeType.JSON);
}
