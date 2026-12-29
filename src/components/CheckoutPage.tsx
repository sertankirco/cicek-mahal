import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, Check, Copy, CreditCard, Landmark, Lock, MailOpen, Pencil } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { useStoreData } from '../context/StoreDataContext';
import type { CartItem, OrderFormState, OrderValidationErrors, PaymentMethod } from '../types/store';
import { formatCurrency } from '../utils/format';
import { resolveDeliveryDateLabel } from '../utils/orderSummary';
import { fetchCardAvailability, type PaymentResult } from '../utils/payment';
import { ProductName } from './ProductName';

export type CheckoutStep = 'info' | 'payment';

interface CheckoutPageProps {
  step: CheckoutStep;
  items: CartItem[];
  form: OrderFormState;
  errors: OrderValidationErrors;
  subtotal: number;
  courierFee: number;
  onChange: <K extends keyof OrderFormState>(field: K, value: OrderFormState[K]) => void;
  paying: boolean;
  payError: string | null;
  paymentReturn: PaymentResult | 'soruluyor' | null;
  onRecheckPayment: () => void;
  onNext: () => void;
  onBack: () => void;
  onEditDelivery: () => void;
}

const CARD = 'rounded-xl border border-[#E4D6C3] bg-[#FFFBF4] p-4 sm:p-5';
const PRIMARY =
  'w-full cursor-pointer rounded-md bg-[#1E2B24] px-5 py-4 text-base font-semibold text-[#F7EFE3] transition-colors hover:bg-[#B3262B] disabled:cursor-not-allowed disabled:bg-[#D9D1C5] disabled:text-[#5E645E]';

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange?: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  disabled?: boolean;
}

