import { useCallback, useEffect, useRef, useState } from 'react';
import { AdminPanel } from './components/admin/AdminPanel';
import { CartDrawer } from './components/CartDrawer';
import { OrderSummaryModal } from './components/OrderSummaryModal';
import { useCart } from './context/CartContext';
import { useStoreData } from './context/StoreDataContext';
import {
  clearPending,
  fetchPaymentResult,
  loadPending,
  type PaymentResult,
} from './utils/payment';
import type { ConfirmedOrder, Product, VariantCode } from './types/store';
import { Vitrin } from './vitrin/Vitrin';

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(
    () => window.location.hash === '#admin',
  );
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const { recordOrderFromStorefront } = useStoreData();
  const { addItem, openDrawer, closeDrawer, clearCart } = useCart();
  const [paymentReturn, setPaymentReturn] = useState<PaymentResult | 'soruluyor' | null>(null);

  const handleOrderConfirmed = (order: ConfirmedOrder) => {
    recordOrderFromStorefront(order);
    closeDrawer();
    setConfirmedOrder(order);
  };
  const confirmRef = useRef(handleOrderConfirmed);
  confirmRef.current = handleOrderConfirmed;

  /** Tosla'dan dönüşte sonucu sorar. `quiet`: müşteri ödemeden geri geldiyse uyarı gösterme. */
  const checkPayment = useCallback(async (quiet: boolean) => {
    const pending = loadPending();
    if (!pending) return;
    if (!quiet) setPaymentReturn('soruluyor');
    const result = await fetchPaymentResult(pending.ref);
    if (result === 'odendi') {
      // Aynı ödeme iki kez kaydedilmesin
      if (loadPending()?.ref !== pending.ref) return;
      clearPending();
      setPaymentReturn(null);
      confirmRef.current(pending.order);
    } else if (!quiet) {
      setPaymentReturn(result);
    }
  }, []);

  useEffect(() => {
    const returned = new URLSearchParams(window.location.search).has('odeme');
    if (returned) window.history.replaceState(null, '', window.location.pathname + window.location.hash);
    if (!loadPending()) return;
    if (returned) openDrawer();
    void checkPayment(!returned);
  }, [checkPayment, openDrawer]);

  useEffect(() => {
    const onHashChange = () => {
      setIsAdminOpen(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openAdmin = () => {
    setIsAdminOpen(true);
    window.history.replaceState(null, '', '#admin');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const exitAdmin = () => {
    setIsAdminOpen(false);
    window.history.replaceState(null, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleAddToCart = (product: Product, variantCode: VariantCode) => {
    const variant =
      product.variants.find((item) => item.code === variantCode) ?? product.variants[0];
    if (variant) {
      addItem(product, variant);
    }
  };

  const handleResetAndClose = () => {
    clearCart();
    setConfirmedOrder(null);
  };

  if (isAdminOpen) {
    return <AdminPanel onExitAdmin={exitAdmin} />;
  }

  return (
    <>
      <Vitrin onAddToCart={handleAddToCart} onOpenAdmin={openAdmin} />

      <CartDrawer
        onOrderConfirmed={handleOrderConfirmed}
        paymentReturn={paymentReturn}
        onRecheckPayment={() => void checkPayment(false)}
      />

      <OrderSummaryModal
        order={confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
        onResetAndClose={handleResetAndClose}
      />
    </>
  );
}
