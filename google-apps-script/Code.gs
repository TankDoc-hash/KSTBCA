/**
 * KSTBCA Selection Trials — Complete Google Apps Script (Code.gs)
 *
 * Step 1: Paste this entire script into Extensions → Apps Script → Code.gs and Save.
 * Step 2: Select "setupSheet" in the toolbar dropdown and click Run (authorize when prompted).
 *         This immediately creates & formats the "Registrations" tab in your Google Sheet.
 * Step 3: Click Deploy → Manage deployments → Edit (pencil) → Version: New version
 *         → Execute as: Me → Who has access: Anyone → Deploy.
 */

var SHEET_NAME = 'Registrations';

var HEADERS = [
  'Reference ID',
  'Submitted At (IST)',
  'Full Name',
  'Mobile Number',
  'Date of Birth',
  'Location',
  'Other Location',
  'Selection Category',
  'Playing Position',
  'Email Address',
  'Parent/Guardian Name',
  'Parent/Guardian Phone',
  'Guardian Consent',
  'Privacy Consent',
  'Source',
];

/**
 * Run this once manually from the Apps Script toolbar to authorize
 * permissions and create the formatted "Registrations" tab right away.
 */
function setupSheet() {
  var sheet = getOrCreateSheet_();
  Logger.log('Ready! Sheet "' + sheet.getName() + '" is configured.');
}

function getOrCreateSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#171311');
    headerRange.setFontColor('#FFF8E8');
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, HEADERS.length);
  }

  return sheet;
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return jsonResponse_({
    ok: true,
    service: 'KSTBCA Trial Registration Webhook',
    sheet: SHEET_NAME,
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, message: 'Empty request payload.' });
    }

    var data = JSON.parse(e.postData.contents);
    var sheet = getOrCreateSheet_();
    var now = new Date();
    var istTimestamp = Utilities.formatDate(
      now,
      'Asia/Kolkata',
      'dd-MM-yyyy hh:mm:ss a'
    );
    var refId =
      'KSTBCA-' +
      Utilities.formatDate(now, 'Asia/Kolkata', 'yyMMddHHmmss') +
      '-' +
      Math.floor(10 + Math.random() * 90);

    sheet.appendRow([
      refId,
      istTimestamp,
      data.fullName || '',
      data.mobileNumber || '',
      data.dateOfBirth || '',
      data.currentLocation || '',
      data.otherLocation || '',
      data.selectionCategory || '',
      data.playingPosition || '',
      data.emailAddress || '',
      data.parentGuardianName || '',
      data.parentGuardianPhone || '',
      data.parentGuardianConsent ? 'Yes' : 'No',
      data.privacyConsent ? 'Yes' : 'No',
      data.source || 'kstbca-landing-page',
    ]);

    return jsonResponse_({
      ok: true,
      referenceId: refId,
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      message: err && err.message ? err.message : 'Failed to save registration.',
    });
  } finally {
    lock.releaseLock();
  }
}
