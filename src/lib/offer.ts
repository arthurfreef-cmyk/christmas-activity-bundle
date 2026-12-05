import mockup from '@/assets/product-mockup.webp.asset.json';
export const offer = {
  name: 'Christmas Kids Activity Bundle',
  headline: '140 Christmas Activities',
  activityCount: 140,
  pricePence: 999,
  currency: 'GBP',
  minAge: 4,
  maxAge: 10,
  referencePricePence: 2999 as number | null,
  referencePriceVerified: true,
  mockupUrl: mockup.url as string | null,
  supportEmail: null as string | null,
  licence: null as string | null,
  refundPolicy: null as string | null,
  checkoutEnabled: false,
  bump: { name: 'Christmas Colouring Mega Pack', pricePence: 399, colouringPages: 50 },
} as const;
export const categories = [
  { name: 'Christmas Colouring Pages', icon: 'colouring', note: 'A little colour. A lot of Christmas magic.' },
  { name: 'Christmas Mazes', icon: 'maze', note: 'Find a festive path from start to finish.' },
  { name: 'Word Searches & Word Games', icon: 'words', note: 'Discover a world of Christmas words.' },
  { name: 'Christmas Maths', icon: 'maths', note: 'Make numbers part of the festive fun.' },
  { name: 'Spot the Difference & Hidden Objects', icon: 'search', note: 'Little puzzles for curious eyes.' },
  { name: 'Drawing & Creative Writing', icon: 'drawing', note: 'Let their Christmas imagination shine.' },
  { name: 'Christmas Crafts', icon: 'craft', note: 'A little making, a little Christmas magic.' },
  { name: 'Family Christmas Games', icon: 'games', note: 'Bring everyone together for festive play.' },
  { name: 'Christmas Scavenger Hunts', icon: 'hunt', note: 'Turn an ordinary day into an adventure.' },
] as const;
export function formatPrice(pence: number) { return new Intl.NumberFormat('en-GB', { style: 'currency', currency: offer.currency }).format(pence / 100); }
export function orderTotal(includeBump: boolean) { return offer.pricePence + (includeBump ? offer.bump.pricePence : 0); }
export function verifiedSaving() { return offer.referencePriceVerified && offer.referencePricePence !== null && offer.referencePricePence > offer.pricePence ? offer.referencePricePence - offer.pricePence : null; }