/** Yazılınca etiketi kutunun üstüne küçülen alan. */
function Field({ id, label, value, onChange, error, type = 'text', autoComplete, multiline, disabled }: FieldProps) {
  const className = `peer block w-full resize-none rounded-md border bg-white px-3.5 pt-6 pb-2 text-base text-[#1E2B24] outline-none placeholder:text-transparent focus:border-[#1E2B24] disabled:bg-[#F3ECE1] ${
    error ? 'border-[#C2453D]' : 'border-[#CDBEA9]'
  }`;
  const shared = {
    id,
    value,
    disabled,
    autoComplete,
    placeholder: label,
    className,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-hata` : undefined,
  };
  return (
    <div>
      <div className="relative">
        {multiline ? (
          <textarea {...shared} rows={3} onChange={(e) => onChange?.(e.target.value)} />
        ) : (
          <input {...shared} type={type} onChange={(e) => onChange?.(e.target.value)} />
        )}
        <label
          htmlFor={id}
          className="pointer-events-none absolute top-2 left-3.5 text-xs text-[#646A64] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs"
        >
          {label}
        </label>
      </div>
      {error && (
        <p id={`${id}-hata`} className="mt-1 text-xs font-medium text-[#B4443C]">
          {error}
        </p>
      )}
    </div>
  );
}

function Tick({ id, checked, onChange, children }: { id: string; checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center gap-2.5 text-sm text-[#1E2B24]">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-5 w-5 shrink-0 accent-[#1E2B24]"
      />
      {children}
    </label>
  );
}

function Steps({ step }: { step: CheckoutStep }) {
  const paying = step === 'payment';
  const dot = (active: boolean, done: boolean) => (
    <span
      className={`flex h-8 w-8 items-center justify-center rounded-full ${active ? 'bg-[#1E2B24]' : 'bg-[#D9D1C5]'}`}
    >
      {done ? (
        <Check className="h-4 w-4 text-white" aria-hidden="true" />
      ) : (
        <span className="h-2.5 w-2.5 rounded-full bg-white" />
      )}
    </span>
  );
  return (
    <ol className="mx-auto flex max-w-2xl items-start px-5">
      <li aria-current={paying ? undefined : 'step'} className="flex w-28 flex-col items-center gap-1.5 text-xs font-medium text-[#1E2B24]">
        {dot(true, paying)}
        Sipariş Bilgileri
      </li>
      <li aria-hidden="true" className={`mt-[15px] h-0.5 flex-1 ${paying ? 'bg-[#1E2B24]' : 'bg-[#D9D1C5]'}`} />
      <li
        aria-current={paying ? 'step' : undefined}
        className={`flex w-28 flex-col items-center gap-1.5 text-xs font-medium ${paying ? 'text-[#1E2B24]' : 'text-[#646A64]'}`}
      >
        {dot(paying, false)}
        Ödeme
      </li>
    </ol>
  );
}

type CardNoteValues = Pick<OrderFormState, 'cardNote' | 'senderName' | 'anonymousSender'>;

function CardNoteDialog({ initial, onSave, onClose }: { initial: CardNoteValues; onSave: (v: CardNoteValues) => void; onClose: () => void }) {
  const { quickCardNotes, settings } = useStoreData();
  const max = settings.cardNoteMaxLength;
  const ref = useRef<HTMLDialogElement | null>(null);
  const [draft, setDraft] = useState(initial);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="kart-notu-baslik"
      onClose={onClose}
      onKeyDown={(e) => e.stopPropagation()}
      className="m-auto w-[min(92vw,560px)] rounded-2xl bg-[#FFFBF4] p-5 text-[#1E2B24] shadow-2xl backdrop:bg-[#1A201A]/55 sm:p-8"
    >
      <h2 id="kart-notu-baslik" className="font-display text-center text-3xl">
        Kart Notu Ekleyin
      </h2>
      <div className="mt-5 space-y-3">
        <select
          aria-label="Gönderim amacı"
          defaultValue=""
          onChange={(e) => {
            const note = quickCardNotes.find((n) => n.id === e.target.value);
            if (note) setDraft((d) => ({ ...d, cardNote: note.text.slice(0, max) }));
          }}
          className="w-full rounded-md border border-[#CDBEA9] bg-white px-3 py-3.5 text-base"
        >
          <option value="" disabled>
            Gönderim amacı: hazır mesaj seçin
          </option>
          {quickCardNotes.map((note) => (
            <option key={note.id} value={note.id}>
              {note.label}
            </option>
          ))}
        </select>
        <div>
          <textarea
            aria-label="Kart mesajınızı yazın"
            placeholder="Kart mesajınızı yazın"
            rows={5}
            maxLength={max}
            value={draft.cardNote}
            onChange={(e) => setDraft({ ...draft, cardNote: e.target.value })}
            className="w-full resize-none rounded-md border border-[#CDBEA9] bg-white p-3.5 text-base outline-none focus:border-[#1E2B24]"
          />
          <p className="tabular-nums text-right text-xs text-[#646A64]">{max - draft.cardNote.length} karakter kaldı</p>
        </div>
        <Field
          id="sender-name"
          label="Gönderen Adı"
          value={draft.anonymousSender ? '' : draft.senderName}
          disabled={draft.anonymousSender}
          onChange={(senderName) => setDraft({ ...draft, senderName })}
        />
        <Tick
          id="anonymous-sender"
          checked={draft.anonymousSender}
          onChange={(anonymousSender) => setDraft({ ...draft, anonymousSender })}
        >
          İsimsiz gönder
        </Tick>
        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="cursor-pointer rounded-md border border-[#1E2B24] py-3.5 text-base font-semibold"
          >
            Vazgeç
          </button>
          <button
            type="button"
            disabled={!draft.cardNote.trim() && !initial.cardNote}
            onClick={() => {
              onSave(draft);
              ref.current?.close();
            }}
            className={PRIMARY.replace('py-4', 'py-3.5')}
          >
            Kaydet
          </button>
        </div>
      </div>
    </dialog>
  );
}

export function CheckoutPage({
  step,
  items,
  form,
  errors,
  subtotal,
  courierFee,
  onChange,
  paying,
  payError,
  paymentReturn,
  onRecheckPayment,
  onNext,
  onBack,
  onEditDelivery,
}: CheckoutPageProps) {
  const { districts, timeSlots, settings } = useStoreData();
  const [noteOpen, setNoteOpen] = useState(false);
  const [approved, setApproved] = useState(false);
  const [approvalError, setApprovalError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [card, setCard] = useState<{ open: boolean; test: boolean } | null>(null);
  const scrollRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [step]);

  useEffect(() => {
    void fetchCardAvailability().then(setCard);
  }, []);

  // Eksik alan varsa ilkine götür
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      scrollRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [errors]);

  const pickup = form.deliveryMethod === 'pickup';
  const district = districts.find((d) => d.id === form.districtId);
  const slot = timeSlots.find((s) => s.id === form.timeSlotId);
  const total = subtotal + courierFee;
  const byCard = form.paymentMethod === 'card';
  // Sonucu belli olmayan bir ödeme varken ikinci kez ödeme aldırma
  const unsettled = paymentReturn === 'belirsiz' || paymentReturn === 'soruluyor';
  const blocked = step === 'payment' && (paying || unsettled || (byCard && !card?.open));
  const { iban, bankName, accountHolder } = STORE_CONFIG.bankTransfer;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (blocked) return;
    if (step === 'payment' && !approved) {
      setApprovalError(true);
      return;
    }
    onNext();
  };

  const nextLabel = step === 'info' ? 'Devam Et' : paying ? 'Tosla açılıyor…' : byCard ? 'Ödemeye Geç' : 'Siparişi Tamamla';

  const payTab = (method: PaymentMethod, label: string, icon: ReactNode) => (
    <label
      className={`flex cursor-pointer items-center justify-center gap-2 rounded-md border px-3 py-4 text-sm font-semibold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#B08D4C] ${
        form.paymentMethod === method
          ? 'border-[#1E2B24] bg-[#1E2B24] text-[#F7EFE3]'
          : 'border-[#CDBEA9] bg-white text-[#1E2B24] hover:border-[#1E2B24]'
      }`}
    >
      <input
        type="radio"
        name="payment-method"
        className="sr-only"
        checked={form.paymentMethod === method}
        onChange={() => onChange('paymentMethod', method)}
      />
      {icon}
      {label}
    </label>
  );

  return (
    <div className="vitrin-panel fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Sipariş ve ödeme">
      <form ref={scrollRef} onSubmit={submit} noValidate className="h-full overflow-y-auto bg-[#F7EFE3] text-[#1E2B24]">
        <header className="border-b border-[#E4D6C3] bg-[#FFFBF4] pt-4 pb-3.5">
          <img src="/vitrin/logo/amblem-k.webp" alt={settings.brandName} width={264} height={167} className="mx-auto mb-2 h-12 w-auto" />
          <Steps step={step} />
        </header>

        <div className="mx-auto grid max-w-5xl gap-5 px-4 pt-6 pb-32 md:grid-cols-[minmax(0,1fr)_320px] md:items-start md:gap-7 md:pb-12">
          <div className="space-y-5">
            {step === 'info' ? (
              <>
                <section className={`${CARD} space-y-3.5`}>
                  <Field
                    id="recipient-name"
                    label={pickup ? 'Teslim Alacak Kişinin Adı Soyadı' : 'Alıcı Adı Soyadı'}
                    value={form.recipientName}
                    error={errors.recipientName}
                    onChange={(v) => onChange('recipientName', v)}
                  />
                  <Field
                    id="recipient-phone"
                    type="tel"
                    label={pickup ? 'Teslim Alacak Kişinin Telefonu' : 'Alıcı Telefonu'}
                    value={form.recipientPhone}
                    error={errors.recipientPhone}
                    onChange={(v) => onChange('recipientPhone', v)}
                  />
                  {!pickup && (
                    <Field
                      id="delivery-address"
                      multiline
                      label="Teslimat Adresi"
                      value={form.address}
                      error={errors.address}
                      onChange={(v) => onChange('address', v)}
                    />
                  )}
                  <div className="flex items-center justify-between gap-3 rounded-lg border border-[#C9DACB] bg-[#EFF5EE] px-4 py-3">
                    <div>
                      <p className="text-sm font-medium">{pickup ? settings.pickupAddress : `${district?.name ?? ''} / İstanbul`}</p>
                      <p className="mt-0.5 text-xs text-[#4F6256]">
                        {pickup ? 'Mağazadan teslim · ' : ''}
                        {resolveDeliveryDateLabel(form)} · {slot?.label}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onEditDelivery}
                      aria-label="Teslimat yerini ve saatini değiştir"
                      className="cursor-pointer rounded-full border border-[#1E2B24] p-2.5"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setNoteOpen(true)}
                    className="mt-6 flex w-full cursor-pointer flex-col items-center rounded-xl border border-dashed border-[#8A8F8A] bg-white px-5 py-7 text-center transition-colors hover:border-[#1E2B24]"
                  >
                    <MailOpen className="h-9 w-9 text-[#B3262B]" strokeWidth={1.3} aria-hidden="true" />
                    <span className="mt-2 border-b-2 border-[#B3262B] text-base font-medium">
                      {form.cardNote ? 'Kart Notunu Düzenleyin' : 'Kart Notu Ekleyin'}
                    </span>
                    {form.cardNote ? (
                      <span className="mt-3 max-w-md text-sm break-words whitespace-pre-line text-[#4A504A] italic">
                        “{form.cardNote}”
                        <span className="mt-1 block not-italic">
                          {form.anonymousSender ? 'İsimsiz gönderilecek' : form.senderName}
                        </span>
                      </span>
                    ) : (
                      <span className="mt-2 text-sm text-[#5E645E]">Mesajınız siparişinize eklenecek karta yazılır.</span>
                    )}
                  </button>
                </section>

                <section className={`${CARD} space-y-3.5`}>
                  <h2 className="font-display text-2xl">Fatura Bilgileri</h2>
                  <Field
                    id="invoice-name"
                    label="Fatura Kesilecek Kişi"
                    autoComplete="name"
                    value={form.invoiceName}
                    error={errors.invoiceName}
                    onChange={(v) => onChange('invoiceName', v)}
                  />
                  <Field
                    id="invoice-email"
                    type="email"
                    label="Fatura Kesilecek E-posta"
                    autoComplete="email"
                    value={form.invoiceEmail}
                    error={errors.invoiceEmail}
                    onChange={(v) => onChange('invoiceEmail', v)}
                  />
                  <Field
                    id="invoice-phone"
                    type="tel"
                    label="Fatura Kesilecek Telefon No"
                    autoComplete="tel"
                    value={form.invoicePhone}
                    error={errors.invoicePhone}
                    onChange={(v) => onChange('invoicePhone', v)}
                  />
                  <Tick id="corporate" checked={form.corporateInvoice} onChange={(v) => onChange('corporateInvoice', v)}>
                    Firma adına (kurumsal) fatura istiyorum
                  </Tick>
                  {form.corporateInvoice && (
                    <>
                      <Field
                        id="company-name"
                        label="Firma Unvanı"
                        autoComplete="organization"
                        value={form.companyName}
                        error={errors.companyName}
                        onChange={(v) => onChange('companyName', v)}
                      />
                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <Field
                          id="tax-office"
                          label="Vergi Dairesi"
                          value={form.taxOffice}
                          error={errors.taxOffice}
                          onChange={(v) => onChange('taxOffice', v)}
                        />
                        <Field
                          id="tax-number"
                          label="Vergi Numarası"
                          value={form.taxNumber}
                          error={errors.taxNumber}
                          onChange={(v) => onChange('taxNumber', v)}
                        />
                      </div>
                    </>
                  )}
                </section>
              </>
            ) : (
              <section className={`${CARD} space-y-5`}>
                <h2 className="font-display text-2xl">Ödeme Yöntemi</h2>
                {(paymentReturn || payError) && (
                  <div role="alert" className="rounded-lg border border-[#EBC7C4] bg-[#FDF2F1] px-4 py-3 text-sm text-[#8F2F28]">
                    {payError ??
                      {
                        soruluyor: 'Ödemenizin sonucu soruluyor…',
                        basarisiz: 'Ödeme tamamlanmadı. Tekrar deneyebilir ya da Havale/EFT seçebilirsiniz.',
                        belirsiz: 'Ödemenizin sonucu henüz gelmedi. Lütfen yeniden ödeme yapmadan önce tekrar sorun.',
                        odendi: '',
                      }[paymentReturn!]}
                    {!payError && paymentReturn === 'belirsiz' && (
                      <button
                        type="button"
                        onClick={onRecheckPayment}
                        className="mt-2 block cursor-pointer rounded-md border border-current px-3 py-2 font-semibold"
                      >
                        Sonucu tekrar sor
                      </button>
                    )}
                  </div>
                )}
                <div role="radiogroup" aria-label="Ödeme yöntemi" className="grid grid-cols-2 gap-3">
                  {payTab('card', 'Kredi Kartı', <CreditCard className="h-4 w-4" aria-hidden="true" />)}
                  {payTab('transfer', 'Havale/EFT', <Landmark className="h-4 w-4" aria-hidden="true" />)}
                </div>

                {form.paymentMethod === 'card' ? (
                  <div className="rounded-lg border border-[#C9DACB] bg-[#EFF5EE] px-4 py-3.5 text-sm" role="status">
                    {!card ? (
                      'Kartla ödeme kontrol ediliyor…'
                    ) : card.open ? (
                      <>
                        <p className="flex items-center gap-2 font-semibold">
                          <Lock className="h-4 w-4" aria-hidden="true" />
                          Kart bilgilerinizi Tosla’nın güvenli sayfasında gireceksiniz
                        </p>
                        <p className="mt-1.5 text-[#4F6256]">
                          Bankanızın onayından sonra buraya dönersiniz. Kart bilgileriniz bu sitede tutulmaz.
                        </p>
                        {card.test && (
                          <p className="mt-2 font-semibold text-[#B3262B]">Deneme modu: gerçek para çekilmez.</p>
                        )}
                      </>
                    ) : (
                      'Kartla ödeme şu an kapalı. Havale/EFT ile sipariş verebilirsiniz.'
                    )}
                    <p className="mt-2">
                      Ödenecek tutar: <b className="tabular-nums">{formatCurrency(total)}</b>
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="rounded-lg border border-[#C9DACB] bg-[#EFF5EE] px-4 py-3.5 text-sm">
                      {iban ? (
                        <>
                          <p className="font-semibold">{accountHolder}</p>
                          <p className="text-[#4F6256]">{bankName}</p>
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                            <span className="tabular-nums font-semibold break-all">{iban}</span>
                            <button
                              type="button"
                              onClick={async () => {
                                await navigator.clipboard.writeText(iban);
                                setCopied(true);
                              }}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#1E2B24] px-3 py-2 text-xs font-semibold"
                            >
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              {copied ? 'Kopyalandı' : 'IBAN kopyala'}
                            </button>
                          </div>
                        </>
                      ) : (
                        <p>Hesap bilgileri, siparişinizi WhatsApp’tan ilettiğinizde size gönderilir.</p>
                      )}
                      <p className="mt-2">
                        Ödenecek tutar: <b className="tabular-nums">{formatCurrency(total)}</b>
                      </p>
                    </div>
                  </>
                )}
                <div>
                  <Tick
                    id="approve"
                    checked={approved}
                    onChange={(v) => {
                      setApproved(v);
                      setApprovalError(false);
                    }}
                  >
                    Sipariş ve teslimat bilgilerimi kontrol ettim, onaylıyorum.
                  </Tick>
                  {approvalError && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B4443C]">
                      Devam etmek için bu kutuyu işaretleyin.
                    </p>
                  )}
                </div>
              </section>
            )}
          </div>

          <aside className={`${CARD} md:sticky md:top-6`}>
            <button type="submit" disabled={blocked} className={`${PRIMARY} mb-5 hidden md:block`}>
              {nextLabel}
            </button>
            <h2 className="text-center text-sm font-medium">Sipariş Özeti</h2>
            <ul className="mt-3 divide-y divide-[#E9DCCB] border-b border-[#E9DCCB]">
              {items.map((item) => (
                <li key={item.key} className="flex items-start justify-between gap-3 py-3 text-sm">
                  <span className="font-medium">
                    <ProductName name={item.productName} />
                    {item.quantity > 1 && <span className="text-[#5E645E]"> ×{item.quantity}</span>}
                  </span>
                  <span className="tabular-nums shrink-0">{formatCurrency(item.unitPrice * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-b border-[#E9DCCB] py-3 text-sm">
              <span>{pickup ? 'Mağazadan Teslim' : `Kurye (${district?.name ?? ''})`}</span>
              <span className="tabular-nums">{courierFee === 0 ? 'Ücretsiz' : formatCurrency(courierFee)}</span>
            </div>
            <div className="flex items-center justify-between py-4">
              <span className="text-sm">TOPLAM</span>
              <span className="tabular-nums text-2xl font-semibold">{formatCurrency(total)}</span>
            </div>
            <button
              type="button"
              onClick={onBack}
              className="mx-auto flex cursor-pointer items-center gap-1.5 px-4 py-2 text-sm text-[#4A504A] hover:text-[#B3262B]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Geri
            </button>
          </aside>
        </div>

        <div className="fixed inset-x-0 bottom-0 border-t border-[#E4D6C3] bg-[#FFFBF4] p-4 md:hidden">
          <button type="submit" disabled={blocked} className={PRIMARY}>
            {nextLabel}
          </button>
        </div>
      </form>

      {noteOpen && (
        <CardNoteDialog
          initial={{ cardNote: form.cardNote, senderName: form.senderName, anonymousSender: form.anonymousSender }}
          onSave={(v) => {
            onChange('cardNote', v.cardNote.trim());
            onChange('senderName', v.senderName.trim());
            onChange('anonymousSender', v.anonymousSender);
          }}
          onClose={() => setNoteOpen(false)}
        />
      )}
    </div>
  );
}
