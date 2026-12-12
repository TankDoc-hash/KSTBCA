# Connecting KSTBCA Trial Registrations to Google Sheets

This landing page never fakes a successful registration. The confirmation screen (`REGISTRATION CONFIRMED!`) and Unique Registration ID are only displayed after Google Sheets returns `{ "ok": true, "referenceId": "..." }`.

## Quick Setup (2 Minutes)

1. Open your Google Sheet **KSTBCA Selection Trials 2026**.
2. Click **Extensions → Apps Script**.
3. Replace `Code.gs` with the full script from [google-apps-script/Code.gs](google-apps-script/Code.gs) and click **Save**.
4. Select **`setupSheet`** in the toolbar dropdown and click **Run** (authorize if prompted).
   - Safely creates/upgrades the 19-column **`Registrations`** master tab without touching existing rows.
   - Automatically creates the **`Influencer_Codes`** mapping tab pre-filled with all **10 generic codes (`KST101` – `KST110`)**, live `Total Leads` counters, and ready-to-share referral links.
5. Open the **`Influencer_Codes`** tab in Google Sheets and type each influencer's real name in Column B next to their assigned code (e.g., `KST101` → `Rahul Sharma`).
6. Click **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy** (or **New deployment → Web app → Execute as: Me → Who has access: Anyone** for a brand-new sheet).
7. Copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`) into `.env` (not needed if updating an existing deployment):

```env
VITE_REGISTRATION_ENDPOINT=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

## 10 Pre-Saved Influencer Coupon Codes (Strict Separation)

`KST101`, `KST102`, `KST103`, `KST104`, `KST105`, `KST106`, `KST107`, `KST108`, `KST109`, `KST110`

- **Direct leads (no coupon):** Saved **only** in **`Registrations`** (`Influencer Name = Direct`).
- **Coupon leads (`KST101`–`KST110`):** Saved **only** in their own dedicated tab (`KST101`, `KST102`, ..., `KST110`) — **never mixed** into `Registrations` or with each other.
- **Assigning influencer names:** Type an influencer's name in Column B of **`Influencer_Codes`** next to their code; their tab automatically renames to **`<Influencer Name> - KST101`** and Column C tracks live **`Total Leads`** from that tab.
- **Dedicated columns:** `Coupon Code` (Col 18) and `Influencer Name` (Col 19) are stored in their own columns, not mixed into `Source`.

## Stored Columns (19 Columns)

`Reference ID | Submitted At (IST) | Full Name | Mobile Number | Date of Birth | Location | Trial Date | Selection Category | Playing Position | Email Address | Parent/Guardian Name | Parent/Guardian Phone | Guardian Consent | Privacy Consent | Source | Payment Status | UPI ID / Transaction Ref | Coupon Code | Influencer Name`
