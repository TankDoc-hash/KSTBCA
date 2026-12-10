export type AnalyticsEventName =
  | 'cta_click'
  | 'category_quick_select'
  | 'division_apply_click'
  | 'registration_pay_now_open'
  | 'registration_submit_attempt'
  | 'registration_submit_success'
  | 'registration_submit_error'
  | 'faq_toggle';

export function trackEvent(
  eventName: AnalyticsEventName,
  properties?: Record<string, string | boolean | number>,
): void {
  if (typeof window === 'undefined') return;

  const w = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  };

  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event: eventName, ...properties });
  }

  if (typeof w.gtag === 'function') {
    w.gtag('event', eventName, properties ?? {});
  }
}
