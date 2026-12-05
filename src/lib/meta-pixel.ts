import { canTrack, onConsentChange, readChoice } from '@/lib/consent';
import { measurementConfig } from '@/lib/measurement';

type PixelFunction = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: PixelFunction;
  loaded: boolean;
  version: string;
};
declare global {
  interface Window { fbq?: PixelFunction; _fbq?: PixelFunction }
}
let initialized = false;
let pageViewSent = false;

function initializePixel() {
  if (initialized) return;
  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
      else fbq.queue.push(args);
    } as PixelFunction;
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    window.fbq = fbq;
    window._fbq = fbq;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }
  window.fbq('init', measurementConfig.pixelId, {}, { agent: 'lovable' });
  initialized = true;
}

// Called only after mount. No noscript image: it would bypass the permission gate.
export function subscribeMetaPixel() {
  let active = true;
  let revision = 0;
  const update = async () => {
    const current = ++revision;
    if (readChoice('advertising') === 'denied') window.fbq?.('consent', 'revoke');
    const allowed = await canTrack('advertising');
    if (!active || current !== revision) return;
    if (!allowed || !measurementConfig.enabled) {
      window.fbq?.('consent', 'revoke');
      return;
    }
    initializePixel();
    window.fbq?.('consent', 'grant');
    if (!pageViewSent) {
      window.fbq?.('track', 'PageView');
      pageViewSent = true;
    }
  };
  const unsubscribe = onConsentChange(() => { void update(); });
  void update();
  return () => { active = false; unsubscribe(); };
}