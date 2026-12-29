/**
 * Tosla İşim Sanal POS bağlantısı (yalnız sunucuda çalışır).
 * Belge: https://tosla.com/isim-icin/gelistirici-merkezi
 * Anahtarlar koda yazılmaz; TOSLA_* ortam değişkenlerinden okunur.
 */
declare const process: { env: Record<string, string | undefined> };

const BASE = {
  test: 'https://prepentegrasyon.tosla.com/api/Payment/',
  canli: 'https://entegrasyon.tosla.com/api/Payment/',
};

export type PaymentStatus = 'odendi' | 'basarisiz' | 'belirsiz';

export const REF_PATTERN = /^CM[A-Z0-9]{18}$/;

export function toslaConfig() {
  const { TOSLA_CLIENT_ID, TOSLA_API_USER, TOSLA_API_PASS, TOSLA_ORTAM } = process.env;
  if (!TOSLA_CLIENT_ID || !TOSLA_API_USER || !TOSLA_API_PASS) return null;
  // Canlı ortam yalnız açıkça istenirse kullanılır
  const live = TOSLA_ORTAM === 'canli';
  return {
    clientId: TOSLA_CLIENT_ID.trim(),
    apiUser: TOSLA_API_USER.trim(),
    apiPass: TOSLA_API_PASS.trim(),
    test: !live,
    base: live ? BASE.canli : BASE.test,
  };
}

type Config = NonNullable<ReturnType<typeof toslaConfig>>;

/** Tahmin edilemeyen, 20 karakterlik ödeme numarası (Tosla OrderId sınırı). */
export function newPaymentRef(): string {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return `CM${[...crypto.getRandomValues(new Uint8Array(18))].map((n) => letters[n % 32]).join('')}`;
}

async function sign(config: Config) {
  const rnd = [...crypto.getRandomValues(new Uint8Array(10))].map((n) => n.toString(16).padStart(2, '0')).join('');
  // yyyyMMddHHmmss, Türkiye saati (GMT+3)
  const timeSpan = new Date(Date.now() + 3 * 3600_000).toISOString().replace(/\D/g, '').slice(0, 14);
  const bytes = new TextEncoder().encode(config.apiPass + config.clientId + config.apiUser + rnd + timeSpan);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-512', bytes));
  return {
    clientId: Number(config.clientId),
    apiUser: config.apiUser,
    rnd,
    timeSpan,
    hash: btoa(String.fromCharCode(...digest)),
  };
}

async function call(config: Config, method: string, body: Record<string, unknown>) {
  const response = await fetch(config.base + method, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...(await sign(config)), ...body }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Tosla ${method}: HTTP ${response.status}`);
  return (await response.json()) as Record<string, unknown>;
}

/** Ödeme oturumu açar; müşterinin gideceği Tosla sayfasının adresini döner. Tutar kuruş cinsindendir. */
export async function startPayment(
  config: Config,
  input: { ref: string; amount: number; callbackUrl: string; description: string },
): Promise<string> {
  const result = await call(config, 'threeDPayment', {
    orderId: input.ref,
    callbackUrl: input.callbackUrl,
    description: input.description.slice(0, 256),
    amount: input.amount,
    currency: 949,
    installmentCount: 1,
  });
  if (result.Code !== 0 || typeof result.ThreeDSessionId !== 'string') {
    throw new Error(`Tosla threeDPayment: ${result.Code} ${result.Message}`);
  }
  return `${config.base}threeDSecure/${encodeURIComponent(result.ThreeDSessionId)}`;
}

/**
 * Sonucu doğrudan Tosla'ya sorar. Tarayıcıdan gelen dönüş bilgisine güvenilmediği için
 * "ödendi" kararı yalnız buradan çıkar.
 */
export async function paymentStatus(config: Config, ref: string): Promise<PaymentStatus> {
  const result = await call(config, 'inquiry', { orderId: ref });
  if (result.Code !== 0) return 'belirsiz';
  if (result.RequestStatus === 1 && result.BankResponseCode === '00') return 'odendi';
  // 10, 11, 12: 3D adımı sürüyor
  return [10, 11, 12].includes(Number(result.RequestStatus)) ? 'belirsiz' : 'basarisiz';
}
