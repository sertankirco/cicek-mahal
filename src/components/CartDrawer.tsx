import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStoreData } from '../context/StoreDataContext';
import type {
  ConfirmedOrder,
  OrderFormState,
  OrderValidationErrors,
} from '../types/store';
import { formatCurrency, getIsoDateOffset } from '../utils/format';
import {
  buildConfirmedOrder,
  calculateCourierFee,
  validateOrder,
} from '../utils/orderSummary';
import { CartItemRow } from './CartItemRow';
import { CheckoutForm } from './CheckoutForm';

interface CartDrawerProps {
  onOrderConfirmed: (order: ConfirmedOrder) => void;
}

export function CartDrawer({ onOrderConfirmed }: CartDrawerProps) {
  const {
    items,
    totalQuantity,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    incrementItem,
    decrementItem,
    removeItem,
  } = useCart();
  const { districts, timeSlots, settings } = useStoreData();

  const [form, setForm] = useState<OrderFormState>(() => ({
    deliveryMethod: 'courier',
    districtId: districts[0]?.id ?? '',
    deliveryDay: 'today',
    customDate: getIsoDateOffset(2),
    timeSlotId: timeSlots[1]?.id ?? timeSlots[0]?.id ?? '',
    recipientName: '',
    recipientPhone: '',
    address: '',
    cardNote: '',
  }));
  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  const courierFee = useMemo(
    () =>
      calculateCourierFee(
        form.deliveryMethod,
        form.districtId,
        subtotal,
        districts,
        settings.freeCourierThreshold,
      ),
    [form.deliveryMethod, form.districtId, subtotal, districts, settings.freeCourierThreshold],
  );

  const grandTotal = subtotal + (items.length > 0 ? courierFee : 0);

  const selectedDistrict = useMemo(
    () => districts.find((d) => d.id === form.districtId) ?? null,
    [form.districtId, districts],
  );

  const handleFieldChange = <K extends keyof OrderFormState>(
    field: K,
    value: OrderFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof OrderValidationErrors];
        return next;
      });
    }
  };

  const handleConfirmOrder = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateOrder(items, form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const confirmedOrder = buildConfirmedOrder(items, form, {
      districts,
      timeSlots,
      settings,
    });
    onOrderConfirmed(confirmedOrder);
  };

  if (!isDrawerOpen) return null;

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Sepet ve sipariş çekmecesi"
    >
      {/* Arka plan karartma */}
      <div
        onClick={closeDrawer}
        className="fixed inset-0 bg-[#1A201A]/45 backdrop-blur-[2px] transition-opacity"
      />

      {/* Çekmece paneli */}
      <form
        onSubmit={handleConfirmOrder}
        noValidate
        className="relative z-10 flex h-full w-full max-w-lg flex-col bg-[#FAF8F5] shadow-2xl"
      >
        {/* Başlık */}
        <div className="flex items-center justify-between border-b border-[#E8E2D9] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF3EE] text-[#234233]">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-2xl leading-none font-semibold text-[#1F241F]">
                Sepetim & Sipariş
              </h2>
              <p className="mt-0.5 text-xs text-[#646A64]">
                {totalQuantity > 0
                  ? `${totalQuantity} ürün · Teslimat bilgilerini tamamlayın`
                  : 'Sepetiniz şu an boş'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Sepeti kapat"
            className="cursor-pointer rounded-full p-2 text-[#5E645E] transition-colors hover:bg-[#F3EFE8] hover:text-[#1F241F]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Kaydırılabilir gövde */}
        <div ref={scrollRef} className="drawer-scroll flex-1 space-y-6 overflow-y-auto px-5 py-5">
          {hasErrors && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-2xl border border-[#EBC7C4] bg-[#FDF2F1] p-3.5 text-xs text-[#9C352E]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold">Sipariş onaylanmadan önce eksik alanları tamamlayın:</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                  {Object.values(errors).map((message) => (
                    <li key={message}>{message}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Sepet kalemleri */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold tracking-wider text-[#5E645E] uppercase">
                Sepetteki Ürünler
              </h3>
              {items.length > 0 && (
                <span className="tabular-nums text-xs font-semibold text-[#234233]">
                  {totalQuantity} adet
                </span>
              )}
            </div>

            {items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D6CEC2] bg-white px-5 py-8 text-center">
                <ShoppingBag
                  className="mx-auto h-8 w-8 text-[#B2AA9D]"
                  aria-hidden="true"
                />
                <p className="font-display mt-3 text-xl font-semibold text-[#1F241F]">
                  Sepetinizde henüz çiçek yok
                </p>
                <p className="mt-1 text-xs text-[#646A64]">
                  Koleksiyondan beğendiğiniz bir buketi veya aranjmanı seçip sepete ekleyin.
                </p>
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="mt-4 cursor-pointer rounded-full bg-[#234233] px-5 py-2 text-xs font-semibold text-white hover:bg-[#193125]"
                >
                  Koleksiyona Dön
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {items.map((item) => (
                  <CartItemRow
                    key={item.key}
                    item={item}
                    onIncrement={incrementItem}
                    onDecrement={decrementItem}
                    onRemove={removeItem}
                  />
                ))}
              </div>
            )}
          </section>

          {/* Teslimat ve Alıcı Formu */}
          <CheckoutForm form={form} errors={errors} onChange={handleFieldChange} />
        </div>

        {/* Sabit alt toplam & onay alanı */}
        <div className="border-t border-[#E8E2D9] bg-white px-5 py-4 shadow-[0_-8px_24px_rgba(31,36,31,0.05)]">
          <div className="space-y-1.5 text-sm">
            <div className="flex items-center justify-between text-[#5E645E]">
              <span>Ürünler Ara Toplam</span>
              <span className="tabular-nums font-medium text-[#1F241F]">
                {formatCurrency(subtotal)}
              </span>
            </div>

            <div className="flex items-center justify-between text-[#5E645E]">
              <span>
                {form.deliveryMethod === 'pickup'
                  ? 'Mağazadan Teslim'
                  : selectedDistrict
                    ? `Kurye (${selectedDistrict.name})`
                    : 'Kurye Ücreti'}
              </span>
              <span className="tabular-nums font-medium text-[#1F241F]">
                {form.deliveryMethod === 'pickup'
                  ? 'Ücretsiz'
                  : items.length === 0
                    ? formatCurrency(0)
                    : selectedDistrict
                      ? formatCurrency(courierFee)
                      : 'İlçe seçin'}
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-[#EFEAE2] pt-2 text-base font-bold text-[#1F241F]">
              <span>Genel Toplam</span>
              <span className="tabular-nums text-lg text-[#234233]">
                {formatCurrency(grandTotal)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="mt-3.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#234233] px-5 py-3.5 text-sm font-semibold text-[#FAF8F5] shadow-sm transition-all hover:bg-[#193125] active:scale-[0.99]"
          >
            Siparişi Onayla ve Özeti Oluştur
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
