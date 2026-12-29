import { Minus, Plus, Trash2 } from 'lucide-react';
import type { CartItem } from '../types/store';
import { formatCurrency } from '../utils/format';
import { ProductName } from './ProductName';

interface CartItemRowProps {
  item: CartItem;
  onIncrement: (key: string) => void;
  onDecrement: (key: string) => void;
  onRemove: (key: string) => void;
}

export function CartItemRow({
  item,
  onIncrement,
  onDecrement,
  onRemove,
}: CartItemRowProps) {
  const lineTotal = item.unitPrice * item.quantity;

  return (
    <div className="flex gap-3.5 rounded-sm border border-[#E9DCCB] bg-[#FFFBF4] p-3">
      <img
        src={item.image}
        alt={item.productName}
        className="h-20 w-18 shrink-0 rounded-sm bg-[#F1E6DA] object-cover"
      />

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h4 className="text-sm leading-snug font-semibold text-[#1E2B24]">
              <ProductName name={item.productName} />
            </h4>
            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-[#646A64]">
              {item.variantLabel && (
                <span className="rounded-md bg-[#F1E6DA] px-1.5 py-0.5 font-medium text-[#1E2B24]">
                  {item.variantLabel}
                </span>
              )}
              <span className="tabular-nums">Birim: {formatCurrency(item.unitPrice)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onRemove(item.key)}
            aria-label={`${item.productName}${item.variantLabel ? ` (${item.variantLabel})` : ''} ürününü sepetten sil`}
            className="cursor-pointer rounded-lg p-1.5 text-[#8A8F8A] transition-colors hover:bg-[#FDF1F0] hover:text-[#B4443C]"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-2.5 flex items-center justify-between">
          <div className="inline-flex items-center rounded-full border border-[#DFD8CC] bg-[#F7EFE3] p-0.5">
            <button
              type="button"
              onClick={() => onDecrement(item.key)}
              aria-label="Adet azalt"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#3D433D] transition-colors hover:bg-[#FFFBF4]"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="tabular-nums min-w-7 text-center text-xs font-semibold text-[#1E2B24]">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onIncrement(item.key)}
              aria-label="Adet artır"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#3D433D] transition-colors hover:bg-[#FFFBF4]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <span className="tabular-nums text-sm font-semibold text-[#1E2B24]">
            {formatCurrency(lineTotal)}
          </span>
        </div>
      </div>
    </div>
  );
}
