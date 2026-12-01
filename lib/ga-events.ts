type AnalyticsWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...args: unknown[]) => void;
};

const GTM_ONLY_FLAG = "__lapGtmOnly";

type DeliveryWindow = Window & { [GTM_ONLY_FLAG]?: boolean };

let gtmOnly = false;

export function setGaDelivery(nextGtmOnly: boolean) {
  gtmOnly = nextGtmOnly;
  if (typeof window !== "undefined") (window as DeliveryWindow)[GTM_ONLY_FLAG] = nextGtmOnly;
}

function analyticsIsGtmOnly() {
  if (typeof window !== "undefined") {
    const flag = (window as DeliveryWindow)[GTM_ONLY_FLAG];
    if (typeof flag === "boolean") return flag;
  }
  return gtmOnly;
}

// Direct GA4 defines window.gtag, and that call is enough for GA4. When the
// measurement ID is absent and only GTM is on the page, window.gtag stays
// undefined, so the same event is pushed for a GA4 tag inside GTM. Otherwise
// a missing gtag is a no-op.
export function trackGaEvent(event: string, params: Record<string, string>) {
  if (typeof window === "undefined") return;
  const analyticsWindow = window as AnalyticsWindow;
  if (typeof analyticsWindow.gtag === "function") {
    analyticsWindow.gtag("event", event, params);
    return;
  }
  if (!analyticsIsGtmOnly()) return;
  analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
  analyticsWindow.dataLayer.push({ event, ...params });
}
