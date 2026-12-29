import { useMemo, useState } from 'react';
import {
  Check,
  ImagePlus,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useStoreData } from '../../context/StoreDataContext';
import { PRODUCT_CATEGORIES } from '../../data/products';
import type {
  Product,
  ProductCareTip,
  ProductCategoryId,
  ProductVariant,
} from '../../types/store';
import { formatCurrency } from '../../utils/format';
import { compressImageFileToDataUrl } from '../../utils/imageUpload';

function createEmptyProduct(): Product {
  const id = `urun-${Date.now()}`;
  return {
    id,
    slug: id,
    name: '',
    subtitle: '',
    category: 'teraryumlar',
    shortDescription: '',
    features: [],
    dimensions: [],
    story: '',
    careTips: [],
    badge: '',
    image: '',
    images: [],
    video: '',
    imageAlt: '',
    sameDayAvailable: true,
    variants: [
      { code: 'standart', label: 'Standart', detail: 'Standart sunum', price: 1500 },
    ],
  };
}

function careTipsToText(tips?: ProductCareTip[]): string {
  if (!tips || tips.length === 0) return '';
  return tips.map((t) => `${t.label}: ${t.text}`).join('\n');
}

function textToCareTips(text: string): ProductCareTip[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const sep = line.indexOf(':');
      if (sep > 0) {
        return {
          label: line.slice(0, sep).trim(),
          text: line.slice(sep + 1).trim(),
        };
      }
      return { label: 'Bakım', text: line };
    });
}

