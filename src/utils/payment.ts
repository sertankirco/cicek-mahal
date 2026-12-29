import type { CartItem, ConfirmedOrder, OrderFormState } from '../types/store';

const PENDING_KEY = 'cicek-mahal-bekleyen-odeme';

export interface PendingPayment {
  ref: string;
  form: OrderFormState;
  order: ConfirmedOrder;
}

export type PaymentResult = 'odendi' | 'basarisiz' | 'belirsiz';

/** Tosla'ya gidip dönerken sayfa yenilendiği için sipariş bu sekmede saklanır. */
export function savePending(pending: PendingPayment): void {
  sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));
}

export function loadPending(): PendingPayment | null {
  try {
    return JSON.parse(sessionStorage.getItem(PENDING_KEY) ?? 'null');
  } catch {
    return null;
  }
}

export function clearPending(): void {
  sessionStorage.removeItem(PENDING_KEY);
}

export async function fetchCardAvailability(): Promise<{ open: boolean; test: boolean }> {
  try {
    const data = await (await fetch('/api/odeme-durum')).json();
    return { open: data.acik === true, test: data.test === true };
  } catch {
    return { open: false, test: false };
  }
}

export async function fetchPaymentResult(ref: string): Promise<PaymentResult> {
  try {
    const data = await (await fetch(`/api/odeme-durum?siparis=${encodeURIComponent(ref)}`)).json();
    return data.durum === 'odendi' || data.durum === 'basarisiz' ? data.durum : 'belirsiz';
  } catch {
    return 'belirsiz';
  }
}

export async function startCardPayment(
  items: CartItem[],
  form: OrderFormState,
  total: number,
): Promise<{ ref: string; url: string }> {
  const response = await fetch('/api/odeme-baslat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      items: items.map(({ productId, variantCode, quantity }) => ({ productId, variantCode, quantity })),
      deliveryMethod: form.deliveryMethod,
      districtId: form.districtId,
      phone: form.invoicePhone,
      total,
    }),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.url) {
    throw new Error(data?.message ?? 'Ödeme sayfası açılamadı. Biraz sonra tekrar deneyin.');
  }
  return data;
}
