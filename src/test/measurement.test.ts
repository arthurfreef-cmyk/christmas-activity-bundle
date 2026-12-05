import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { measurementConfig } from '@/lib/measurement';

describe('Meta advertising permission', () => {
  beforeEach(() => { vi.resetModules(); localStorage.clear(); });
  afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });
  function region(country: string, host = location.hostname) {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, text: async () => `h=${host}\nloc=${country}\n` }));
  }
  it('uses the supplied Meta Pixel ID', () => { expect(measurementConfig.pixelId).toBe('1791706968561634'); });
  it.each(['GB', 'FR', 'CH', 'CA', 'XX', 'T1'])('blocks %s without advertising permission', async (country) => {
    region(country);
    const { canTrack } = await import('@/lib/consent');
    expect(await canTrack('advertising')).toBe(false);
  });
  it('blocks an unresolved location', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const { canTrack } = await import('@/lib/consent');
    expect(await canTrack('advertising')).toBe(false);
  });
  it('blocks a trace from a different host', async () => {
    region('US', 'proxy.example');
    const { canTrack } = await import('@/lib/consent');
    expect(await canTrack('advertising')).toBe(false);
  });
  it('permits ordinary PageView outside consent regions', async () => {
    region('US');
    const { canTrack } = await import('@/lib/consent');
    expect(await canTrack('advertising')).toBe(true);
  });
  it('does not treat analytics permission as advertising permission', async () => {
    region('GB');
    const { canTrack, saveChoices } = await import('@/lib/consent');
    saveChoices({ analytics: 'granted' });
    expect(await canTrack('advertising')).toBe(false);
  });
  it('blocks Global Privacy Control even over acceptance', async () => {
    region('US');
    vi.stubGlobal('navigator', { globalPrivacyControl: true });
    const { canTrack, saveChoices } = await import('@/lib/consent');
    saveChoices({ advertising: 'granted' });
    expect(await canTrack('advertising')).toBe(false);
  });
  it('honours a refusal made while region lookup is pending', async () => {
    let finish: ((response: unknown) => void) | undefined;
    vi.stubGlobal('fetch', vi.fn(() => new Promise((resolve) => { finish = resolve; })));
    const { canTrack, saveChoices } = await import('@/lib/consent');
    const permission = canTrack('advertising');
    saveChoices({ advertising: 'denied' });
    finish?.({ ok: true, text: async () => `h=${location.hostname}\nloc=US\n` });
    expect(await permission).toBe(false);
  });
});

describe('Meta Pixel browser lifecycle', () => {
  beforeEach(() => { vi.resetModules(); localStorage.clear(); delete window.fbq; delete window._fbq; });
  afterEach(() => {
    document.querySelectorAll('script[src*="fbevents.js"]').forEach((script) => script.remove());
    delete window.fbq; delete window._fbq;
    vi.unstubAllGlobals(); vi.restoreAllMocks();
  });
  it('initialises once, sends one PageView and revokes on refusal', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, text: async () => `h=${location.hostname}\nloc=US\n` }));
    const { subscribeMetaPixel } = await import('@/lib/meta-pixel');
    const stop = subscribeMetaPixel();
    await vi.waitFor(() => expect(window.fbq?.queue).toContainEqual(['track', 'PageView']));
    expect(window.fbq?.queue).toContainEqual(['init', '1791706968561634', {}, { agent: 'lovable' }]);
    stop();
    const stopAgain = subscribeMetaPixel();
    const { saveChoices } = await import('@/lib/consent');
    saveChoices({ advertising: 'denied' });
    await vi.waitFor(() => expect(window.fbq?.queue).toContainEqual(['consent', 'revoke']));
    expect(window.fbq?.queue.filter((args) => args[0] === 'track')).toEqual([['track', 'PageView']]);
    expect(document.querySelectorAll('script[src*="fbevents.js"]')).toHaveLength(1);
    stopAgain();
  });
  it('does not load the SDK for UK visitors', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, text: async () => `h=${location.hostname}\nloc=GB\n` }));
    const { subscribeMetaPixel } = await import('@/lib/meta-pixel');
    const stop = subscribeMetaPixel();
    const { canTrack } = await import('@/lib/consent');
    expect(await canTrack('advertising')).toBe(false);
    expect(window.fbq).toBeUndefined();
    expect(document.querySelectorAll('script[src*="fbevents.js"]')).toHaveLength(0);
    stop();
  });
});