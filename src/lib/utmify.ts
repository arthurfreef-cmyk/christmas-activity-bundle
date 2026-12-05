import { canTrack } from '@/lib/consent';

// Configuration only. The supplied SDK automatically collects form data,
// detects checkout clicks and can initialise/report Meta pixels independently.
// Do not enable until provider controls for collection, revocation and event
// deduplication are documented and verified with the existing Meta integration.
export const utmifyConfig = {
  pixelId: '6b14a0aa669387f91261ecb0',
  scriptUrl: 'https://cdn.utmify.com.br/scripts/pixel/pixel.js',
  enabled: false,
  blocker: 'unverified-collection-revocation-and-deduplication',
} as const;

export async function canLoadUtmify(): Promise<boolean> {
  if (!utmifyConfig.enabled) return false;
  return canTrack('advertising');
}