import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import type { ConfirmedOrder } from '../types/store';
import { formatCurrency } from '../utils/format';

interface OrderSummaryModalProps {
  order: ConfirmedOrder | null;
  onClose: () => void;
  onResetAndClose: () => void;
}

export function OrderSummaryModal({
  order,
  onClose,
  onResetAndClose,
}: OrderSummaryModalProps) {
  const [copied, setCopied] = useState(false);

  if (!order) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(order.summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers or restricted clipboard
      const textarea = document.createElement('textarea');
      textarea.value = order.summaryText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Sipariş özeti"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#1A201A]/55 backdrop-blur-[2px]"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-[#E8E2D9] bg-[#FAF8F5] shadow-2xl">
        {/* Başlık */}
        <div className="flex items-start justify-between border-b border-[#E8E2D9] bg-white px-6 py-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F4EC] text-[#236B40]">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <span className="text-xs font-semibold tracking-wider text-[#236B40] uppercase">
                Sipariş Özeti Hazır · {order.orderCode}
              </span>
              <h2 className="font-display text-2xl leading-tight font-semibold text-[#1F241F]">
                Siparişinizi WhatsApp ile iletin
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Özeti kapat"
            className="cursor-pointer rounded-full p-1.5 text-[#646A64] hover:bg-[#F3EFE8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Detaylar */}
        <div className="drawer-scroll flex-1 space-y-4 overflow-y-auto px-6 py-5 text-sm">
          <div className="rounded-2xl border border-[#E8E2D9] bg-white p-4">
            <p className="text-xs font-bold tracking-wider text-[#5E645E] uppercase">
              Ürünler
            </p>
            <ul className="mt-2.5 divide-y divide-[#F0EAE1]">
              {order.items.map((item) => (
                <li
                  key={item.key}
                  className="flex items-center justify-between gap-3 py-2 text-xs sm:text-sm"
                >
                  <div>
                    <span className="font-semibold text-[#1F241F]">{item.productName}</span>
                    <span className="ml-1.5 rounded bg-[#EEF3EE] px-1.5 py-0.5 text-[11px] font-medium text-[#234233]">
                      {item.variantLabel}
                    </span>
                    <span className="ml-1.5 text-[#646A64]">×{item.quantity}</span>
                  </div>
                  <span className="tabular-nums font-semibold text-[#1F241F]">
                    {formatCurrency(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-3 space-y-1 border-t border-[#ECE6DC] pt-3 text-xs sm:text-sm">
              <div className="flex justify-between text-[#5E645E]">
                <span>Ara Toplam</span>
                <span className="tabular-nums">{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5E645E]">
                <span>
                  {order.deliveryMethod === 'courier'
                    ? `Kurye (${order.districtName})`
                    : 'Mağazadan Teslim'}
                </span>
                <span className="tabular-nums">
                  {order.courierFee === 0 ? 'Ücretsiz' : formatCurrency(order.courierFee)}
                </span>
              </div>
              <div className="flex justify-between pt-1 text-base font-bold text-[#234233]">
                <span>Genel Toplam</span>
                <span className="tabular-nums">{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E8E2D9] bg-white p-4 text-xs">
              <p className="font-bold tracking-wider text-[#5E645E] uppercase">Teslimat</p>
              <p className="mt-2 font-semibold text-[#1F241F]">
                {order.deliveryMethod === 'courier'
                  ? `Kurye · ${order.districtName}`
                  : 'Mağazadan Teslim'}
              </p>
              <p className="mt-1 text-[#4A504A]">{order.deliveryDateLabel}</p>
              <p className="text-[#4A504A]">Saat: {order.timeSlotLabel}</p>
              <p className="mt-2 leading-relaxed text-[#5E645E]">{order.address}</p>
            </div>

            <div className="rounded-2xl border border-[#E8E2D9] bg-white p-4 text-xs">
              <p className="font-bold tracking-wider text-[#5E645E] uppercase">
                Alıcı & Kart Notu
              </p>
              <p className="mt-2 font-semibold text-[#1F241F]">{order.recipientName}</p>
              <p className="mt-0.5 text-[#4A504A]">{order.recipientPhone}</p>
              <div className="mt-2.5 rounded-xl bg-[#FAF8F5] p-2.5 text-[#4A504A] italic">
                {order.cardNote ? `“${order.cardNote}”` : 'Kart notu eklenmedi.'}
              </div>
            </div>
          </div>

          {/* Kopyalanabilir ham metin önizleme */}
          <details className="rounded-2xl border border-[#E8E2D9] bg-white p-4 text-xs">
            <summary className="cursor-pointer font-semibold text-[#234233]">
              Gönderilecek sipariş metnini görüntüle
            </summary>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-xl bg-[#FAF8F5] p-3 font-sans text-xs leading-relaxed text-[#333933]">
              {order.summaryText}
            </pre>
          </details>
        </div>

        {/* Aksiyonlar */}
        <div className="space-y-2.5 border-t border-[#E8E2D9] bg-white px-6 py-4">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <a
              href={order.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1E7A46] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#176137]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp ile Gönder
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#234233]/25 bg-white px-5 py-3 text-sm font-semibold text-[#1F241F] transition-colors hover:border-[#234233] hover:bg-[#FAF8F5]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#236B40]" aria-hidden="true" />
                  Özet Kopyalandı
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Özeti Kopyala
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={onResetAndClose}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 text-xs font-medium text-[#646A64] transition-colors hover:text-[#1F241F]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Sepeti temizle ve vitrine dön
          </button>
        </div>
      </div>
    </div>
  );
}
