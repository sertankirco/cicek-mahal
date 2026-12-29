import { paymentStatus, REF_PATTERN, toslaConfig } from './_tosla.js';

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

/** Parametresiz: kartla ödeme açık mı? `?siparis=REF`: ödemenin sonucu. */
export async function GET(request: Request): Promise<Response> {
  const config = toslaConfig();
  const ref = new URL(request.url).searchParams.get('siparis');
  if (ref === null) return json({ acik: Boolean(config), test: config?.test ?? false });
  if (!config || !REF_PATTERN.test(ref)) return json({ durum: 'belirsiz' }, 400);
  try {
    return json({ durum: await paymentStatus(config, ref) });
  } catch (error) {
    console.error(error);
    return json({ durum: 'belirsiz' });
  }
}