export function AdminProductsTab() {
  const { products, upsertProduct, deleteProduct } = useStoreData();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'tumu' | ProductCategoryId>('tumu');
  const [editing, setEditing] = useState<Product | null>(null);
  const [featuresText, setFeaturesText] = useState('');
  const [dimensionsText, setDimensionsText] = useState('');
  const [careTipsText, setCareTipsText] = useState('');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr-TR');
    return products.filter((p) => {
      if (categoryFilter !== 'tumu' && p.category !== categoryFilter) return false;
      if (!q) return true;
      return `${p.name} ${p.subtitle ?? ''} ${p.shortDescription}`
        .toLocaleLowerCase('tr-TR')
        .includes(q);
    });
  }, [products, search, categoryFilter]);

  const openEditor = (product: Product) => {
    setEditing({
      ...product,
      images: product.images.length > 0 ? [...product.images] : product.image ? [product.image] : [],
      variants: product.variants.map((v) => ({ ...v })),
    });
    setFeaturesText((product.features ?? []).join('\n'));
    setDimensionsText((product.dimensions ?? []).join('\n'));
    setCareTipsText(careTipsToText(product.careTips));
    setNewPhotoUrl('');
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || !editing) return;
    setUploading(true);
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const dataUrl = await compressImageFileToDataUrl(file);
        uploaded.push(dataUrl);
      }
      setEditing((prev) => {
        if (!prev) return prev;
        const nextImages = [...prev.images, ...uploaded];
        return {
          ...prev,
          images: nextImages,
          image: prev.image || nextImages[0] || '',
        };
      });
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  const handleAddPhotoUrl = () => {
    const trimmed = newPhotoUrl.trim();
    if (!trimmed || !editing) return;
    setEditing((prev) => {
      if (!prev) return prev;
      const nextImages = [...prev.images, trimmed];
      return {
        ...prev,
        images: nextImages,
        image: prev.image || trimmed,
      };
    });
    setNewPhotoUrl('');
  };

  const handleRemovePhoto = (index: number) => {
    setEditing((prev) => {
      if (!prev) return prev;
      const nextImages = prev.images.filter((_, i) => i !== index);
      const nextCover = nextImages.includes(prev.image)
        ? prev.image
        : (nextImages[0] ?? '');
      return { ...prev, images: nextImages, image: nextCover };
    });
  };

  const handleSetCover = (url: string) => {
    setEditing((prev) => (prev ? { ...prev, image: url } : prev));
  };

  const handleVariantChange = (
    idx: number,
    field: keyof ProductVariant,
    value: string | number,
  ) => {
    setEditing((prev) => {
      if (!prev) return prev;
      const nextVariants = prev.variants.map((v, i) =>
        i === idx ? { ...v, [field]: value } : v,
      );
      return { ...prev, variants: nextVariants };
    });
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing) return;
    const cleanName = editing.name.trim();
    if (!cleanName) return;

    const coverImage =
      editing.image ||
      editing.images[0] ||
      '/products/cicek-mahal-teraryum-lamba/photo-1.jpg';
    const finalImages = editing.images.length > 0 ? editing.images : [coverImage];

    const finalProduct: Product = {
      ...editing,
      name: cleanName,
      subtitle: editing.subtitle?.trim() || undefined,
      badge: editing.badge?.trim() || undefined,
      shortDescription: editing.shortDescription.trim(),
      image: coverImage,
      images: finalImages,
      video: editing.video?.trim() || undefined,
      imageAlt: editing.imageAlt.trim() || cleanName,
      features: featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      dimensions: dimensionsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      story: editing.story?.trim() || undefined,
      careTips: textToCareTips(careTipsText),
    };

    upsertProduct(finalProduct);
    setEditing(null);
    setSavedNotice(`"${cleanName}" kaydedildi ve vitrinde güncellendi.`);
    window.setTimeout(() => setSavedNotice(null), 3000);
  };

  return (
    <div className="space-y-5">
      {savedNotice && (
        <div className="flex items-center gap-2 rounded-2xl border border-[#CBE0D1] bg-[#EDF7F0] px-4 py-3 text-sm font-medium text-[#1E5C36]">
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          {savedNotice}
        </div>
      )}

      {/* Üst araç çubuğu */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E8E2D9] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <div className="relative min-w-52 flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7E847E]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Ürün adı veya açıklama ara..."
              className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] py-2 pr-3 pl-9 text-sm outline-none focus:border-[#234233] focus:bg-white"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(e.target.value as 'tumu' | ProductCategoryId)
            }
            aria-label="Kategoriye göre filtrele"
            className="rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-sm outline-none focus:border-[#234233]"
          >
            {PRODUCT_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => openEditor(createEmptyProduct())}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#234233] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#193125]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Yeni Ürün Ekle
        </button>
      </div>

      {/* Ürün Listesi */}
      <div className="grid gap-3 md:grid-cols-2">
        {filteredProducts.map((product) => {
          const catLabel =
            PRODUCT_CATEGORIES.find((c) => c.id === product.category)?.label ??
            product.category;
          const minPrice = Math.min(...product.variants.map((v) => v.price));

          return (
            <div
              key={product.id}
              className="flex items-center gap-3.5 rounded-2xl border border-[#E8E2D9] bg-white p-3.5 transition hover:border-[#CFC6B8]"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-20 w-20 shrink-0 rounded-xl bg-[#F3EFE8] object-cover"
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="rounded-md bg-[#EEF3EE] px-2 py-0.5 text-[11px] font-semibold text-[#234233]">
                    {catLabel}
                  </span>
                  <span className="text-[11px] text-[#737873]">
                    {product.images.length || 1} foto
                  </span>
                </div>
                <h3 className="mt-1 truncate text-sm font-bold text-[#1F241F]">
                  {product.name}
                </h3>
                <p className="mt-0.5 line-clamp-1 text-xs text-[#5E645E]">
                  {product.shortDescription}
                </p>
                <p className="tabular-nums mt-1 text-xs font-bold text-[#234233]">
                  {formatCurrency(minPrice)}
                  {product.variants.length > 1 && '’den başlayan fiyatlarla'}
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => openEditor(product)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#1F241F] hover:border-[#234233] hover:bg-[#EEF3EE] hover:text-[#234233]"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  Düzenle
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`"${product.name}" ürününü silmek istediğinize emin misiniz?`)) {
                      deleteProduct(product.id);
                    }
                  }}
                  className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl border border-[#F0D5D3] bg-[#FDF5F5] px-3 py-1.5 text-xs font-semibold text-[#B4443C] hover:bg-[#FBE7E5]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Sil
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ürün Düzenleme / Ekleme Modalı */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Ürün düzenleme formu"
        >
          <div
            onClick={() => setEditing(null)}
            className="fixed inset-0 bg-[#1A201A]/55 backdrop-blur-[2px]"
          />

          <form
            onSubmit={handleSave}
            className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#E8E2D9] bg-[#FAF8F5] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E8E2D9] bg-white px-6 py-4">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#1F241F]">
                  {editing.name ? `Ürünü Düzenle: ${editing.name}` : 'Yeni Ürün Ekle'}
                </h3>
                <p className="text-xs text-[#646A64]">
                  Kaydettiğinizde değişiklikler anında vitrinde görünür.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Formu kapat"
                className="cursor-pointer rounded-full p-2 text-[#5E645E] hover:bg-[#F3EFE8]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="drawer-scroll flex-1 space-y-5 overflow-y-auto px-6 py-5 text-sm">
              {/* Temel Bilgiler */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Ürün Adı *
                  </label>
                  <input
                    required
                    type="text"
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    placeholder="Örn. Çiçek Mahal Teraryum Lamba"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm outline-none focus:border-[#234233]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Kategori *
                  </label>
                  <select
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        category: e.target.value as ProductCategoryId,
                      })
                    }
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm outline-none focus:border-[#234233]"
                  >
                    {PRODUCT_CATEGORIES.filter((c) => c.id !== 'tumu').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Alt Başlık (Ölçü / Özellik Özeti)
                  </label>
                  <input
                    type="text"
                    value={editing.subtitle ?? ''}
                    onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                    placeholder="Örn. 36 cm Cam Küre · Hasır Abajurlu"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm outline-none focus:border-[#234233]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Rozet Etiketi (İsteğe Bağlı)
                  </label>
                  <input
                    type="text"
                    value={editing.badge ?? ''}
                    onChange={(e) => setEditing({ ...editing, badge: e.target.value })}
                    placeholder="Örn. Çok Satan, İmza Tasarım, Akan Şelaleli"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm outline-none focus:border-[#234233]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                  Kısa Açıklama (Kart üzerinde görünür) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={editing.shortDescription}
                  onChange={(e) =>
                    setEditing({ ...editing, shortDescription: e.target.value })
                  }
                  placeholder="Ürünün kısa ve etkileyici açıklaması..."
                  className="w-full resize-none rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-sm outline-none focus:border-[#234233]"
                />
              </div>

              {/* Fotoğraf & Video Yönetimi */}
              <div className="space-y-3 rounded-2xl border border-[#E8E2D9] bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-[#234233] uppercase">
                      Fotoğraflar & Video
                    </h4>
                    <p className="text-[11px] text-[#646A64]">
                      Bilgisayardan fotoğraf yükleyebilir veya URL ekleyebilirsiniz.
                    </p>
                  </div>

                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#EEF3EE] px-3.5 py-1.5 text-xs font-semibold text-[#234233] hover:bg-[#DCE9DE]">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    {uploading ? 'Yükleniyor...' : 'Bilgisayardan Fotoğraf Yükle'}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {editing.images.length > 0 && (
                  <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                    {editing.images.map((url, idx) => {
                      const isCover = editing.image === url;
                      return (
                        <div
                          key={`${url.slice(0, 40)}-${idx}`}
                          className={`group relative overflow-hidden rounded-xl border-2 ${
                            isCover ? 'border-[#234233]' : 'border-[#E8E2D9]'
                          }`}
                        >
                          <img
                            src={url}
                            alt={`Fotoğraf ${idx + 1}`}
                            className="h-24 w-full object-cover"
                          />
                          {isCover && (
                            <span className="absolute top-1 left-1 rounded bg-[#234233] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                              Kapak
                            </span>
                          )}
                          <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/55 p-1">
                            {!isCover ? (
                              <button
                                type="button"
                                onClick={() => handleSetCover(url)}
                                title="Kapak fotoğrafı yap"
                                className="inline-flex cursor-pointer items-center gap-0.5 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-[#1F241F]"
                              >
                                <Star className="h-2.5 w-2.5" aria-hidden="true" />
                                Kapak
                              </button>
                            ) : (
                              <span />
                            )}
                            <button
                              type="button"
                              onClick={() => handleRemovePhoto(idx)}
                              title="Fotoğrafı sil"
                              className="cursor-pointer rounded bg-[#C2453D] p-1 text-white"
                            >
                              <Trash2 className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    placeholder="Fotoğraf URL veya /products/... yolu ekle"
                    className="flex-1 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs outline-none focus:border-[#234233] focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddPhotoUrl}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#234233] px-3 py-2 text-xs font-semibold text-[#234233] hover:bg-[#EEF3EE]"
                  >
                    <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    URL Ekle
                  </button>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Video URL (İsteğe Bağlı, örn. /products/.../video.mp4)
                  </label>
                  <input
                    type="text"
                    value={editing.video ?? ''}
                    onChange={(e) => setEditing({ ...editing, video: e.target.value })}
                    placeholder="/products/bonsai-buda-selale/video.mp4"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs outline-none focus:border-[#234233] focus:bg-white"
                  />
                </div>
              </div>

              {/* Varyant ve Fiyatlar */}
              <div className="space-y-2.5 rounded-2xl border border-[#E8E2D9] bg-white p-4">
                <h4 className="text-xs font-bold tracking-wider text-[#234233] uppercase">
                  {editing.variants.length > 1 ? 'Seçenekler & Fiyatlandırma (₺)' : 'Fiyat (₺)'}
                </h4>
                <div className="space-y-2">
                  {editing.variants.length === 1 && (
                    <input
                      type="number"
                      min={0}
                      value={editing.variants[0].price}
                      onChange={(e) =>
                        handleVariantChange(0, 'price', Number(e.target.value) || 0)
                      }
                      aria-label="Fiyat (₺)"
                      placeholder="Fiyat"
                      className="tabular-nums w-full rounded-lg border border-[#DDD6CA] bg-white px-2.5 py-1.5 text-xs font-bold"
                    />
                  )}
                  {editing.variants.length > 1 && editing.variants.map((variant, idx) => (
                    <div
                      key={variant.code}
                      className="grid grid-cols-12 gap-2 rounded-xl bg-[#FAF8F5] p-2.5"
                    >
                      <input
                        type="text"
                        value={variant.label}
                        onChange={(e) => handleVariantChange(idx, 'label', e.target.value)}
                        placeholder="Etiket"
                        className="col-span-3 rounded-lg border border-[#DDD6CA] bg-white px-2.5 py-1.5 text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={variant.detail}
                        onChange={(e) => handleVariantChange(idx, 'detail', e.target.value)}
                        placeholder="Kısa açıklama"
                        className="col-span-6 rounded-lg border border-[#DDD6CA] bg-white px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="number"
                        min={0}
                        value={variant.price}
                        onChange={(e) =>
                          handleVariantChange(idx, 'price', Number(e.target.value) || 0)
                        }
                        placeholder="Fiyat"
                        className="tabular-nums col-span-3 rounded-lg border border-[#DDD6CA] bg-white px-2.5 py-1.5 text-xs font-bold"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Detaylar: Özellikler, Ölçüler, Hikaye, Bakım */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Öne Çıkan Özellikler (Her satır 1 madde)
                  </label>
                  <textarea
                    rows={4}
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                    placeholder="Her satıra bir özellik yazın..."
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-xs outline-none focus:border-[#234233]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                    Standart Ölçüler (Her satır 1 ölçü)
                  </label>
                  <textarea
                    rows={4}
                    value={dimensionsText}
                    onChange={(e) => setDimensionsText(e.target.value)}
                    placeholder="Örn. Toplam Yükseklik: 28 cm"
                    className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-xs outline-none focus:border-[#234233]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                  Hikayesi & Anlamı (İsteğe Bağlı)
                </label>
                <textarea
                  rows={2}
                  value={editing.story ?? ''}
                  onChange={(e) => setEditing({ ...editing, story: e.target.value })}
                  placeholder="Bitkinin sembolizmi veya hikayesi..."
                  className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-xs outline-none focus:border-[#234233]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#3C423C]">
                  Bakım Rehberi (Her satır "Başlık: Açıklama" formatında)
                </label>
                <textarea
                  rows={4}
                  value={careTipsText}
                  onChange={(e) => setCareTipsText(e.target.value)}
                  placeholder={'Işık: Bol dolaylı gün ışığı sever.\nSulama: Haftada 1 kez dinlendirilmiş su verin.'}
                  className="w-full rounded-xl border border-[#DDD6CA] bg-white px-3 py-2 text-xs outline-none focus:border-[#234233]"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-[#E8E2D9] bg-white px-6 py-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer rounded-full border border-[#DDD6CA] px-5 py-2.5 text-xs font-semibold text-[#4A504A] hover:bg-[#FAF8F5]"
              >
                Vazgeç
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-[#234233] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#193125]"
              >
                Değişiklikleri Kaydet
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
