import { describe, expect, it } from 'vitest';
import { categories, offer, orderTotal, verifiedSaving } from '@/lib/offer';
import { purchaseEvent, type ConfirmedPayment } from '@/lib/measurement';
describe('Christmas offer rules', () => {
  it('costs £9.99 in GBP', () => { expect(offer.pricePence).toBe(999); expect(offer.currency).toBe('GBP'); });
  it('costs £13.98 only with the optional £3.99 bump', () => { expect(orderTotal(false)).toBe(999); expect(offer.bump.pricePence).toBe(399); expect(orderTotal(true)).toBe(1398); });
  it('totals 145 activities and stories in the five supplied PDFs', () => { expect(offer.activityCount).toBe(145); expect(categories.reduce((sum,c) => sum+c.count,0)).toBe(145); });
  it('uses the verified five-book distribution', () => { expect(categories.map(c => c.count)).toEqual([35,25,25,25,35]); expect(categories).toHaveLength(5); });
  it('targets ages 4 to 10', () => { expect([offer.minAge, offer.maxAge]).toEqual([4,10]); });
  it('saves £20 against the confirmed £29.99 normal price', () => { expect(offer.referencePricePence).toBe(2999); expect(verifiedSaving()).toBe(2000); });
});
describe('Confirmed purchase contract', () => {
  const payment: ConfirmedPayment = { orderId: 'test-order-1', status: 'paid', amountPence: 1398, currency: 'GBP', confirmedAt: '2026-12-05T21:00:00Z' };
  it('does not create Purchase for pending or failed payments', () => { expect(purchaseEvent({...payment,status:'pending'},true,true)).toBeNull(); expect(purchaseEvent({...payment,status:'failed'},true,true)).toBeNull(); });
  it('uses the real amount and stable event ID for deduplication', () => { expect(purchaseEvent(payment,true,true)).toMatchObject({event_name:'Purchase', event_id:'purchase_test-order-1',custom_data:{value:13.98,currency:'GBP'}}); expect(purchaseEvent(payment,true,true)?.event_id).toBe(purchaseEvent(payment,true,true)?.event_id); });
  it('blocks events without consent or after withdrawal', () => { expect(purchaseEvent(payment,false,true)).toBeNull(); expect(purchaseEvent(payment,true,false)).toBeNull(); });
});
