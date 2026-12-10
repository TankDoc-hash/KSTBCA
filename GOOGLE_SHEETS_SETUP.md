# Connecting KSTBCA Trial Registrations to Google Sheets

This landing page never fakes a successful registration. The confirmation screen (`REGISTRATION RECEIVED!`) and Reference ID are only displayed after Google Sheets returns `{ "ok": true, "referenceId": "..." }`.

## Quick Setup (2 Minutes)

1. Open Google Sheets at https://sheets.new and name the spreadsheet **KSTBCA Selection Trials 2026**.
2. Click **Extensions → Apps Script**.
3. Delete any default code in `Code.gs` and paste the full script from [google-apps-script/Code.gs](google-apps-script/Code.gs).
   - You do **not** need to manually create the `Registrations` tab or header row—the script automatically creates, styles, and freezes the 15 columns on the first submission.
   - It uses `LockService` to prevent overlapping writes when multiple players submit at the same time.
4. Click **Save**, then click **Deploy → New deployment**:
   - **Select type:** Web app
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Click **Deploy**, authorize permissions if prompted, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
6. Create a `.env` file in the project root with:

```env
VITE_REGISTRATION_ENDPOINT=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

7. Restart the Vite dev server (or redeploy) and submit a test registration.

## Stored Columns (`Registrations` Tab)

`Reference ID | Submitted At (IST) | Full Name | Mobile Number | Date of Birth | Location | Trial Date | Selection Category | Playing Position | Email Address | Parent/Guardian Name | Parent/Guardian Phone | Guardian Consent | Privacy Consent | Source | Payment Status | UPI ID / Transaction Ref`

## Notes on CORS

`src/services/registrationService.ts` automatically sends `Content-Type: text/plain;charset=utf-8` with `redirect: 'follow'` whenever `VITE_REGISTRATION_ENDPOINT` points to `script.google.com`, avoiding browser CORS preflight blocks while Apps Script still parses the JSON payload cleanly via `JSON.parse(e.postData.contents)`.
