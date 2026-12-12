/**
 * KSTBCA Selection Trials — Complete Google Apps Script (Code.gs)
 *
 * STRICT SEPARATION (Nothing mixed!):
 *  - Direct registrations (no coupon code)  --> saved ONLY in "Registrations"
 *  - Coupon KST101 leads                    --> saved ONLY in "KST101" (or "<Name> - KST101")
 *  - Coupon KST102 leads                    --> saved ONLY in "KST102" (or "<Name> - KST102")
 *  - ... up to KST110                       --> each coupon has its own separate sheet tab!
 *  - "Influencer_Codes" tab                 --> map each code (KST101-KST110) to an influencer's
 *                                               name & track live Total Leads per influencer.
 *
 * All registration tabs have 19 clean dedicated columns (including Coupon Code & Influencer Name):
 * Reference ID | Submitted At (IST) | Full Name | Mobile Number | Date of Birth |
 * Location | Trial Date | Selection Category | Playing Position | Email Address |
 * Parent/Guardian Name | Parent/Guardian Phone | Guardian Consent | Privacy Consent |
 * Source | Payment Status | UPI ID / Transaction Ref | Coupon Code | Influencer Name
 *
 * IMPORTANT — 3 STEPS TO ACTIVATE THIS SCRIPT:
 *  Step 1: Paste this ENTIRE file into Extensions -> Apps Script -> Code.gs and Save (Ctrl+S).
 *  Step 2: Select "setupSheet" in the top toolbar dropdown and click Run (authorize if prompted).
 *          This creates/upgrades "Registrations", "Influencer_Codes", and all 10 tabs (KST101-KST110).
 *  Step 3: Click Deploy -> Manage deployments -> Edit (pencil icon) -> Version: "New version" -> Deploy.
 *          (Must publish a New version or your live website will keep calling the old 17-column script!)
 */

var SHEET_NAME = 'Registrations';
var COUPON_MAP_SHEET_NAME = 'Influencer_Codes';
var SITE_BASE_URL = 'https://kstbca.com/';

var DEFAULT_COUPON_LIST = [
  ['KST101', ''],
  ['KST102', ''],
  ['KST103', ''],
  ['KST104', ''],
  ['KST105', ''],
  ['KST106', ''],
  ['KST107', ''],
  ['KST108', ''],
  ['KST109', ''],
  ['KST110', ''],
];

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
  'Coupon Code',
  'Influencer Name',
];

var COUPON_MAP_HEADERS = [
  'Coupon Code',
  'Influencer Name',
  'Total Leads',
  'Shareable Link',
];

/**
 * Run this once from the Apps Script toolbar (and anytime after you assign
 * new Influencer Names in "Influencer_Codes" if you want tab names updated immediately).
 */
