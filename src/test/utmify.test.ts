import { describe, expect, it } from 'vitest';
import { canLoadUtmify, utmifyConfig } from '@/lib/utmify';

describe('UTMify safety hold', () => {
  it('configures the Pixel ID decoded from the supplied snippet', () => {
    expect(utmifyConfig.pixelId).toBe('6b14a0aa669387f91261ecb0');
    expect(utmifyConfig.scriptUrl).toBe('https://cdn.utmify.com.br/scripts/pixel/pixel.js');
  });
  it('blocks loading until automatic collection and withdrawal controls are verified', async () => {
    expect(utmifyConfig.enabled).toBe(false);
    expect(await canLoadUtmify()).toBe(false);
  });
});