// ============================================================
// Wedding RSVP - Google Apps Script
// ------------------------------------------------------------
// Setup steps (one-time per client):
// 1. Open Google Sheets → Extensions → Apps Script
// 2. Paste this entire file, replacing any existing code
// 3. Click Deploy → New deployment → Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 4. Click Deploy → Copy the Web app URL
// 5. Paste that URL into weddingData.js → rsvpEndpoint
// ============================================================

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  // Add header row if sheet is empty
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp', 'Name', 'Email', 'Phone', 'Guests', 'Dietary', 'Message']);
    sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
  }

  const p = e.parameter;
  sheet.appendRow([
    p.timestamp || new Date().toISOString(),
    p.name || '',
    p.email || '',
    p.phone || '',
    p.guestCount || '',
    p.dietaryPreference || '',
    p.message || ''
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'success' }))
    .setMimeType(ContentService.MimeType.JSON);
}
