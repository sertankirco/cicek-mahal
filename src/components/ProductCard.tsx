import { useState } from 'react';
import { Check, Images, Info, Play, Plus, Sparkles } from 'lucide-react';
import type { Product, VariantCode } from '../types/store';
import { formatCurrency } from '../utils/format';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, variantCode: VariantCode) => void;
  onInspect: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onInspect }: ProductCardProps) {
  const [selectedCode, setSelectedCode] = useState<VariantCode>(
    product.variants[0]?.code ?? 'standart',
  );
  const [justAdded, setJustAdded] = useState(false);

  const selectedVariant =
    product.variants.find((variant) => variant.code === selectedCode) ?? product.variants[0];

  const handleAdd = () => {
    onAddToCart(product, selectedVariant.code);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8E2D9] bg-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D6CEC2] hover:shadow-md">
      <button
        type="button"
        onClick={() => onInspect(product)}
        aria-label={`${product.name} detaylarını ve bakım rehberini aç`}
        className="relative block aspect-[4/4.2] w-full cursor-pointer overflow-hidden bg-[#F1ECE4] text-left"
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#234233] shadow-xs backdrop-blur-sm">
            <Sparkles className="h-3 w-3 text-[#A65D57]" aria-hidden="true" />
            {product.badge}
          </span>
        )}
        <div className="absolute right-3 bottom-3 flex items-center gap-1.5">
          {product.video && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#234233]/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
              <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
              Video
            </span>
          )}
          {product.images.length > 1 && (
            <span className="tabular-nums inline-flex items-center gap-1 rounded-full bg-[#1F241F]/75 px-2.5 py-1 text-[11px] font-medium text-[#FAF8F5] backdrop-blur-sm">
              <Images className="h-3 w-3" aria-hidden="true" />
              {product.images.length}
            </span>
          )}
        </div>
      </button>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div>
          <button
            type="button"
            onClick={() => onInspect(product)}
            className="cursor-pointer text-left"
          >
            <h3 className="font-display text-2xl leading-snug font-semibold text-[#1F241F] transition-colors group-hover:text-[#234233]">
              {product.name}
            </h3>
          </button>
          {product.subtitle && (
            <p className="mt-0.5 text-[11px] font-medium text-[#234233]/80">
              {product.subtitle}
            </p>
          )}
        </div>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5E645E] sm:text-[13px]">
          {product.shortDescription}
        </p>

        <button
          type="button"
          onClick={() => onInspect(product)}
          className="mt-2 inline-flex w-fit cursor-pointer items-center gap-1 text-xs font-semibold text-[#234233] underline-offset-4 hover:underline"
        >
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
          Detay, Ölçüler & Bakım Rehberi
        </button>

        {/* Boyut / Varyant Seçimi */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-[11px]">
            <span className="font-semibold tracking-wide text-[#5E645E] uppercase">
              Seçenek
            </span>
            <span className="truncate pl-2 font-medium text-[#234233]">
              {selectedVariant.detail}
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label={`${product.name} seçenekleri`}
            className="grid grid-cols-3 gap-1.5"
          >
            {product.variants.map((variant) => {
              const isSelected = variant.code === selectedVariant.code;
              return (
                <button
                  key={variant.code}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedCode(variant.code)}
                  className={`cursor-pointer rounded-xl border px-2 py-2 text-center text-xs font-semibold transition-all ${
                    isSelected
                      ? 'border-[#234233] bg-[#EEF3EE] text-[#234233]'
                      : 'border-[#E6E0D6] bg-[#FAF8F5] text-[#4E544E] hover:border-[#C8BFB0]'
                  }`}
                >
                  {variant.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fiyat ve Sepete Ekle */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F0EAE1] pt-4">
          <div>
            <span className="block text-[11px] text-[#737873]">Seçili Fiyat</span>
            <span className="tabular-nums text-lg font-bold text-[#1F241F]">
              {formatCurrency(selectedVariant.price)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
              justAdded
                ? 'bg-[#2E6B47] text-white'
                : 'bg-[#234233] text-[#FAF8F5] hover:bg-[#193125] active:scale-[0.98]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Eklendi
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Sepete Ekle
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
