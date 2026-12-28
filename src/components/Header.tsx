import { Flower2, Settings, ShoppingBag, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStoreData } from '../context/StoreDataContext';
import { formatCurrency } from '../utils/format';

interface HeaderProps {
  onOpenAdmin: () => void;
}

export function Header({ onOpenAdmin }: HeaderProps) {
  const { totalQuantity, subtotal, openDrawer } = useCart();
  const { settings } = useStoreData();

  return (
    <header className="sticky top-0 z-30 border-b border-[#E8E2D9]/80 bg-[#FAF8F5]/92 backdrop-blur-md">
      <div className="bg-[#234233] px-4 py-1.5 text-center text-xs font-medium tracking-wide text-[#F4F1EA]">
        <span className="inline-flex items-center gap-1.5">
          <Truck className="h-3.5 w-3.5 text-[#B9D4C0]" aria-hidden="true" />
          {settings.city} içi aynı gün özenli kurye teslimatı
          {settings.freeCourierThreshold && settings.freeCourierThreshold > 0
            ? ` · ${formatCurrency(settings.freeCourierThreshold)} üzeri ücretsiz kurye`
            : ' · 17:00’ye kadar verilen siparişlerde'}
        </span>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3.5 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#234233] text-[#FAF8F5] transition-transform duration-200 group-hover:scale-105">
            <Flower2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <span className="font-display block text-2xl leading-none font-semibold tracking-tight text-[#1F241F]">
              {settings.brandName}
            </span>
            <span className="hidden text-[11px] font-medium tracking-[0.14em] text-[#6B706B] uppercase sm:block">
              {settings.tagline}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[#4A514A] md:flex">
          <a href="#koleksiyon" className="transition-colors hover:text-[#234233]">
            Koleksiyon
          </a>
          <a href="#nasil-calisir" className="transition-colors hover:text-[#234233]">
            Teslimat & Güvence
          </a>
          <a href="#iletisim" className="transition-colors hover:text-[#234233]">
            Atölyemiz
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAdmin}
            aria-label="Yönetim panelini aç"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DDD6CA] bg-white px-3 py-2 text-xs font-semibold text-[#4A514A] transition-colors hover:border-[#234233] hover:text-[#234233]"
          >
            <Settings className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Yönetim Paneli</span>
          </button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Sepeti aç"
            className="relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#234233]/15 bg-white px-3.5 py-2 text-sm font-semibold text-[#1F241F] shadow-xs transition-all hover:border-[#234233] hover:bg-[#234233] hover:text-white sm:px-4"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Sepet</span>
            {totalQuantity > 0 ? (
              <span className="tabular-nums inline-flex items-center gap-1 rounded-full bg-[#234233] px-2 py-0.5 text-xs font-semibold text-white">
                {totalQuantity}
                <span className="hidden opacity-85 sm:inline">
                  · {formatCurrency(subtotal)}
                </span>
              </span>
            ) : (
              <span className="tabular-nums rounded-full bg-[#EEF3EE] px-2 py-0.5 text-xs font-semibold text-[#234233]">
                0
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
