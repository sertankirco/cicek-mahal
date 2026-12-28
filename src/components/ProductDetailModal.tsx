import { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Play,
  Plus,
  Ruler,
  Sparkles,
  X,
} from 'lucide-react';
import type { Product, VariantCode } from '../types/store';
import { formatCurrency } from '../utils/format';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variantCode: VariantCode) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedCode, setSelectedCode] = useState<VariantCode>('standart');
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [showingVideo, setShowingVideo] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedCode(product.variants[0]?.code ?? 'standart');
    setActiveMediaIndex(0);
    setShowingVideo(false);
    setJustAdded(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const gallery = product.images.length > 0 ? product.images : [product.image];
  const selectedVariant =
    product.variants.find((v) => v.code === selectedCode) ?? product.variants[0];

  const handleAdd = () => {
    onAddToCart(product, selectedVariant.code);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handlePrevImage = () => {
    setShowingVideo(false);
    setActiveMediaIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNextImage = () => {
    setShowingVideo(false);
    setActiveMediaIndex((prev) => (prev + 1) % gallery.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} ürün detayları ve bakım rehberi`}
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#1A201A]/55 backdrop-blur-[2px]"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#E8E2D9] bg-[#FAF8F5] shadow-2xl">
        {/* Üst bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E8E2D9] bg-white px-6 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {product.badge && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF3EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#234233]">
                  <Sparkles className="h-3 w-3 text-[#A65D57]" aria-hidden="true" />
                  {product.badge}
                </span>
              )}
              {product.subtitle && (
                <span className="text-xs font-medium text-[#646A64]">
                  {product.subtitle}
                </span>
              )}
            </div>
            <h2 className="font-display mt-1 text-2xl leading-tight font-semibold text-[#1F241F] sm:text-3xl">
              {product.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Detayı kapat"
            className="cursor-pointer rounded-full p-2 text-[#5E645E] transition-colors hover:bg-[#F3EFE8] hover:text-[#1F241F]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Kaydırılabilir gövde */}
        <div className="drawer-scroll flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <div className="grid gap-5 md:grid-cols-12">
            {/* Fotoğraf Galerisi & Video */}
            <div className="space-y-2.5 md:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#E8E2D9] bg-[#F1ECE4]">
                {showingVideo && product.video ? (
                  <video
                    key={product.video}
                    src={product.video}
                    controls
                    playsInline
                    autoPlay
                    className="h-72 w-full bg-black object-contain md:h-80"
                  />
                ) : (
                  <img
                    src={gallery[activeMediaIndex] ?? product.image}
                    alt={`${product.imageAlt} - ${activeMediaIndex + 1}`}
                    className="h-72 w-full object-cover md:h-80"
                  />
                )}

                {!showingVideo && gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      aria-label="Önceki fotoğraf"
                      className="absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer rounded-full bg-white/85 p-1.5 text-[#1F241F] shadow-sm backdrop-blur-xs transition hover:bg-white"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Sonraki fotoğraf"
                      className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-full bg-white/85 p-1.5 text-[#1F241F] shadow-sm backdrop-blur-xs transition hover:bg-white"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="tabular-nums absolute right-2.5 bottom-2.5 rounded-full bg-[#1F241F]/70 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs">
                      {activeMediaIndex + 1} / {gallery.length}
                    </span>
                  </>
                )}
              </div>

              {(gallery.length > 1 || product.video) && (
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  {gallery.map((imgUrl, idx) => {
                    const isSelected = !showingVideo && activeMediaIndex === idx;
                    return (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => {
                          setShowingVideo(false);
                          setActiveMediaIndex(idx);
                        }}
                        aria-label={`Fotoğraf ${idx + 1}`}
                        className={`h-13 w-13 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition ${
                          isSelected
                            ? 'border-[#234233]'
                            : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt={`${product.name} küçük önizleme ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}

                  {product.video && (
                    <button
                      type="button"
                      onClick={() => setShowingVideo(true)}
                      className={`flex h-13 shrink-0 cursor-pointer items-center gap-1 rounded-xl border-2 px-3 text-xs font-semibold transition ${
                        showingVideo
                          ? 'border-[#234233] bg-[#234233] text-white'
                          : 'border-[#E2DBD0] bg-white text-[#234233] hover:border-[#234233]'
                      }`}
                    >
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      Video
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-4 md:col-span-7">
              <p className="text-sm leading-relaxed text-[#414741]">
                {product.shortDescription}
              </p>

              {product.features.length > 0 && (
                <div className="rounded-2xl border border-[#ECE6DC] bg-white p-4">
                  <h3 className="text-xs font-bold tracking-wider text-[#234233] uppercase">
                    Öne Çıkan Özellikler
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#4A504A]">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#234233]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.dimensions && product.dimensions.length > 0 && (
                <div className="rounded-2xl border border-[#ECE6DC] bg-white p-4">
                  <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#234233] uppercase">
                    <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                    Standart Ölçüler
                  </h3>
                  <ul className="mt-2 space-y-1 text-xs text-[#4A504A]">
                    {product.dimensions.map((dimension) => (
                      <li key={dimension}>{dimension}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {product.story && (
            <div className="rounded-2xl border border-[#E5DFD4] bg-[#F4F0E8] p-4">
              <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#234233] uppercase">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Hikayesi & Anlamı
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#414741] sm:text-sm">
                {product.story}
              </p>
            </div>
          )}

          {product.careTips && product.careTips.length > 0 && (
            <div className="rounded-2xl border border-[#DCE6DC] bg-white p-4">
              <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#234233] uppercase">
                <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                Bakım Rehberi
              </h3>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {product.careTips.map((tip) => (
                  <div
                    key={tip.label}
                    className="rounded-xl bg-[#FAF8F5] p-3 text-xs leading-relaxed"
                  >
                    <span className="block font-bold text-[#1F241F]">{tip.label}</span>
                    <span className="mt-0.5 block text-[#555B55]">{tip.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Alt varyant seçimi & Sepete Ekle */}
        <div className="flex flex-col gap-3 border-t border-[#E8E2D9] bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {product.variants.map((variant) => {
              const isSelected = variant.code === selectedVariant.code;
              return (
                <button
                  key={variant.code}
                  type="button"
                  onClick={() => setSelectedCode(variant.code)}
                  className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                    isSelected
                      ? 'border-[#234233] bg-[#EEF3EE] text-[#234233]'
                      : 'border-[#E6E0D6] bg-[#FAF8F5] text-[#4E544E] hover:border-[#C8BFB0]'
                  }`}
                >
                  <span>{variant.label}</span>
                  <span className="tabular-nums ml-1.5 opacity-80">
                    {formatCurrency(variant.price)}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all ${
              justAdded
                ? 'bg-[#2E6B47] text-white'
                : 'bg-[#234233] text-[#FAF8F5] hover:bg-[#193125]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Sepete Eklendi
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Sepete Ekle · {formatCurrency(selectedVariant.price)}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
