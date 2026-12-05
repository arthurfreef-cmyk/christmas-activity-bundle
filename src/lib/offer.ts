import mockup from '@/assets/christmas-mockup-145.webp.asset.json';
export const categories = [
  { name: 'Christmas Colouring & Drawing', count: 35, unit: 'colouring pages', icon: 'colouring', note: 'Full-page Christmas illustrations to colour and enjoy.' },
  { name: 'Christmas Mazes', count: 25, unit: 'mazes', icon: 'maze', note: 'Festive paths with easy, intermediate and challenging levels.' },
  { name: 'Word Searches & Word Games', count: 25, unit: 'word activities', icon: 'words', note: 'Word searches, scrambles, crosswords, codes and word games.' },
  { name: 'Christmas Maths', count: 25, unit: 'maths activities', icon: 'maths', note: 'Counting, sums, times tables, fractions and UK money challenges.' },
  { name: 'Magical Christmas Tales', count: 35, unit: 'stories', icon: 'stories', note: 'Cosy Christmas stories with a family question after each tale.' },
] as const;
export const offer = {
  name: 'Christmas Kids Activity Bundle',
  headline: '145 Christmas Activities & Stories',
  activityCount: categories.reduce((total, category) => total + category.count, 0),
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
export function formatPrice(pence: number) { return new Intl.NumberFormat('en-GB', { style: 'currency', currency: offer.currency }).format(pence / 100); }
export function orderTotal(includeBump: boolean) { return offer.pricePence + (includeBump ? offer.bump.pricePence : 0); }
export function verifiedSaving() { return offer.referencePriceVerified && offer.referencePricePence !== null && offer.referencePricePence > offer.pricePence ? offer.referencePricePence - offer.pricePence : null; }
