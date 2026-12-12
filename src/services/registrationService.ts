import type { PlayingPosition, SelectionCategory } from '../data/kstbcaData';

export interface PlayerRegistrationPayload {
  submittedAt: string;
  fullName: string;
  mobileNumber: string;
  currentLocation: string;
  otherLocation: string;
  trialDate: string;
  selectionCategory: SelectionCategory;
  dateOfBirth: string;
  playingPosition: PlayingPosition;
  emailAddress: string;
  parentGuardianName: string;
  parentGuardianPhone: string;
  parentGuardianConsent: boolean;
  privacyConsent: boolean;
  paymentStatus: string;
  upiReference: string;
  couponCode: string;
  source: string;
}

export interface RegistrationResponse {
  ok: boolean;
  referenceId?: string;
  message?: string;
  endpointMissing?: boolean;
}

function isGoogleAppsScriptEndpoint(url: string): boolean {
  return (
    url.includes('script.google.com') ||
    url.includes('script.googleusercontent.com')
  );
}

export async function submitPlayerRegistration(
  payload: PlayerRegistrationPayload,
): Promise<RegistrationResponse> {
  const endpoint = import.meta.env.VITE_REGISTRATION_ENDPOINT?.trim();

  if (!endpoint) {
    return {
      ok: false,
      endpointMissing: true,
      message:
        'Google Sheets endpoint is not connected yet. Set VITE_REGISTRATION_ENDPOINT in .env (see GOOGLE_SHEETS_SETUP.md) or contact KSTBCA directly at +91 98440 41484.',
    };
  }

  // Google Apps Script Web Apps do not answer CORS preflight (OPTIONS) requests.
  // Sending text/plain;charset=utf-8 keeps it a CORS-simple POST while Apps Script
  // still parses JSON cleanly via JSON.parse(e.postData.contents).
  const isAppsScript = isGoogleAppsScriptEndpoint(endpoint);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': isAppsScript
          ? 'text/plain;charset=utf-8'
          : 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        ok: false,
        message: `Server returned status ${response.status}. Please try again or contact KSTBCA directly.`,
      };
    }

    const rawText = await response.text();
    let data: { ok?: boolean; referenceId?: string; message?: string } = {};

    if (rawText) {
      try {
        data = JSON.parse(rawText) as typeof data;
      } catch {
        return {
          ok: false,
          message:
            'Unexpected response from the registration endpoint. Verify the Google Apps Script Web App is deployed with access set to "Anyone".',
        };
      }
    }

    if (data.ok === false) {
      return {
        ok: false,
        message:
          data.message || 'Registration could not be recorded. Please try again.',
      };
    }

    return {
      ok: true,
      referenceId:
        data.referenceId || `KSTBCA-${Date.now().toString().slice(-6)}`,
    };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : 'Unable to reach the registration server. Please check your connection and retry.';
    return {
      ok: false,
      message,
    };
  }
}
