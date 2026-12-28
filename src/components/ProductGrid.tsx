import type { Product, VariantCode } from '../types/store';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product, variantCode: VariantCode) => void;
  onInspect: (product: Product) => void;
}

export function ProductGrid({ products, onAddToCart, onInspect }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#D6CEC2] bg-white px-6 py-12 text-center">
        <p className="font-display text-2xl font-semibold text-[#1F241F]">
          Aramanıza uygun tasarım bulunamadı.
        </p>
        <p className="mt-1 text-sm text-[#5E645E]">
          Farklı bir anahtar kelime deneyebilir veya tüm kategorileri görüntüleyebilirsiniz.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onInspect={onInspect}
        />
      ))}
    </div>
  );
}
