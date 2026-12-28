// Analytics payloads deliberately contain only allowlisted event names and public paths.
export type CustomerAnalyticsEvent = 'click_to_call' | 'click_to_text' | 'click_to_email' | 'roadside_request' | 'fleet_inquiry' | 'contact_inquiry' | 'request_change' | 'site_page_view';
const PUBLIC_PATHS = new Set(['/', '/services', '/roadside-assistance', '/service-areas', '/fleet-services', '/about', '/gallery', '/faqs', '/contact', '/privacy-policy', '/terms-and-conditions', '/service-disclaimer']);
export function trackAnalyticsEvent(event: CustomerAnalyticsEvent) {
  if (typeof window === 'undefined') return;
  if (!['www.singhtruckrepairs.com', 'singhtruckrepairs.com'].includes(window.location.hostname)) return;
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  if (!PUBLIC_PATHS.has(path)) return;
  try {
    const target = window as Window & { dataLayer?: Array<Record<string, unknown>> };
    target.dataLayer = target.dataLayer || [];
    target.dataLayer.push({ event, page_path: path, page_location: window.location.origin + path });
  } catch {
    // Analytics must never interrupt a call, text or request submission.
  }
}
