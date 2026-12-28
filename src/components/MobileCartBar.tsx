import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/format';

export function MobileCartBar() {
  const { totalQuantity, subtotal, isDrawerOpen, openDrawer } = useCart();

  if (totalQuantity === 0 || isDrawerOpen) return null;

  return (
    <div className="fixed right-4 bottom-4 left-4 z-30 md:hidden">
      <button
        type="button"
        onClick={openDrawer}
        className="flex w-full cursor-pointer items-center justify-between rounded-full bg-[#234233] px-5 py-3.5 text-sm font-semibold text-[#FAF8F5] shadow-lg shadow-[#1F241F]/20"
      >
        <span className="inline-flex items-center gap-2">
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          Sepeti Görüntüle ({totalQuantity})
        </span>
        <span className="tabular-nums rounded-full bg-white/15 px-3 py-0.5 text-xs font-bold">
          {formatCurrency(subtotal)}
        </span>
      </button>
    </div>
  );
}
