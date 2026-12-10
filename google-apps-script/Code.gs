/**
 * KSTBCA Selection Trials — Complete Google Apps Script (Code.gs)
 *
 * Tracks ALL 17 fields in dedicated columns:
 * Reference ID | Submitted At (IST) | Full Name | Mobile Number | Date of Birth |
 * Location | Trial Date | Selection Category | Playing Position | Email Address |
 * Parent/Guardian Name | Parent/Guardian Phone | Guardian Consent | Privacy Consent |
 * Source | Payment Status | UPI ID / Transaction Ref
 *
 * Step 1: Paste this entire script into Extensions → Apps Script → Code.gs and Save.
 * Step 2: Select "setupSheet" in the toolbar dropdown and click Run (authorize if prompted).
 *         This creates or upgrades the "Registrations" header row safely without touching existing rows.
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
  'Trial Date',
  'Selection Category',
  'Playing Position',
  'Email Address',
  'Parent/Guardian Name',
  'Parent/Guardian Phone',
  'Guardian Consent',
  'Privacy Consent',
  'Source',
  'Payment Status',
  'UPI ID / Transaction Ref',
];

/**
 * Run this once from the Apps Script toolbar to authorize permissions
 * and create/upgrade the formatted "Registrations" tab right away.
 */
function setupSheet() {
  var sheet = getOrCreateSheet_();
  Logger.log('Ready! Sheet "' + sheet.getName() + '" has ' + HEADERS.length + ' columns configured.');
}

function getOrCreateSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  // Create headers if empty, or safely upgrade Row 1 in place (adds new columns without shifting existing rows)
  var needsHeaderSync = sheet.getLastRow() === 0 || sheet.getLastColumn() < HEADERS.length;
  if (!needsHeaderSync) {
    var col7 = sheet.getRange(1, 7).getValue();
    if (col7 !== 'Trial Date') {
      needsHeaderSync = true;
    }
  }

  if (needsHeaderSync) {
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setValues([HEADERS]);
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
    columns: HEADERS.length,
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

    var trialDateValue = data.trialDate || data.otherLocation || 'TBD';
    var paymentStatusValue = data.paymentStatus || 'QR Payment Completed';
    var upiRefValue = data.upiReference || data.paymentReference || '';

    sheet.appendRow([
      refId,
      istTimestamp,
      data.fullName || '',
      data.mobileNumber || '',
      data.dateOfBirth || '',
      data.currentLocation || '',
      trialDateValue,
      data.selectionCategory || '',
      data.playingPosition || '',
      data.emailAddress || '',
      data.parentGuardianName || '',
      data.parentGuardianPhone || '',
      data.parentGuardianConsent ? 'Yes' : 'No',
      data.privacyConsent ? 'Yes' : 'No',
      data.source || 'kstbca-landing-page',
      paymentStatusValue,
      upiRefValue,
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
