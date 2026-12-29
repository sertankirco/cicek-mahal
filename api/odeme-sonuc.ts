import { REF_PATTERN } from './_tosla.js';

/** Tosla müşteriyi buraya döndürür. Sonuç burada kabul edilmez; site odeme-durum ile Tosla'ya sorar. */
export async function POST(request: Request): Promise<Response> {
  const form = await request.formData().catch(() => null);
  const ref = String(form?.get('OrderId') ?? form?.get('orderId') ?? '');
  return new Response(null, {
    status: 303,
    headers: { Location: REF_PATTERN.test(ref) ? `/?odeme=${ref}` : '/?odeme=donus' },
  });
}
