// Preparation only: no SDK is loaded and no visitor data is transmitted.
// Configure consent and provider integration before enabling any transport.
export const measurementConfig = { pixelId: '', enabled: false, consentRoute: 'skip-consent-regions' } as const;
export type MeasurementEventName = 'PageView' | 'ViewContent' | 'InitiateCheckout' | 'AddPaymentInfo' | 'Purchase';
export interface ConfirmedPayment {
  orderId: string;
  status: 'paid' | 'pending' | 'failed';
  amountPence: number;
  currency: 'GBP';
  confirmedAt: string;
}
export function purchaseEvent(payment: ConfirmedPayment, permissionAtPayment: boolean, permissionNow: boolean) {
  if (payment.status !== 'paid' || !permissionAtPayment || !permissionNow) return null;
  return { event_name: 'Purchase' as const, event_id: `purchase_${payment.orderId}`, event_time: Math.floor(Date.parse(payment.confirmedAt) / 1000), custom_data: { value: payment.amountPence / 100, currency: payment.currency } };
}
