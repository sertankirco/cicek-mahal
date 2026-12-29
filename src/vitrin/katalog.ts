import type { Product, ProductCategoryId } from '../types/store';

/**
 * Vitrin görünümünün ürünlere eklediği bilgiler.
 * Ad, fiyat, açıklama, ölçü ve fotoğraflar buradan DEĞİL, mağaza verisinden (StoreDataContext) gelir.
 * Burada yalnızca raftaki arka plansız görsel ve sahneleme ayarları tutulur.
 */
export interface RafGorseli {
  /** public/vitrin/u içindeki arka plansız görselin adı */
  g: string;
  /** akşam görünümündeki görsel */
  lit?: string;
  /** akşam görselinde ışık yok, yalnızca ortam karanlık */
  karanlik?: boolean;
  /** içinde ayrı sallanan yosun topu var */
  asili?: boolean;
  /** akşam çevresine yayılan ışığın rengi (r,g,b) */
  hale?: string;
  /** cam yüzey: su püskürtünce buğulanır */
  cam?: boolean;
  /** şelaleli: video sekmesi su sesi verir */
  selale?: boolean;
  /** ölçü metni yoksa raftaki boy (cm) */
  cm: number;
  /** ürün penceresinin zemin rengi */
  zemin: string;
  /** hatırlatma aralığı: [yaz, kış] gün */
  gun?: [number, number];
  /** özel ürün: raftaki fiyat kartı altın renkli ve "VIP" yazılı olur */
  vip?: boolean;
  /** su püskürtünce çıkan kısa bilgi */
  sis?: string;
}

const YAPRAK = 'Yaprakları ferahladı. Pompanın suyuna 2–3 günde bir bak.';
const GUL = 'Bitki su ister, gül istemez.';

export const RAF: Record<string, RafGorseli> = {
  'bonsai-buda-selale': { g: '01', cm: 28, zemin: '#d9d3c4', selale: true, gun: [4, 8], sis: YAPRAK },
  'bonsai-tas-selale': { g: '02', cm: 28, zemin: '#cfd6d8', selale: true, gun: [4, 8], sis: YAPRAK },
  'cicek-mahal-teraryum-lamba': { g: '03', lit: '03a', vip: true, cam: true, cm: 51, zemin: '#e6d3b0', sis: 'Bu orman kapalı, çok seyrek su ister.' },
  'cosmo-mahal-jade': { g: '04_yesil', lit: '04_yesila', cam: true, cm: 29, zemin: '#c3d0c2', sis: 'Bu bahçe kendi suyunu döndürür.' },
  'cosmo-mahal-aura': { g: '04', lit: '04a', cam: true, cm: 29, zemin: '#e3cfa6', sis: 'Bu bahçe kendi suyunu döndürür.' },
  'avatar-terrarium': { g: '05', lit: '05a', karanlik: true, asili: true, cam: true, cm: 35, zemin: '#c9d2b4', sis: 'Tam da böyle: yosun topu kuruyunca su püskürt.' },
  'cam-orman-1-two-case': { g: '06', lit: '06a', karanlik: true, cam: true, cm: 24.5, zemin: '#d6d3bd', gun: [14, 21], sis: 'Hafif buğu iyi işarettir. 2–3 haftada bir az su yeter.' },
  'cam-orman-2-case-one': { g: '07', lit: '07a', karanlik: true, cam: true, cm: 32, zemin: '#c8d3cd', gun: [14, 28], sis: 'Hafif buğu iyi işarettir. 2–4 haftada bir az su yeter.' },
  'los-mahal-masa-lambasi': { g: '08', lit: '08a', cm: 26.5, zemin: '#ecc9bd', gun: [3, 5], sis: 'Pilea bunu sever. Toprağı da hep hafif nemli kalsın.' },
  'mor-vanda-orkide': { g: '09', lit: '09a', karanlik: true, cam: true, cm: 60, zemin: '#d3d3e0', gun: [4, 7], sis: 'Köklerini 20–30 dakika suda beklet, sonra vazoyu boşalt.' },
  'kirmizi-mini-antoryum': { g: '10', lit: '10a', karanlik: true, cam: true, cm: 27.5, zemin: '#ead0c2', gun: [14, 21], sis: 'Kubbe nemi tutar. 2–3 haftada bir az su yeter.' },
  'pembe-mini-antoryum': { g: '11', lit: '11a', karanlik: true, cam: true, cm: 27.5, zemin: '#ebcfc6', gun: [14, 21], sis: 'Kubbe nemi tutar. 2–3 haftada bir az su yeter.' },
  'peri-mahal-1': { g: '12', hale: '255,196,110', cam: true, cm: 21.5, zemin: '#ecdcc0', gun: [7, 12], sis: GUL },
  'peri-mahal-2': { g: '13', hale: '255,206,130', cam: true, cm: 21.5, zemin: '#d5dbc4', gun: [5, 12], sis: GUL },
  'peri-mahal-3': { g: '14', hale: '255,120,150', cam: true, cm: 21, zemin: '#e9c8c4', gun: [7, 12], sis: GUL },
  'peri-mahal-4': { g: '15', hale: '255,150,130', cam: true, cm: 21, zemin: '#e4d0bb', gun: [5, 12], sis: GUL },
  'ginseng-bonsai-yesil': { g: '16', cm: 27.5, zemin: '#c7d1b8', gun: [5, 8], sis: 'Kuru havada haftada 1–2 kez böyle püskürt.' },
  'ginseng-bonsai-antrasit': { g: '17', cm: 24, zemin: '#d8d2c8', gun: [5, 8], sis: 'Kuru havada haftada 1–2 kez böyle püskürt.' },
  'minyatur-zeytin-agaci': { g: '18', cm: 38.5, zemin: '#cfd5c0', gun: [5, 12], sis: 'Zeytin güneşi sudan çok sever.' },
  'bodur-limon-agaci': { g: '19', cm: 50, zemin: '#eadba6', gun: [4, 7], sis: 'Kuru evde haftada 1–2 kez böyle püskürt.' },
  'ates-kirazi-mercan-meyvesi': { g: '20', cm: 40, zemin: '#e6c9bf', gun: [4, 6], sis: 'Toprağı tamamen kurumasın.' },
  'cam-vazoda-kirmizi-antoryum': { g: '21', lit: '21a', karanlik: true, cam: true, cm: 50, zemin: '#e8cfc6', gun: [10, 14], sis: 'Vazoda 2–3 cm su yeter, 10–14 günde bir değiştir.' },
  'cam-vazoda-pembe-antoryum': { g: '22', lit: '22a', karanlik: true, cam: true, cm: 50, zemin: '#eed3cf', gun: [10, 14], sis: 'Vazoda 2–3 cm su yeter, 10–14 günde bir değiştir.' },
};

