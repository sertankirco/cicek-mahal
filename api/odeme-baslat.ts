import { DELIVERY_DISTRICTS } from '../src/config/delivery.js';
import { PRODUCTS } from '../src/data/products.js';
import { newPaymentRef, startPayment, toslaConfig } from './_tosla.js';

declare const process: { env: Record<string, string | undefined> };

const fail = (status: number, message: string) => Response.json({ message }, { status });

/** Tutar tarayıcıdan alınmaz; sitenin kendi fiyat listesinden hesaplanır. */
function calculate(body: any): { total: number; summary: string } | null {
  if (!Array.isArray(body?.items) || body.items.length < 1 || body.items.length > 50) return null;
  let total = 0;
  const names: string[] = [];
  for (const item of body.items) {
    const product = PRODUCTS.find((p) => p.id === item?.productId);
    const variant = product?.variants.find((v) => v.code === item?.variantCode);
    if (!product || !variant || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 50) return null;
    total += variant.price * item.quantity;
    names.push(`${product.name} x${item.quantity}`);
  }
  if (body.deliveryMethod === 'courier') {
    const district = DELIVERY_DISTRICTS.find((d) => d.id === body.districtId);
    if (!district) return null;
    total += district.courierFee;
  } else if (body.deliveryMethod !== 'pickup') {
    return null;
  }
  return { total, summary: names.join(', ') };
}

export async function POST(request: Request): Promise<Response> {
  const config = toslaConfig();
  if (!config) return fail(503, 'Kartla ödeme şu an kapalı.');

  const body = await request.json().catch(() => null);
  const order = calculate(body);
  if (!order) return fail(400, 'Sepet bilgisi okunamadı. Sayfayı yenileyip tekrar deneyin.');
  if (order.total !== body.total) {
    return fail(409, 'Sepetinizdeki bir fiyat değişmiş. Ürünü sepetten çıkarıp yeniden ekleyin.');
  }

  const ref = newPaymentRef();
  const origin = process.env.SITE_URL || new URL(request.url).origin;
  // Müşteri ödeyip sayfayı kapatırsa ona ulaşılabilsin diye telefon da Tosla kaydına yazılır
  const phone = String(body.phone ?? '').replace(/[^\d+ ]/g, '').slice(0, 20);
  try {
    const url = await startPayment(config, {
      ref,
      amount: Math.round(order.total * 100),
      callbackUrl: `${origin}/api/odeme-sonuc`,
      description: `Tel ${phone} - ${order.summary}`,
    });
    return Response.json({ ref, url });
  } catch (error) {
    console.error(error);
    return fail(502, 'Ödeme sayfası açılamadı. Biraz sonra tekrar deneyin ya da Havale/EFT seçin.');
  }
}
