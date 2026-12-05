// Browser PageView is enabled only through the advertising permission gate.
// Payment events and CAPI remain unwired until real payment confirmation exists.
export const measurementConfig = { pixelId: '1791706968561634', enabled: true, consentRoute: 'skip-consent-regions' } as const;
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