/** Bölümün duvardaki kısa adı ve renkleri: gündüz duvar, gündüz yazı, akşam duvar, akşam yazı */
export const ODALAR: Record<ProductCategoryId, [string, string, string, string, string]> = {
  teraryumlar: ['Teraryum', '#c5cdb2', '#aab592', '#1f2a22', '#33432f'],
  'bonsai-agaclar': ['Bonsai', '#dedfc9', '#c3c7a7', '#24291c', '#3b4330'],
  'isikli-peri-mahal': ['Peri Mahal', '#ebcfc6', '#d8b1a6', '#4a2030', '#663144'],
  'cam-vazo-ozel-bitkiler': ['Cam Vazo', '#d5dae2', '#b9c2cf', '#262638', '#3b3b54'],
};

/** Açılış duvarında asılı ürünler */
export const ACILIS = ['ginseng-bonsai-yesil', 'kirmizi-mini-antoryum', 'cicek-mahal-teraryum-lamba', 'avatar-terrarium', 'bodur-limon-agaci', 'cam-vazoda-pembe-antoryum'];

/** Hediye sayfaları: adres → [başlık, renklerini aldığı bölüm, ürünler] */
export const HEDIYELER: Record<string, [string, ProductCategoryId, string[]]> = {
  'yeni-ev': ['Yeni ev', 'teraryumlar', ['minyatur-zeytin-agaci', 'bodur-limon-agaci', 'ginseng-bonsai-yesil', 'ates-kirazi-mercan-meyvesi', 'cicek-mahal-teraryum-lamba']],
  'yeni-is': ['Yeni iş', 'bonsai-agaclar', ['ginseng-bonsai-antrasit', 'minyatur-zeytin-agaci', 'ates-kirazi-mercan-meyvesi', 'cam-vazoda-kirmizi-antoryum', 'bodur-limon-agaci']],
  'sevgililer-gunu': ['Sevgiliye', 'isikli-peri-mahal', ['peri-mahal-1', 'peri-mahal-3', 'cam-vazoda-kirmizi-antoryum', 'peri-mahal-4', 'peri-mahal-2']],
  'dogum-gunu': ['Doğum günü', 'cam-vazo-ozel-bitkiler', ['cam-vazoda-pembe-antoryum', 'los-mahal-masa-lambasi', 'pembe-mini-antoryum', 'mor-vanda-orkide', 'cosmo-mahal-aura']],
  kendime: ['Kendime', 'teraryumlar', ['avatar-terrarium', 'bonsai-buda-selale', 'cam-orman-2-case-one', 'cicek-mahal-teraryum-lamba', 'cam-orman-1-two-case']],
};

/** "Toplam Yükseklik: 25 – 30 cm" → { cm: 27.5, yazi: '25–30 cm' } */
export function boyOku(product: Product): { cm: number; yazi: string } | null {
  for (const satir of product.dimensions ?? []) {
    const m = satir.match(/Yükseklik[^:]*:\s*(\d+(?:,\d+)?)(?:\s*[–-]\s*(\d+(?:,\d+)?))?\s*cm/);
    if (!m) continue;
    const a = Number(m[1].replace(',', '.'));
    const b = m[2] ? Number(m[2].replace(',', '.')) : a;
    if (a > 0) return { cm: (a + b) / 2, yazi: m[2] ? `${m[1]}–${m[2]} cm` : `${m[1]} cm` };
  }
  return null;
}
