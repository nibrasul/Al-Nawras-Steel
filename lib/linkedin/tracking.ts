export type LinkedInConversionEvent =
  | 'quote_form_submit'
  | 'newsletter_signup'
  | 'gated_download'
  | 'contact_form_submit';

interface TrackLinkedInEventOptions {
  eventName: LinkedInConversionEvent;
  conversionId?: string;
  userEmail?: string;
  userPhone?: string;
  customData?: Record<string, any>;
}

export function trackLinkedInConversion({
  eventName,
  conversionId,
  userEmail,
  userPhone,
  customData,
}: TrackLinkedInEventOptions) {
  if (typeof window === 'undefined') return;

  // Generate unique event ID for deduplication between client tag and server CAPI
  const eventId = `li_evt_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

  // 1. Client-side Insight Tag dispatch
  try {
    if (window.lintrk && conversionId) {
      window.lintrk('track', { conversion_id: conversionId });
    }
  } catch (err) {
    console.warn('[LinkedIn Tracking] Client-side lintrk dispatch warning:', err);
  }

  // 2. Server-side Conversions API (CAPI) dispatch with eventId deduplication
  fetch('/api/linkedin/conversion', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      eventName,
      conversionId,
      eventId,
      userEmail,
      userPhone,
      customData,
      timestamp: new Date().toISOString(),
    }),
  }).catch((err) => {
    // Non-blocking background dispatch
    console.warn('[LinkedIn Tracking] Server CAPI fetch error:', err);
  });
}

declare global {
  interface Window {
    lintrk?: (action: string, data: { conversion_id: string }) => void;
  }
}