function setupSheet() {
  var master = getOrCreateRegistrationTab_(SHEET_NAME);
  var mapSheet = getOrCreateCouponMapSheet_();

  // Pre-create (or sync names for) all 10 separate coupon tabs (KST101 - KST110)
  var lastRow = mapSheet.getLastRow();
  if (lastRow >= 2) {
    var rows = mapSheet.getRange(2, 1, lastRow - 1, 2).getValues();
    for (var i = 0; i < rows.length; i++) {
      var code = normalizeCouponCode_(rows[i][0]);
      if (!code) continue;
      var assignedName = sanitizeSheetName_(rows[i][1]);
      var tab = getOrCreateInfluencerTab_(code, assignedName);
      var tabName = tab.getName().replace(/'/g, "''");
      mapSheet
        .getRange(i + 2, 3)
        .setFormula("=MAX(0, COUNTA('" + tabName + "'!A:A)-1)");
    }
  }

  Logger.log(
    'Ready! "' +
      master.getName() +
      '" (direct leads), "' +
      mapSheet.getName() +
      '", and all 10 separate coupon tabs (KST101 - KST110) are configured with ' +
      HEADERS.length +
      ' columns.'
  );
}

function normalizeCouponCode_(raw) {
  if (!raw) return '';
  return String(raw).trim().replace(/\s+/g, '').slice(0, 20).toUpperCase();
}

function sanitizeSheetName_(name) {
  return String(name || '')
    .trim()
    .replace(/[:\\/?*\[\]]+/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, 80)
    .trim();
}

function formatRegistrationHeaders_(sheet) {
  var needsHeaderSync =
    sheet.getLastRow() === 0 || sheet.getLastColumn() < HEADERS.length;
  if (!needsHeaderSync) {
    var col7 = sheet.getRange(1, 7).getValue();
    var col18 = sheet.getRange(1, 18).getValue();
    var col19 = sheet.getRange(1, 19).getValue();
    if (
      col7 !== 'Trial Date' ||
      col18 !== 'Coupon Code' ||
      col19 !== 'Influencer Name'
    ) {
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
}

function getOrCreateRegistrationTab_(tabName) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var targetLower = String(tabName).toLowerCase();
  var sheet = null;

  var allSheets = ss.getSheets();
  for (var i = 0; i < allSheets.length; i++) {
    if (allSheets[i].getName().toLowerCase() === targetLower) {
      sheet = allSheets[i];
      break;
    }
  }

  if (!sheet) {
    sheet = ss.insertSheet(tabName);
  }

  formatRegistrationHeaders_(sheet);
  return sheet;
}

/**
 * Creates or verifies the "Influencer_Codes" mapping tab with all 10 pre-saved codes.
 * Never overwrites Influencer Names you have already typed in Column B!
 */
function getOrCreateCouponMapSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(COUPON_MAP_SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(COUPON_MAP_SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    var headerRange = sheet.getRange(1, 1, 1, COUPON_MAP_HEADERS.length);
    headerRange.setValues([COUPON_MAP_HEADERS]);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#DD1110');
    headerRange.setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);

    var rows = [];
    for (var i = 0; i < DEFAULT_COUPON_LIST.length; i++) {
      var code = DEFAULT_COUPON_LIST[i][0];
      rows.push([
        code,
        '',
        "=MAX(0, COUNTA('" + code + "'!A:A)-1)",
        SITE_BASE_URL + '?coupon=' + code,
      ]);
    }
    sheet.getRange(2, 1, rows.length, COUPON_MAP_HEADERS.length).setValues(rows);
    sheet.autoResizeColumns(1, COUPON_MAP_HEADERS.length);
  }

  return sheet;
}

/**
 * Looks up a coupon code in the "Influencer_Codes" tab (case-insensitive).
 * Returns { code, influencerName } if found, or null if not a saved code.
 */
function lookupInfluencerByCode_(code) {
  if (!code) return null;
  var mapSheet = getOrCreateCouponMapSheet_();
  var lastRow = mapSheet.getLastRow();

  if (lastRow >= 2) {
    var values = mapSheet.getRange(2, 1, lastRow - 1, 2).getValues();
    for (var i = 0; i < values.length; i++) {
      var rowCode = normalizeCouponCode_(values[i][0]);
      if (rowCode === code) {
        return {
          code: rowCode,
          influencerName: sanitizeSheetName_(values[i][1]),
        };
      }
    }
  }

  for (var j = 0; j < DEFAULT_COUPON_LIST.length; j++) {
    if (DEFAULT_COUPON_LIST[j][0] === code) {
      return {
        code: code,
        influencerName: '',
      };
    }
  }

  return null;
}

/**
 * Finds or creates the dedicated separate sheet for a coupon code.
 * - If no Influencer Name is assigned yet: tab is named "KST101".
 * - Once you enter a name (e.g. "Rahul") in Influencer_Codes: tab automatically
 *   renames to "Rahul - KST101" so all leads stay together in one tab!
 */
function getOrCreateInfluencerTab_(code, influencerName) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var desiredName = influencerName
    ? sanitizeSheetName_(influencerName + ' - ' + code)
    : code;
  var suffixLower = (' - ' + code).toLowerCase();
  var exactLower = desiredName.toLowerCase();
  var codeOnlyLower = code.toLowerCase();

  var sheet = null;
  var allSheets = ss.getSheets();
  for (var i = 0; i < allSheets.length; i++) {
    var nameLower = allSheets[i].getName().toLowerCase();
    if (
      nameLower === exactLower ||
      nameLower === codeOnlyLower ||
      nameLower.slice(-suffixLower.length) === suffixLower
    ) {
      sheet = allSheets[i];
      break;
    }
  }

  if (!sheet) {
    sheet = ss.insertSheet(desiredName);
  } else if (sheet.getName() !== desiredName) {
    try {
      sheet.setName(desiredName);
    } catch (_renameErr) {
      // Keep existing name if another tab already uses desiredName
    }
  }

  formatRegistrationHeaders_(sheet);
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
    couponMapSheet: COUPON_MAP_SHEET_NAME,
    columns: HEADERS.length,
    savedCodes: DEFAULT_COUPON_LIST.length,
    separateCouponSheetsOnly: true,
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

    var enteredCode = normalizeCouponCode_(
      data.couponCode || data.referralCode || ''
    );
    var influencerMatch = enteredCode
      ? lookupInfluencerByCode_(enteredCode)
      : null;

    var recordedCode = influencerMatch ? influencerMatch.code : enteredCode;
    var influencerName = influencerMatch
      ? influencerMatch.influencerName || influencerMatch.code
      : enteredCode
        ? 'Unassigned (' + enteredCode + ')'
        : 'Direct';

    var rowData = [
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
      'kstbca-landing-page',
      paymentStatusValue,
      upiRefValue,
      recordedCode,
      influencerName,
    ];

    var targetSheet;
    if (influencerMatch) {
      // STRICT SEPARATION: Coupon leads go ONLY into their dedicated tab (NOT mixed into Registrations)
      targetSheet = getOrCreateInfluencerTab_(
        influencerMatch.code,
        influencerMatch.influencerName
      );
    } else {
      // Direct leads (no coupon code) go ONLY into Registrations
      targetSheet = getOrCreateRegistrationTab_(SHEET_NAME);
    }

    targetSheet.appendRow(rowData);

    return jsonResponse_({
      ok: true,
      referenceId: refId,
      savedToSheet: targetSheet.getName(),
      couponCode: recordedCode || null,
      influencerName: influencerName,
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      message:
        err && err.message ? err.message : 'Failed to save registration.',
    });
  } finally {
    lock.releaseLock();
  }
}
