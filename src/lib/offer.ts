import mockup from '@/assets/product-mockup.webp.asset.json';
export const offer = {
  name: 'Christmas Kids Activity Bundle',
  headline: '200 Christmas Activities',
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
  { name: 'Christmas Colouring Pages', count: 35, icon: 'colouring', note: 'A little colour. A lot of Christmas magic.' },
  { name: 'Christmas Mazes', count: 25, icon: 'maze', note: 'Find a festive path from start to finish.' },
  { name: 'Word Searches & Word Games', count: 25, icon: 'words', note: 'Discover a world of Christmas words.' },
  { name: 'Christmas Maths', count: 25, icon: 'maths', note: 'Make numbers part of the festive fun.' },
  { name: 'Spot the Difference & Hidden Objects', count: 20, icon: 'search', note: 'Little puzzles for curious eyes.' },
  { name: 'Drawing & Creative Writing', count: 20, icon: 'drawing', note: 'Let their Christmas imagination shine.' },
  { name: 'Christmas Crafts', count: 20, icon: 'craft', note: 'A little making, a little Christmas magic.' },
  { name: 'Family Christmas Games', count: 15, icon: 'games', note: 'Bring everyone together for festive play.' },
  { name: 'Christmas Scavenger Hunts', count: 15, icon: 'hunt', note: 'Turn an ordinary day into an adventure.' },
] as const;
export function formatPrice(pence: number) { return new Intl.NumberFormat('en-GB', { style: 'currency', currency: offer.currency }).format(pence / 100); }
export function orderTotal(includeBump: boolean) { return offer.pricePence + (includeBump ? offer.bump.pricePence : 0); }
export function verifiedSaving() { return offer.referencePriceVerified && offer.referencePricePence !== null && offer.referencePricePence > offer.pricePence ? offer.referencePricePence - offer.pricePence : null; }
