export type AnalyticsEventName =
  | 'cta_click'
  | 'whatsapp_click'
  | 'phone_click'
  | 'directions_click'
  | 'timetable_opened'
  | 'timetable_reserve_click'
  | 'class_book_click'
  | 'quiz_completed'
  | 'quiz_unlock_click'
  | 'breathing_started'
  | 'breathing_completed'
  | 'booking_modal_opened'
  | 'booking_submitted'
  | 'plan_cycle_changed'
  | 'reviews_external_click';

interface WindowWithAnalytics extends Window {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: Array<Record<string, unknown>>;
  plausible?: (eventName: string, options?: { props?: Record<string, unknown> }) => void;
}

/**
 * Plug-and-play analytics helper.
 * Automatically forwards to GA4 (gtag), GTM (dataLayer), or Plausible when installed,
 * and silently dispatches a CustomEvent on window for custom listeners.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  payload: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === 'undefined') return;

  const cleanPayload: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(payload)) {
    if (value !== undefined) {
      cleanPayload[key] = value;
    }
  }

  const win = window as WindowWithAnalytics;

  try {
    if (typeof win.gtag === 'function') {
      win.gtag('event', eventName, cleanPayload);
    }
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push({ event: eventName, ...cleanPayload });
    }
    if (typeof win.plausible === 'function') {
      win.plausible(eventName, { props: cleanPayload });
    }
    window.dispatchEvent(
      new CustomEvent('sweatandshine:analytics', {
        detail: { event: eventName, payload: cleanPayload, timestamp: Date.now() },
      })
    );
  } catch {
    // Analytics must never interrupt user actions
  }
}
